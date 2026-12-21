import sharp from "sharp";
import type { Request, Response } from "express";
import cloudinary from "../config/cloudinary-config.js";
import { error } from "node:console";
const imageProcessingController = {
  async imageResize(req: Request, res: Response) {
    try {
      const processedBuffer = await sharp(req.file!.buffer)
        .resize(2000, 2000, {
          withoutEnlargement: true,
          fit: "fill",
        })
        .withMetadata()
        .jpeg({ quality: 80 })
        .toBuffer();
      const cloudinaryResult = cloudinary.uploader
        .upload_stream(
          {
            folder: "processed",
          },
          (error, result) => {
            if (error) {
              return res
                .status(500)
                .json({ error: "cloudinary upload failed" });
            }
            res.json({
              message: "uploaded successfully and image processed",
              url: result?.secure_url,
              public_Id: result?.public_id,
            });
          },
        )
        .end(processedBuffer);
    } catch (error) {
      res.status(500).json({ error: "image processing failed" });
    }
  },
};

export default imageProcessingController;
