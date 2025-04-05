import uploadImageToCloudinary, { deleteImageFromCloudinary } from "../helpers/image.helper.js";
import * as imageModelHandlers from "../models/image.model.js";
import fs from "fs/promises";

export const uploadImage = async (req, res) => {
    try {
        // Check if file is present in req object or not
        if (!req.file) {
            return res.status(400).json({
                status: 400,
                message: "Error: File Required, Please uplaod an Image"
            })
        }

        const { imageUrl, imageId } = await uploadImageToCloudinary(req.file);

        // Store the image URL and Public Id on the database
        const newImage = await imageModelHandlers.uploadNewImage(imageUrl, imageId, req.userInfo.userId);

        if (!newImage) {
            return res.status(500).json({
                status: 500,
                message: "Error: Something went Wrong! While uploading Image",
            })
        }

        await fs.unlink(req.file.path)
        
        res.status(201).json({
            status: 201,
            message: "Image Uploaded on the Cloud Successfully!",
            imageData: newImage
        })
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            message: "Error: Something went Wrong!"
        })
    }
}

export const fetchImages = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1

        const limit = parseInt(req.query.limit) || 2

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
                message: "No Images are Uploded"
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

        if (!currentImage) {
            return res.status(404).json({
                status: 404,
                message: "Requested Image Id is Not Present or it is Invalid"
            })
        }

        if (!currentImage.imageId) {
            return res.status(404).json({
                status: 404,
                message: "Requested Image Id is Not Present or it is Invalid"
            })
        }

        if (req.userInfo.userId !== currentImage.uploadedBy._id.toString("hex")) {
            return res.status(403).json({
                status: 403,
                message: "Only Respective Admin Uploaded the Image has the Authorization to Delete it"
            })
        }

        const deletedImage = await deleteImageFromCloudinary(currentImage.imageId);

        if (!deletedImage) {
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
            message: "Error: Something went Wrong!"+err
        })
    }
}