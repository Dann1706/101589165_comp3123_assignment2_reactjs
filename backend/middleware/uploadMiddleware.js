const multer = require("multer")
const path = require("path")
const { randomUUID } = require("crypto")

const allowedTypes = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp"
}

const storage = multer.diskStorage({
    destination: (request, file, callback) => {
        callback(null, path.join(__dirname, "../uploads"))
    },

    filename: (request, file, callback) => {
        const extension = allowedTypes[file.mimetype]
        callback(null, randomUUID() + extension)
    }
})

const fileFilter = (request, file, callback) => {
    if (!Object.hasOwn(allowedTypes, file.mimetype)) {
        const error = new Error(
            "Only JPEG, PNG and WebP images are allowed"
        )
        error.status = 400
        return callback(error)
    }

    callback(null, true)
}

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024,
        files: 1
    }
})

module.exports = upload