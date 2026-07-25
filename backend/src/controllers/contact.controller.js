import prisma from "../config/PrismaClient.js";

export const submitContact = async (req, res) => {
  try {
    const { Name, Email, Phone, Message } = req.body;

    if (!Name || !Email || !Message) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing",
      });
    }

    await prisma.contactMessage.create({
      data: {
        name: Name,
        email: Email,
        phone: Phone,
        message: Message,
      },
    });

    return res.json({
      success: true,
      message: "Message submitted successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
