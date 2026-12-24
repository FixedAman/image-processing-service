import cloudinary from "../config/cloudinary-config.js";
import type { UploadOptions } from "../types/image.js";

export const uploadToCloudinary = (
  buffer: Buffer,
  options: UploadOptions,
): Promise<any> => {
  return new Promise((resolve, reject) => {
    const { userId, type } = options;
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: `image-processing/${userId}/${type}`,
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }
        if (!result) {
          return reject(new Error("cloudinary upload failed "));
        }
        resolve(result);
      },
    );
    stream.end(buffer);
  });
};
