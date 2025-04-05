import mongoose from "mongoose";
import imageSchema from "../schemas/image.schema.js";

const imageDB = mongoose.connection.useDb("AuthDB")

const imagesCollection = imageDB.model("image", imageSchema);

export const uploadNewImage = async (imageUrl, imageId, uploadedBy) => await imagesCollection.create({
    imageUrl: imageUrl,
    imageId: imageId,
    uploadedBy: uploadedBy
})

export const getTotalImagesCount = async () => await imagesCollection.countDocuments();

export const fetchAllImages = async (skip, limit, sort) => await imagesCollection.find({}).skip(skip).limit(limit).sort(sort);

export const fetchRequestedImageId = async (imageId) => await imagesCollection.findOne({ imageId: imageId }, { imageId: 1, uploadedBy: 1 })

export const deleteImageDB = async (imageId) =>  await imagesCollection.findByIdAndDelete(imageId); 