const mongoose = require("mongoose")
const Employee = require("../models/Employee")

const checkEmployeeOwnership = async (request, response, next) => {
    try {
        const { eid } = request.params

        if (!mongoose.isValidObjectId(eid)) {
            return response.status(400).json({
                message: "Invalid employee ID"
            })
        }

        const employee = await Employee.findOne({
            _id: eid,
            user: request.user.id
        })

        if (!employee) {
            return response.status(404).json({
                message: "Employee not found"
            })
        }

        request.employee = employee

        next()

    } catch (error) {
        next(error)
    }
}

module.exports = checkEmployeeOwnership