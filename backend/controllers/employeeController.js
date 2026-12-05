const { model } = require("mongoose")
const Employee = require("../models/Employee")
const mongoose = require("mongoose")
const fs = require("fs/promises")
const path = require("path")

const createEmployee = async (request, response, next) => {
    try{
        const {
            first_name,
            last_name,
            email,
            position,
            salary,
            date_of_joining,
            department
        } = request.body

        const employee = await Employee.create({
            first_name,
            last_name,
            email,
            position,
            salary,
            date_of_joining,
            department,
            profile_picture: request.file
                ? `/uploads/${request.file.filename}`
                : null,
            user: request.user.id
        })

        return response.status(201).json({
            message : "Employee created successfully",
            employee
        })

    } catch(error){
        next(error)
    }
}

const deleteProfilePicture = async (picturePath) => {
    if (!picturePath) return

    if (!/^\/uploads\/[a-f0-9-]{36}\.(jpg|png|webp)$/i.test(picturePath)) {
        return
    }

    try {
        const filePath = path.join(
            __dirname,
            "../uploads",
            path.basename(picturePath)
        )

        await fs.unlink(filePath)

    } catch (error) {
        if (error.code !== "ENOENT") {
            console.error("Profile picture cleanup failed")
        }
    }
}

const getAllEmployees = async (request,response, next) => {
    try{
        const employees = await Employee.find({
            user : request.user.id
        })

        return response.status(200).json({
            employees
        })

    } catch(error){
        next(error)
    }
}


const getEmployeeById = async (request, response, next) => {
    try{
        const { eid } = request.params

        if (!mongoose.isValidObjectId(eid)){
            return response.status(400).json({
                message : "Invalid employee ID"
            })
        }

        const employee = await Employee.findOne({
            _id : eid,
            user : request.user.id
        })

        if(!employee){
            return response.status(404).json({
                message : "Employee not found"
            })
        }

        return response.status(200).json({
            employee
        })

    } catch(error){
        next(error)
    }
}

const updateEmployee = async (request, response, next) => {
    try {
        const { eid } = request.params

        const allowedFields = [
            "first_name",
            "last_name",
            "email",
            "position",
            "salary",
            "date_of_joining",
            "department"
        ]

        const updates = {}
        const body = request.body || {}

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(body, field)) {
                updates[field] = body[field]
            }
        }

        if (request.file) {
            updates.profile_picture = `/uploads/${request.file.filename}`
        }

        if (Object.keys(updates).length === 0) {
            return response.status(400).json({
                message: "No valid fields provided for update"
            })
        }

        const employee = await Employee.findOneAndUpdate(
            { _id: eid, user: request.user.id },
            { $set: updates },
            { new: true, runValidators: true }
        )

        if (!employee) {
            const error = new Error("Employee not found")
            error.status = 404
            return next(error)
        }

        if (request.file) {
            request.file = undefined

            await deleteProfilePicture(
                request.employee.profile_picture
            )
        }

        return response.status(200).json({
            message: "Employee updated successfully",
            employee
        })

    } catch (error) {
        next(error)
    }
}

const deleteEmployee = async (request, response, next) => {
    try {
        const { eid } = request.query

        if (!mongoose.isValidObjectId(eid)) {
            return response.status(400).json({
                message: "Invalid employee ID"
            })
        }

        const employee = await Employee.findOneAndDelete({
            _id: eid,
            user: request.user.id
        })

        if (!employee) {
            return response.status(404).json({
                message: "Employee not found"
            })
        }

        await deleteProfilePicture(employee.profile_picture)
        return response.status(204).send()
       
    } catch (error) {
        next(error)
    }
}

const searchEmployees = async (request, response, next) => {
    try {
        const { department, position } = request.query

        const filters = {
            user: request.user.id
        }

        const escapeRegex = (value) =>
            value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

        for (const [field, value] of Object.entries({
            department,
            position
        })) {
            if (value !== undefined) {
                if (
                    typeof value !== "string" ||
                    !value.trim() ||
                    value.length > 100
                ) {
                    return response.status(400).json({
                        message: `Invalid ${field} search value`
                    })
                }

                filters[field] = {
                    $regex: escapeRegex(value.trim()),
                    $options: "i"
                }
            }
        }

        const employees = await Employee.find(filters)

        return response.status(200).json({
            employees
        })

    } catch (error) {
        next(error)
    }
}



module.exports = {
    createEmployee,
    getAllEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee,
    searchEmployees
}