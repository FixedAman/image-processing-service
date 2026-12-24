export type ImageType = "original" | "transformed" | "ai";
export interface UploadOptions {
  userId: string;
  type: ImageType;
}
