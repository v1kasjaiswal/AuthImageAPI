import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDir = "uploads/";

//* Refer Multer Docs.
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        fs.mkdirSync(uploadDir, { recursive: true });
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(
            null,
            `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`
        )
    }
})

const checkFileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith("image")) {
        cb(null, true)
    }
    else {
        cb(new Error("Error: Only Image Files are allowed to be Uploaded!"))
    }
}

export default multer({
    storage: storage,
    fileFilter: checkFileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024  // 5MB file image Limit
    }
})