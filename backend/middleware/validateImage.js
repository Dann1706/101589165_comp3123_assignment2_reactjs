const validateImage = async (request, response, next) => {
    try {
        if (!request.file) {
            return next()
        }

        const { fileTypeFromFile } = await import("file-type")

        const detectedType = await fileTypeFromFile(
            request.file.path
        )

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ]

        if (
            !detectedType ||
            !allowedTypes.includes(detectedType.mime) ||
            detectedType.mime !== request.file.mimetype
        ) {
            const error = new Error(
                "Invalid or unsupported image file"
            )

            error.status = 400
            return next(error)
        }

        next()

    } catch (error) {
        next(error)
    }
}

module.exports = validateImage