import prisma from "../config/PrismaClient.js";

/* ======================================================
   HELPER: Normalize sibling order (0,1,2,3...)
====================================================== */
const normalizeOrder = async (parentId) => {
  const siblings = await prisma.navigation.findMany({
    where: { parentId },
    orderBy: { order: "asc" },
  });

  await prisma.$transaction(
    siblings.map((item, index) =>
      prisma.navigation.update({
        where: { id: item.id },
        data: { order: index },
      }),
    ),
  );
};

/* ======================================================
   GET ALL NAVIGATION (ADMIN)
====================================================== */
export const getAllNavigation = async (req, res) => {
  try {
    const items = await prisma.navigation.findMany({
      include: {
        page: true,
        children: {
          include: { page: true },
          orderBy: { order: "asc" },
        },
      },
      orderBy: { order: "asc" },
    });

    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch navigation" });
  }
};

/* ======================================================
   GET PUBLIC NAVIGATION
====================================================== */
export const getNavigation = async (req, res) => {
  try {
    const items = await prisma.navigation.findMany({
      where: {
        parentId: null,
        isActive: true,
      },
      include: {
        page: true,
        children: {
          where: { isActive: true },
          include: { page: true },
          orderBy: { order: "asc" },
        },
      },
      orderBy: { order: "asc" },
    });

    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch navigation" });
  }
};

/* ======================================================
   CREATE MENU ITEM (SAFE)
====================================================== */
export const createNavigation = async (req, res) => {
  try {
    const { label, pageId, externalUrl, parentId, order } = req.body;

    const pid = parentId ? Number(parentId) : null;

    const siblings = await prisma.navigation.findMany({
      where: { parentId: pid },
      orderBy: { order: "asc" },
    });

    let newOrder;

    if (order !== undefined && order !== null) {
      newOrder = Math.min(Number(order), siblings.length);

      // shift orders down
      await prisma.$transaction(
        siblings
          .filter((item) => item.order >= newOrder)
          .map((item) =>
            prisma.navigation.update({
              where: { id: item.id },
              data: { order: item.order + 1 },
            }),
          ),
      );
    } else {
      newOrder = siblings.length;
    }

    const item = await prisma.navigation.create({
      data: {
        label,
        pageId: pageId ? Number(pageId) : null,
        externalUrl: externalUrl || null,
        parentId: pid,
        order: newOrder,
      },
    });

    res.json(item);
  } catch (error) {
    console.error("Create Navigation Error:", error);
    res.status(500).json({ message: "Failed to create menu item" });
  }
};

/* ======================================================
   UPDATE MENU ITEM (SAFE ORDER UPDATE)
====================================================== */
export const updateNavigation = async (req, res) => {
  try {
    const { id } = req.params;
    const { label, pageId, externalUrl, order, isActive } = req.body;

    const current = await prisma.navigation.findUnique({
      where: { id: Number(id) },
    });

    if (!current) {
      return res.status(404).json({ message: "Menu not found" });
    }

    let updatedOrder = current.order;

    if (order !== undefined) {
      const siblings = await prisma.navigation.findMany({
        where: { parentId: current.parentId },
        orderBy: { order: "asc" },
      });

      const maxIndex = siblings.length - 1;
      updatedOrder = Math.max(0, Math.min(Number(order), maxIndex));

      await prisma.$transaction(
        siblings
          .map((item) => {
            if (item.id === current.id) return null;

            if (item.order >= updatedOrder && item.order < current.order) {
              return prisma.navigation.update({
                where: { id: item.id },
                data: { order: item.order + 1 },
              });
            }

            if (item.order <= updatedOrder && item.order > current.order) {
              return prisma.navigation.update({
                where: { id: item.id },
                data: { order: item.order - 1 },
              });
            }

            return null;
          })
          .filter(Boolean),
      );
    }

    const updated = await prisma.navigation.update({
      where: { id: Number(id) },
      data: {
        label: label !== undefined ? label : undefined,
        pageId:
          pageId !== undefined ? (pageId ? Number(pageId) : null) : undefined,
        externalUrl:
          externalUrl !== undefined ? externalUrl || null : undefined,
        isActive: isActive !== undefined ? isActive : undefined,
        order: updatedOrder,
      },
    });

    res.json(updated);
  } catch (error) {
    console.error("Update Navigation Error:", error);
    res.status(500).json({ message: "Failed to update menu item" });
  }
};

/* ======================================================
   DELETE MENU ITEM (SAFE + NORMALIZE)
====================================================== */
export const deleteNavigation = async (req, res) => {
  try {
    const { id } = req.params;

    const item = await prisma.navigation.findUnique({
      where: { id: Number(id) },
    });

    if (!item) {
      return res.status(404).json({ message: "Menu not found" });
    }

    const parentId = item.parentId;

    await prisma.navigation.delete({
      where: { id: Number(id) },
    });

    await normalizeOrder(parentId);

    res.json({ message: "Deleted and reordered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete menu item" });
  }
};

/* ======================================================
   MOVE MENU ITEM (UP / DOWN)
====================================================== */
export const moveNavigation = async (req, res) => {
  try {
    const { id } = req.params;
    const { direction } = req.body;

    const current = await prisma.navigation.findUnique({
      where: { id: Number(id) },
    });

    if (!current) {
      return res.status(404).json({ message: "Menu not found" });
    }

    const siblings = await prisma.navigation.findMany({
      where: { parentId: current.parentId },
      orderBy: { order: "asc" },
    });

    const index = siblings.findIndex((item) => item.id === current.id);

    if (
      (direction === "up" && index === 0) ||
      (direction === "down" && index === siblings.length - 1)
    ) {
      return res.json({ message: "No move needed" });
    }

    const swapWith =
      direction === "up" ? siblings[index - 1] : siblings[index + 1];

    await prisma.$transaction([
      prisma.navigation.update({
        where: { id: current.id },
        data: { order: swapWith.order },
      }),
      prisma.navigation.update({
        where: { id: swapWith.id },
        data: { order: current.order },
      }),
    ]);

    res.json({ message: "Moved successfully" });
  } catch (error) {
    console.error("Move Navigation Error:", error);
    res.status(500).json({ message: "Failed to move menu item" });
  }
};
