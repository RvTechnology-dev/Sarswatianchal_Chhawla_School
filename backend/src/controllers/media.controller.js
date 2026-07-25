import cloudinary from "../config/cloudinary.js";
import prisma from "../config/PrismaClient.js";
export const uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    const mime = req.file.mimetype;
    const baseFolder = process.env.CLOUDINARY_FOLDER || "school-cms";
    let mediaType = "FILE";
    let folder = `${baseFolder}/files`;

    if (mime.startsWith("image/")) {
      mediaType = "IMAGE";
      folder = `${baseFolder}/images`;
    } else if (mime === "application/pdf") {
      mediaType = "PDF";
      folder = `${baseFolder}/pdfs`;
    } else if (mime.includes("sheet") || mime.includes("excel")) {
      mediaType = "EXCEL";
      folder = `${baseFolder}/excel`;
    } else if (mime.includes("word") || mime.includes("document")) {
      mediaType = "DOC";
      folder = `${baseFolder}/docs`;
    }

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: "auto",

          use_filename: true,
          unique_filename: true,
          overwrite: false,

          filename_override: req.file.originalname,
        },

        (err, result) => {
          if (err) reject(err);
          else resolve(result);
        },
      );

      stream.end(req.file.buffer);
    });

    const media = await prisma.media.create({
      data: {
        name: req.file.originalname,

        url: result.secure_url,

        publicId: result.public_id,

        type: mediaType,

        mimeType: req.file.mimetype,

        size: req.file.size,

        folder,
      },
    });

    return res.json({
      success: true,

      media,
    });
  } catch (err) {
    console.error("Upload Error:", err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

export const getMedia = async (req, res) => {
  try {
    const media = await prisma.media.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.json(media);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const getMediaById = async (req, res) => {
  try {
    const media = await prisma.media.findUnique({
      where: {
        id: Number(req.params.id),
      },
    });

    if (!media) {
      return res.status(404).json({
        message: "Media not found",
      });
    }

    return res.json(media);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const getMediaUsage = async (req, res) => {
  try {
    const mediaId = Number(req.params.id);

    const media = await prisma.media.findUnique({
      where: {
        id: mediaId,
      },
    });

    if (!media) {
      return res.status(404).json({
        message: "Media not found",
      });
    }

    const sections = await prisma.section.findMany();

    const usedIn = [];

    const containsMedia = (obj, mediaId, publicId) => {
      if (!obj) return false;

      // Array
      if (Array.isArray(obj)) {
        return obj.some((item) => containsMedia(item, mediaId, publicId));
      }

      // Object
      if (typeof obj === "object") {
        if (obj.id === mediaId || obj.publicId === publicId) {
          return true;
        }

        return Object.values(obj).some((value) =>
          containsMedia(value, mediaId, publicId),
        );
      }

      return false;
    };

    for (const section of sections) {
      const found = containsMedia(section.content, mediaId, media.publicId);

      if (found) {
        usedIn.push({
          sectionId: section.id,
          sectionName: section.name,
          sectionType: section.type,
        });
      }
    }

    return res.json({
      mediaId,
      publicId: media.publicId,
      used: usedIn.length > 0,
      count: usedIn.length,
      locations: usedIn,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteMedia = async (req, res) => {
  try {
    const mediaId = Number(req.params.id);

    const media = await prisma.media.findUnique({
      where: {
        id: mediaId,
      },
    });

    if (!media) {
      return res.status(404).json({
        message: "Media not found",
      });
    }

    const sections = await prisma.section.findMany();

    const containsMedia = (obj, mediaId, publicId) => {
      if (!obj) return false;

      if (Array.isArray(obj)) {
        return obj.some((item) => containsMedia(item, mediaId, publicId));
      }

      if (typeof obj === "object") {
        if (obj.id === mediaId || obj.publicId === publicId) {
          return true;
        }

        return Object.values(obj).some((value) =>
          containsMedia(value, mediaId, publicId),
        );
      }

      return false;
    };

    const usedIn = [];

    for (const section of sections) {
      const found = containsMedia(section.content, mediaId, media.publicId);

      if (found) {
        usedIn.push({
          sectionId: section.id,
          sectionName: section.name,
          sectionType: section.type,
        });
      }
    }

    if (usedIn.length > 0) {
      return res.status(400).json({
        message: "Media is currently being used.",
        usageCount: usedIn.length,
        locations: usedIn,
      });
    }

    // Cloudinary delete

    await cloudinary.uploader.destroy(media.publicId, {
      resource_type: media.type === "IMAGE" ? "image" : "raw",
    });

    await prisma.media.delete({
      where: {
        id: mediaId,
      },
    });

    return res.json({
      success: true,
      message: "Media deleted",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: error.message,
    });
  }
};
