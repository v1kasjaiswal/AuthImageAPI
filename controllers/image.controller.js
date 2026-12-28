import uploadImageToCloudinary, { deleteImageFromCloudinary } from "../helpers/image.helper.js";
import * as imageModelHandlers from "../models/image.model.js";
import fs from "fs/promises";

export const uploadImage = async (req, res) => {
    let uploadedPublicId = null;

    try {
        // Check if file is present in req object or not
        if (!req.file) {
            return res.status(400).json({
                status: 400,
                message: "Error: File Required, Please upload an Image"
            })
        }

        const { imageUrl, imageId } = await uploadImageToCloudinary(req.file);
        uploadedPublicId = imageId;

        // Store the image URL and Public Id on the database
        const newImage = await imageModelHandlers.uploadNewImage(imageUrl, imageId, req.userInfo.userId);

        if (!newImage) {
            await deleteImageFromCloudinary(uploadedPublicId).catch(() => {});
            return res.status(500).json({
                status: 500,
                message: "Error: Something went Wrong! While uploading Image",
            })
        }

        res.status(201).json({
            status: 201,
            message: "Image Uploaded on the Cloud Successfully!",
            imageData: newImage
        })
    }
    catch (err) {
        if (uploadedPublicId) {
            await deleteImageFromCloudinary(uploadedPublicId).catch(() => {});
        }
        res.status(500).json({
            status: 500,
            message: "Error: Something went Wrong!"
        })
    }
    finally {
        if (req.file?.path) {
            await fs.unlink(req.file.path).catch(() => {});
        }
    }
}

export const fetchImages = async (req, res) => {
    try {
        const page = Math.max(1, parseInt(req.query.page, 10) || 1);

        const limit = Math.max(1, parseInt(req.query.limit, 10) || 2);

        const skip = (page - 1) * limit

        const sortBy = req.query.sortBy || "createdAt"

        const sortOrder = req.query.sortOrder === "asc" ? 1 : -1 ;

        const totalImages = await imageModelHandlers.getTotalImagesCount();

        const totalPages = Math.ceil(totalImages / limit);

        let sortObj = { [sortBy]: sortOrder };

        const uploadedImages = await imageModelHandlers.fetchAllImages(skip, limit, sortObj);

        if (uploadedImages.length === 0) {
            return res.status(404).json({
                status: 404,
                message: "No Images are Uploaded"
            })
        }

        res.status(200).json({
            status: 200,
            currentPage: page,
            totalImages: totalImages,
            totalPages: totalPages,
            uploadedImages: uploadedImages
        })
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            message: "Error: Something went Wrong!"
        })
    }
}

export const deleteImage = async (req, res) => {
    try {
        const imageId = req.params.imageId;

        const currentImage = await imageModelHandlers.fetchRequestedImageId(imageId);

        if (!currentImage || !currentImage.imageId) {
            return res.status(404).json({
                status: 404,
                message: "Requested Image Id is Not Present or it is Invalid"
            })
        }

        if (req.userInfo.userId !== currentImage.uploadedBy.toString()) {
            return res.status(403).json({
                status: 403,
                message: "Only Respective Admin Uploaded the Image has the Authorization to Delete it"
            })
        }

        const deletedImage = await deleteImageFromCloudinary(currentImage.imageId);

        if (!deletedImage || deletedImage.result === "not found") {
            return res.status(404).json({
                status: 404,
                message: "Requested Image Not Found on Cloud Storage!"
            })
        }

        if (deletedImage.result !== "ok") {
            return res.status(500).json({
                status: 500,
                message: "Error: Something went Wrong while deleting Images!"
            })
        }

        const result = await imageModelHandlers.deleteImageDB(currentImage._id);

        if (!result) {
            return res.status(500).json({
                status: 500,
                message: "Error: Something went Wrong!, Image Can't be Deleted"
            })
        }

        res.status(200).json({
            status: 200,
            message: "Image Deleted Successfully!"
        })
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            message: "Error: Something went Wrong!"
        })
    }
}