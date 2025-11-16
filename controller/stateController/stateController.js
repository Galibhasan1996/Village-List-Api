import { validationResult } from "express-validator"
import { StateModel } from "../../model/stateModel/stateModel.js";


export const createStateController = async (req, res) => {
    try {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({
                status: false,
                error: errors.array()
            })
        }
        const { stateName } = req.body

        const exist = await StateModel.findOne({ stateName: stateName.trim() })

        if (exist) {
            return res.status(400).json({
                status: false,
                error: "State already exist"
            })
        }

        const createState = await StateModel.create({
            stateName: stateName.trim()
        })

        if (createState) {
            return res.status(200).json({
                status: true,
                message: "State created successfully",
                data: createState
            })
        }

    } catch (error) {
        console.log("🚀 ~ stateController.js:38 ~ createStateController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};

export const getAllStateController = async (req, res) => {
    try {

        const allstate = await StateModel.find({}).sort({ stateName: 1 })

        if (!allstate) {
            return res.status(400).json({
                status: false,
                error: "State not found"
            })
        }

        return res.status(200).json({
            status: true,
            message: "State fetched successfully",
            count: allstate.length,
            data: allstate
        })

    } catch (error) {
        console.log("🚀 ~ stateController.js:46 ~ getAllStateController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};


export const getBySearchStateController = async (req, res) => {
    try {

        const { stateName } = req.body

        if (!stateName) {
            return res.status(400).json({
                status: false,
                error: "State name is required"
            })
        }

        const state = await StateModel.find({ stateName: { $regex: stateName, $options: "i" } })

        if (!state) {
            return res.status(400).json({
                status: false,
                error: "State not found"
            })
        }

        return res.status(200).json({
            status: true,
            message: "State fetched successfully",
            data: state
        })

    } catch (error) {
        console.log("🚀 ~ StateController.js:75 ~ getBySearchStateController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};

export const updateStateController = async (req, res) => {
    try {

        const { id } = req.params
        const { stateName } = req.body

        if (!id) {
            return res.status(400).json({
                status: false,
                error: "State id is required"
            })
        }

        if (!stateName) {
            return res.status(400).json({
                status: false,
                error: "State name is required"
            })
        }

        const state = await StateModel.findByIdAndUpdate({ _id: id }, { stateName: stateName.trim() }, { new: true })
        if (!state) {
            return res.status(400).json({
                status: false,
                error: "State not found"
            })
        }

        return res.status(200).json({
            status: true,
            message: "State updated successfully",
            data: state
        })


    } catch (error) {
        console.log("🚀 ~ StateController.js:111 ~ updateStateController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};

export const getAllStateNameController = async (req, res) => {
    try {

        const onlyName = await StateModel.find({}, { stateName: 1, _id: 0 }).sort({ stateName: 1 })

        if (!onlyName) {
            return res.status(400).json({
                status: false,
                error: "State not found"
            })
        }

        return res.status(200).json({
            status: true,
            message: "State fetched successfully",
            count: onlyName.length,
            data: onlyName
        })


    } catch (error) {
        console.log("🚀 ~ StateController.js:155 ~ getAllStateNameController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};

export const deleteStateController = async (req, res) => {
    try {

        const { id } = req.params

        if (!id) {
            return res.status(400).json({
                status: false,
                error: "State id is required"
            })
        }

        const deleteState = await StateModel.findByIdAndDelete({ _id: id })

        if (!deleteState) {
            return res.status(400).json({
                status: false,
                error: "State not found"
            })
        }

        return res.status(200).json({
            status: true,
            message: "State deleted successfully",
            data: deleteState
        })

    } catch (error) {
        console.log("🚀 ~ StateController.js:184 ~ deleteStateController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};