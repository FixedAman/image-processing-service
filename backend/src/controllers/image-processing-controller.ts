import sharp from "sharp";
import type { Request, Response } from "express";
const imageProcessingController = {
  async imageResize(req: Request, res: Response) {
    sharp(req.file!.buffer)
      .resize(2000, 2000, {
        withoutEnlargement: true,
        fit: "fill",
      })
      .withMetadata()
      .jpeg({ quality: 80 }).toBuffer();
  },
  
};

export default imageProcessingController;
