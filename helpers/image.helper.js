import v2 from "../config/image.cloud.js"

const uploadImageToCloudinary = async (file) => {
    try{
        // Uploading the Image on Cloudinary
        const result = await v2.uploader.upload(file.path);

        return {
            imageUrl: result.secure_url,
            imageId: result.public_id
        }
    }
    catch (err) {
        throw new Error(`Error: ${err}`)
    }
}

export const deleteImageFromCloudinary = async (imageId) => {
    try {
        // Deleting the Uploaded the Image on Cloudinary using its Public ID
        const result = await v2.uploader.destroy(imageId);

        return result;
    }
    catch (err) {
        throw new Error(`Error: ${err}`);
    }
}

export default uploadImageToCloudinary;