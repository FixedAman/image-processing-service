import { Router } from "express";
import { upload } from "../middleware/multer.middleware.js";
import imageProcessingController from "../controllers/image-processing-controller.js";
import { authenticateJWT } from "../middleware/verification-middleware.js";
const imageRouter = Router();

imageRouter.post(
  "/submit",
  authenticateJWT,
  upload.single("mainImage"),
  imageProcessingController.imageProcessForUpload,
);
// imageRouter.post("/")
export default imageRouter;
