import prisma from "../config/PrismaClient.js";
import { deleteMediaFromContent } from "../utils/mediaCleanup.js";

export const getAllPages = async (req, res) => {
  try {
    const pages = await prisma.page.findMany({
      include: {
        sections: {
          orderBy: { order: "asc" },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json(pages);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch pages" });
  }
};
/* ===============================
   CREATE PAGE (ADMIN)
=============================== */
export const createPage = async (req, res) => {
  try {
    const { title, slug, isHome } = req.body;

    const page = await prisma.page.create({
      data: {
        title,
        slug,
        isHome: isHome || false,
      },
    });

    res.json(page);
  } catch (error) {
    console.error("Create Page Error:", error);
    res.status(500).json({ message: "Failed to create page" });
  }
};
export const updatePage = async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;

    const page = await prisma.page.findUnique({
      where: { id: Number(id) },
    });

    if (!page) {
      return res.status(404).json({
        message: "Page not found",
      });
    }

    const updated = await prisma.page.update({
      where: {
        id: Number(id),
      },
      data: {
        title,
      },
    });

    res.json(updated);
  } catch (error) {
    console.error("Update Page Error:", error);
    res.status(500).json({
      message: "Failed to update page",
    });
  }
};

/* ===============================
   DELETE PAGE (ADMIN)
=============================== */
export const deletePage = async (req, res) => {
  try {
    const { id } = req.params;

    const page = await prisma.page.findUnique({
      where: { id: Number(id) },
      include: { sections: true },
    });

    if (!page) {
      return res.status(404).json({ message: "Page not found" });
    }

    // 🔥 Clean media from all sections
    for (const section of page.sections) {
      await deleteMediaFromContent(section.content);
    }

    // Delete page (sections cascade automatically)
    await prisma.page.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Page and related media deleted" });
  } catch (error) {
    console.error("Delete Page Error:", error);
    res.status(500).json({ message: "Failed to delete page" });
  }
};

/* ===============================
   CREATE SECTION (ADMIN)
=============================== */
export const createSection = async (req, res) => {
  try {
    const { pageId, type, content, name } = req.body;

    const lastSection = await prisma.section.findFirst({
      where: { pageId: Number(pageId) },
      orderBy: { order: "desc" },
    });

    const newOrder = lastSection ? lastSection.order + 1 : 1;

    const section = await prisma.section.create({
      data: {
        pageId: Number(pageId),
        type,
        content: content || {},
        name: name || null,
        order: newOrder,
      },
    });

    res.json(section);
  } catch (error) {
    console.error("Create Section Error:", error);
    res.status(500).json({ message: "Failed to create section" });
  }
};

/* ===============================
   UPDATE SECTION (ADMIN)
=============================== */

export const updateSection = async (req, res) => {
  try {
    const { id } = req.params;
    const { content, order, isActive, name } = req.body;

    const existing = await prisma.section.findUnique({
      where: { id: Number(id) },
    });

    if (!existing) {
      return res.status(404).json({ message: "Section not found" });
    }

    // 🔥 Extract publicIds helper
    const extractPublicIds = (obj, arr = []) => {
      if (!obj) return arr;

      if (Array.isArray(obj)) {
        obj.forEach((item) => extractPublicIds(item, arr));
      } else if (typeof obj === "object") {
        for (const key in obj) {
          if (key === "publicId" && obj[key]) {
            arr.push(obj[key]);
          }
          extractPublicIds(obj[key], arr);
        }
      }

      return arr;
    };

    const oldPublicIds = extractPublicIds(existing.content);
    const newPublicIds = extractPublicIds(content);

    // Find removed images
    const removedPublicIds = oldPublicIds.filter(
      (id) => !newPublicIds.includes(id),
    );

    // 🔥 Delete removed images
    for (const publicId of removedPublicIds) {
      await deleteMediaFromContent({ publicId });
    }

    const updated = await prisma.section.update({
      where: { id: Number(id) },
      data: {
        content,
        name,
        order: order !== undefined ? Number(order) : undefined,
        isActive,
      },
    });

    res.json(updated);
  } catch (error) {
    console.error("Update Section Error:", error);
    res.status(500).json({ message: "Failed to update section" });
  }
};
/* ===============================
   DELETE SECTION (ADMIN)
=============================== */
export const deleteSection = async (req, res) => {
  try {
    const { id } = req.params;

    const section = await prisma.section.findUnique({
      where: { id: Number(id) },
    });

    if (!section) {
      return res.status(404).json({ message: "Section not found" });
    }

    // 🔥 Delete media used in this section
    await deleteMediaFromContent(section.content);

    // Delete section
    await prisma.section.delete({
      where: { id: Number(id) },
    });

    // Reorder remaining sections
    const remainingSections = await prisma.section.findMany({
      where: { pageId: section.pageId },
      orderBy: { order: "asc" },
    });

    const updates = remainingSections.map((s, index) =>
      prisma.section.update({
        where: { id: s.id },
        data: { order: index + 1 },
      }),
    );

    await prisma.$transaction(updates);

    res.json({ message: "Section deleted and media cleaned" });
  } catch (error) {
    console.error("Delete Section Error:", error);
    res.status(500).json({ message: "Failed to delete section" });
  }
};
/* ===============================
   GET PAGE BY SLUG (PUBLIC)
=============================== */
export const getPageBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const page = await prisma.page.findUnique({
      where: { slug },
      include: {
        sections: {
          where: { isActive: true },
          orderBy: { order: "asc" },
        },
      },
    });

    if (!page) {
      return res.status(404).json({ message: "Page not found" });
    }

    res.json(page);
  } catch (error) {
    console.error("Get Page Error:", error);
    res.status(500).json({ message: "Failed to fetch page" });
  }
};

/* ===============================
   MOVE SECTION (ADMIN)
=============================== */
export const moveSection = async (req, res) => {
  try {
    const { id } = req.params;
    const { direction } = req.body; // "up" or "down"

    const section = await prisma.section.findUnique({
      where: { id: Number(id) },
    });

    if (!section) {
      return res.status(404).json({ message: "Section not found" });
    }

    const swapWith = await prisma.section.findFirst({
      where: {
        pageId: section.pageId,
        order: direction === "up" ? section.order - 1 : section.order + 1,
      },
    });

    if (!swapWith) {
      return res.json({ message: "No section to swap" });
    }

    await prisma.$transaction([
      prisma.section.update({
        where: { id: section.id },
        data: { order: swapWith.order },
      }),
      prisma.section.update({
        where: { id: swapWith.id },
        data: { order: section.order },
      }),
    ]);

    res.json({ message: "Section moved" });
  } catch (error) {
    console.error("Move Section Error:", error);
    res.status(500).json({ message: "Failed to move section" });
  }
};

/* ===============================
   TOGGLE SECTION ACTIVE
=============================== */
export const toggleSection = async (req, res) => {
  try {
    const { id } = req.params;

    const section = await prisma.section.findUnique({
      where: { id: Number(id) },
    });

    if (!section) {
      return res.status(404).json({ message: "Section not found" });
    }

    const updated = await prisma.section.update({
      where: { id: Number(id) },
      data: { isActive: !section.isActive },
    });

    res.json(updated);
  } catch (error) {
    console.error("Toggle Section Error:", error);
    res.status(500).json({ message: "Failed to toggle section" });
  }
};
