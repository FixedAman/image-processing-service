import type { JwtPayload } from "jsonwebtoken";
import type { CloudinaryStorage } from "multer-storage-cloudinary";
export {};
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload & { userId: string };
    }
  }
}
// declare global {
//   namespace CloudinaryStorage {
//     interface params {
//       folder?: string;
//     }
//   }
// }
