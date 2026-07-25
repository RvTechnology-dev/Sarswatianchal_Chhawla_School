import prisma from "../config/PrismaClient.js";

export const getSetting = async (req, res) => {
  try {
    const { key } = req.params;

    const setting = await prisma.siteSetting.findUnique({
      where: {
        key,
      },
    });

    return res.json(setting?.value || {});
  } catch (error) {
    console.error("GET ERROR:", error);

    return res.status(500).json({
      message: error.message,
    });
  }
};

export const saveSetting = async (req, res) => {
  try {
    const { key } = req.params;

    const { value } = req.body;

    console.log("SAVING:", key, value);

    const setting = await prisma.siteSetting.upsert({
      where: {
        key,
      },

      update: {
        value: JSON.parse(JSON.stringify(value)),
      },

      create: {
        key,

        value: JSON.parse(JSON.stringify(value)),
      },
    });

    return res.json(setting);
  } catch (error) {
    console.error(
      "SAVE ERROR:",

      error,
    );

    return res.status(500).json({
      message: error.message,
    });
  }
};
