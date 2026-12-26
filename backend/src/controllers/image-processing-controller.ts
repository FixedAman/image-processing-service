import sharp from "sharp";
import type { Request, Response } from "express";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import type { UploadOptions } from "../types/image.js";
const imageProcessingController = {
  async imageProcessForUpload(req: Request, res: Response) {
    try {
      const userId : string  = req.user?.userId!;
      const options : UploadOptions  = {
        userId ,
        type: "original",
      };
      const processedBuffer = await sharp(req.file!.buffer)
        .resize(2000, 2000, {
          withoutEnlargement: true,
          fit: "fill",
        })
        .withMetadata()
        .jpeg({ quality: 80 })
        .toBuffer();
      let result = await uploadToCloudinary(processedBuffer , options);
      res
        .status(201)
        .json({ url: result?.secure_url, public_id: result?.public_id });
    } catch (error) {
      res.status(500).json({ error: "image processing failed" });
    }
  },
};

export default imageProcessingController;
