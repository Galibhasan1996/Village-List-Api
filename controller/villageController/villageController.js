import { StateModel } from "../../model/stateModel/stateModel.js";
import { DistrictModel } from "../../model/districModel/districModel.js";
import { tahsilModel } from "../../model/tahsilModel/tahsilModel.js";
import { villageModel } from "../../model/villageModel/villageModel.js";
import { validationResult } from "express-validator";
import path from "node:path";
import fs from "node:fs";
import mongoose from "mongoose";

export const createVillageController = async (req, res) => {
    try {

        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({
                status: false,
                error: errors.array()
            })
        }

        const { villageName, villageCode, stateName, districtName, tahsilName } = req.body

        // -------------find state -------------------
        const state = await StateModel.findOne({ stateName: stateName.trim() })

        if (!state) {
            return res.status(400).json({
                status: false,
                error: "State not found"
            })
        }
        // -------------find district--------------------
        const district = await DistrictModel.findOne({ districtName: districtName.trim() })

        if (!district) {
            return res.status(400).json({
                status: false,
                error: "District not found"
            })
        }

        // -------------find tahsil--------------------

        const tahsil = await tahsilModel.findOne({ tahsilName: tahsilName.trim() })

        if (!tahsil) {
            return res.status(400).json({
                status: false,
                error: "Tahsil not found"
            })
        }


        const createVillage = await villageModel.create({
            villageName,
            villageCode,
            stateID: state._id,
            districtID: district._id,
            tahsilID: tahsil._id
        })


        return res.status(200).json({
            status: true,
            message: "Village created successfully",
            data: createVillage
        })



    } catch (error) {
        console.log("🚀 ~ villageController.js:1 ~ createVillageController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};

export const getAllVillageController = async (req, res) => {
    try {

        const village = await villageModel.find({})

        if (!village) {
            return res.status(400).json({
                status: false,
                error: "Village not found"
            })
        }

        return res.status(200).json({
            status: true,
            message: "Village fetched successfully",
            count: village.length,
            data: village
        })


    } catch (error) {
        console.log("🚀 ~ villageController.js:77 ~ getAllVillageController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};

export const addMultipleVillageController = async (req, res) => {
    try {
        // --------------get file-----------------
        const filePath = path.join(process.cwd(), "data", "village.json");
        const fileData = fs.readFileSync(filePath, "utf-8");
        const villageList = JSON.parse(fileData);


        if (!Array.isArray(villageList || villageList.length === 0)) {
            return res.status(400).json({
                status: false,
                error: "Village data must be a non-empty array."
            })
        }

        // ----------------unique state name---------------
        const stateName = [...new Set(villageList.map((village) => village.stateName?.trim()))];
        const districtName = [...new Set(villageList.map((village) => village.districtName?.trim()))];
        const tahsilName = [...new Set(villageList.map((village) => village.tahsilName?.trim()))];

        if (stateName.length === 0) {
            return res.status(400).json({
                status: false,
                error: "No valid state names found in village data."
            })
        }

        if (districtName.length === 0) {
            return res.status(400).json({
                status: false,
                error: "No valid district names found in village data."
            })
        }

        if (tahsilName.length === 0) {
            return res.status(400).json({
                status: false,
                error: "No valid tahsil names found in village data."
            })
        }


        const state = await StateModel.findOne({ stateName: stateName[0] })

        if (!state) {
            return res.status(400).json({
                status: false,
                error: "State not found in database."
            })
        }


        const district = await DistrictModel.findOne({ districtName: districtName[0] })

        if (!district) {
            return res.status(400).json({
                status: false,
                error: "District not found in database."
            })
        }


        const tahsil = await tahsilModel.findOne({ tahsilName: tahsilName[0] })

        if (!tahsil) {
            return res.status(400).json({
                status: false,
                error: "Tahsil not found in database."
            })
        }


        var data = []

        for (const item of villageList) {

            const newVillage = await villageModel.create({
                villageName: item.villageName,
                villageCode: item.villageCode,
                stateID: state._id,
                districtID: district._id,
                tahsilID: tahsil._id
            })

            tahsil.villageID.push(newVillage._id)
            await tahsil.save()

            data.push(newVillage)
        }

        return res.status(200).json({
            status: true,
            message: "Village created successfully",
            count: data.length,
            data: data
        })

    } catch (error) {
        console.log("🚀 ~ villageController.js:106 ~ addMultipleVillageController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};


export const deleteVillageController = async (req, res) => {
    try {

        const { id } = req.params

        if (!id || !mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                status: false,
                error: "Village id is required and must be a valid ObjectId"
            })
        }

        const deleteVillage = await villageModel.findByIdAndDelete({ _id: id })

        if (!deleteVillage) {
            return res.status(400).json({
                status: false,
                error: "Village not found"
            })
        }

        return res.status(200).json({
            status: true,
            message: "Village deleted successfully",
            data: deleteVillage
        })

    } catch (error) {
        console.log("🚀 ~ villageController.js:213 ~ deleteVillageController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};


export const deleteAllVillageController = async (req, res) => {
    try {

        const allVillage = await villageModel.deleteMany({})

        if (!allVillage) {
            return res.status(400).json({
                status: false,
                error: "Village not found"
            })
        }

        return res.status(200).json({
            status: true,
            message: "Village deleted successfully",
            count: allVillage.length,
            data: allVillage
        })

    } catch (error) {
        console.log("🚀 ~ villageController.js:251 ~ deleteAllVillageController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};


export const getVillageByTahsilNameController = async (req, res) => {
    try {

        const { name } = req.params

        if (!name) {
            return res.status(400).json({
                status: false,
                error: "Tahsil name is required"
            })
        }


        const village = await tahsilModel.findOne({ tahsilName: name }).populate("villageID")

        if (!village) {
            return res.status(400).json({
                status: false,
                error: "Tahsil not found"
            })
        }


        return res.status(200).json({
            status: true,
            message: "Village fetched successfully",
            count: village.villageID.length,
            data: village
        })



    } catch (error) {
        console.log("🚀 ~ villageController.js:283 ~ getVillageByTahsilNameController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};