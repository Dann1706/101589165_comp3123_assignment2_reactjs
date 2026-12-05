const { body, validationResult } = require("express-validator")
const express = require("express")
const router = express.Router()
const protect = require("../middleware/authMiddleware")
const upload = require("../middleware/uploadMiddleware")
const {
    createEmployee,
    getAllEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee,
    searchEmployees
} = require("../controllers/employeeController")
const validateImage = require("../middleware/validateImage")
const checkEmployeeOwnership = require("../middleware/checkEmployeeOwnership")
const fs = require("fs/promises")

const validateEmployee = [
    body("first_name")
        .trim()
        .notEmpty()
        .withMessage("First name is required"),

    body("last_name")
        .trim()
        .notEmpty()
        .withMessage("Last name is required"),

    body("email")
        .isEmail()
        .withMessage("Please provide a valid email"),

    body("position")
        .trim()
        .notEmpty()
        .withMessage("Position is required"),

    body("salary")
        .isFloat({ min: 0 })
        .withMessage("Salary must be a positive number or zero"),

    body("date_of_joining")
        .isISO8601()
        .withMessage("Please provide a valid joining date"),

    body("department")
        .trim()
        .notEmpty()
        .withMessage("Department is required"),

    async (request, response, next) => {
    const errors = validationResult(request)

    if (!errors.isEmpty()) {
        if (request.file?.path) {
            try {
                await fs.unlink(request.file.path)
            } catch (error) {
                if (error.code !== "ENOENT") {
                    console.error("Upload cleanup failed")
                }
            }
        }

        return response.status(400).json({
            errors: errors.array()
        })
    }

    next()
    }
]

const validateEmployeeUpdate = [
    body("first_name")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("First name cannot be empty"),

    body("last_name")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Last name cannot be empty"),

    body("email")
        .optional()
        .isEmail()
        .withMessage("Please provide a valid email"),

    body("position")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Position cannot be empty"),

    body("salary")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Salary must be a positive number or zero"),

    body("date_of_joining")
        .optional()
        .isISO8601()
        .withMessage("Please provide a valid joining date"),

    body("department")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Department cannot be empty"),

    async (request, response, next) => {
    const errors = validationResult(request)

    if (!errors.isEmpty()) {
        if (request.file?.path) {
            try {
                await fs.unlink(request.file.path)
            } catch (error) {
                if (error.code !== "ENOENT") {
                    console.error("Upload cleanup failed")
                }
            }
        }

        return response.status(400).json({
            errors: errors.array()
        })
    }

    next()
    }
]

router.post(
    "/employees",
    protect,
    upload.single("profile_picture"),
    validateImage,
    validateEmployee,
    createEmployee
)
router.get("/employees", protect, getAllEmployees)
router.get("/employees/search", protect, searchEmployees)
router.get("/employees/:eid", protect, getEmployeeById)
router.put(
    "/employees/:eid",
    protect,
    checkEmployeeOwnership,
    upload.single("profile_picture"),
    validateImage,
    validateEmployeeUpdate,
    updateEmployee
)
router.delete("/employees", protect, deleteEmployee)

module.exports = router