import { Router } from "express";
import imageController from "../controllers/file-upload-controller.js";
import { upload } from "../middleware/multer.middleware.js";
import imageProcessingController from "../controllers/image-processing-controller.js";
const imageRouter = Router();

imageRouter.post(
  "/submit",
  upload.single("mainImage"),
  imageProcessingController.imageResize,
);
// imageRouter.post("/")
export default imageRouter;
