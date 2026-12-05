const multer = require("multer")
const fs = require("fs/promises")

const errorHandler = async (error, request, response, next) => {
    console.error(error.message)

    if (request.file?.path) {
        try {
            await fs.unlink(request.file.path)
        } catch (cleanupError) {
            if (cleanupError.code !== "ENOENT") {
                console.error("Upload cleanup failed")
            }
        }
    }

    if (error instanceof multer.MulterError) {
        return response.status(400).json({
            message: error.code === "LIMIT_FILE_SIZE"
                ? "Profile picture must not exceed 2 MB"
                : error.message
        })
    }

    const statusCode = error.status || error.statusCode || 500

    response.status(statusCode).json({
        message: statusCode === 500
            ? "Internal server error"
            : error.message
    })
}

module.exports = errorHandler