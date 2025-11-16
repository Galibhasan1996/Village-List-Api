import { validationResult } from "express-validator"
import { DistrictModel } from "../../model/districModel/districModel.js";
import { StateModel } from "../../model/stateModel/stateModel.js";
import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import { styleConsole } from "../../util/envHelper/envHelper.js";
export const createDistrictController = async (req, res) => {
    try {

        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({
                status: false,
                error: errors.array()
            })
        }

        const { stateName, districtName } = req.body

        const stateExist = await StateModel.findOne({ stateName: stateName.trim() })

        if (!stateExist) {

            return res.status(400).json({
                status: false,
                error: "State not found"
            })
        }

        const exist = await DistrictModel.findOne({ districtName: districtName.trim() })

        if (exist) {
            return res.status(400).json({
                status: false,
                error: "District already exist"
            })
        }

        const createDistrict = await DistrictModel.create({
            districtName: districtName.trim(),
            stateName: stateName.trim()
        })

        createDistrict.statwList.push(stateExist._id)

        await createDistrict.save()

        stateExist.districtID.push(createDistrict._id)

        await stateExist.save()

        return res.status(200).json({
            status: true,
            message: "District created successfully",
            data: createDistrict
        })

    } catch (error) {
        console.log("🚀 ~ districController.js:1 ~ createDistrictController ~ error:", error);
        return res.status(400).res.json({
            status: false,
            error: error.message
        })
    }
};


export const getAllDistrictController = async (req, res) => {
    try {

        const allDistrict = await DistrictModel.find({})

        if (!allDistrict) {
            return res.status(400).json({
                status: false,
                error: "destrict not found"
            })
        }

        return res.status(200).json({
            status: true,
            message: "district fetch successfully",
            count: allDistrict.length,
            data: allDistrict
        })

    } catch (error) {
        console.log("🚀 ~ districController.js:65 ~ getAllDistrictController ~ error:", error);
        return res.status(400).res.json({
            status: false,
            error: error.message
        })
    }
};


export const deleteByIdDistrictController = async (req, res) => {
    try {

        const { id } = req.params

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                status: false,
                error: "Invalid id"
            })
        }

        const deleteDistrict = await DistrictModel.findByIdAndDelete({ _id: id })

        if (!deleteDistrict) {
            return res.status(400).json({
                status: false,
                error: "District not found"
            })
        }

        return res.status(200).json({
            status: true,
            message: "District deleted successfully",
            data: deleteDistrict
        })

    } catch (error) {
        console.log("🚀 ~ districController.js:96 ~ deleteByIdDistrictController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};


export const deleteAllDistrictController = async (req, res) => {
    try {
        // Find all districts before deletion
        const districts = await DistrictModel.find({});

        if (!districts.length) {
            return res.status(404).json({
                status: false,
                error: "No districts found to delete",
            });
        }

        // Get unique state names from all districts
        const stateNames = [...new Set(districts.map(d => d.stateName))];

        // Delete all districts
        const deleteResult = await DistrictModel.deleteMany({});

        // Update all related states — clear districtID arrays
        await StateModel.updateMany(
            { stateName: { $in: stateNames } },
            { $set: { districtID: [] } }
        );

        return res.status(200).json({
            status: true,
            message: "All districts deleted successfully",
            deletedCount: deleteResult.deletedCount,
        });

    } catch (error) {
        console.error("🚀 ~ deleteAllDistrictController ~ error:", error);
        return res.status(500).json({
            status: false,
            error: error.message,
        });
    }
};

export const getDistrictByStateController = async (req, res) => {
    try {

        const { name } = req.params

        if (!name) {
            return res.status(400).json({
                status: false,
                error: "State name is required"
            })
        }

        const districtList = await StateModel.findOne({ stateName: name.trim() }).populate("districtID")

        if (!districtList) {
            return res.status(400).json({
                status: false,
                error: "State not found"
            })
        }

        return res.status(200).json({
            status: true,
            message: "District fetch successfully",
            count: districtList.districtID.length,
            data: districtList
        })

    } catch (error) {
        console.log("🚀 ~ districController.js:259 ~ getDistrictByStateController ~ error:", error);
        return res.status(400).json({
            status: false,
            bottom: "Bottom",
            error: error.message
        })
    }
};


export const getDistrictByNameController = async (req, res) => {
    try {

        const { name } = req.body

        if (!name) {
            return res.status(400).json({
                status: false,
                error: "District name is required"
            })
        }

        const districtList = await DistrictModel.findOne({ districtName: name.trim() })

        if (!districtList) {
            return res.status(400).json({
                status: false,
                error: "District not found"
            })
        }

        return res.status(200).json({
            status: true,
            message: "District fetch successfully",
            data: districtList
        })

    } catch (error) {
        console.log("🚀 ~ districController.js:298 ~ getDistrictByNameController ~ error:", error);
        return res.status(400).json({
            status: false,
            bottom: "Bottom",
            error: error.message
        })
    }
};



export const createMultipleDistrictController = async (req, res) => {
    try {
        // Read district data from JSON file
        const filePath = path.join(process.cwd(), "data", "districts.json");
        const fileData = fs.readFileSync(filePath, "utf-8");
        const districts = JSON.parse(fileData);

        if (!Array.isArray(districts) || districts.length === 0) {
            return res.status(400).json({
                status: false,
                message: "District data must be a non-empty array.",
            });
        }

        // Extract all unique state names
        const allStateNames = [...new Set(districts.map(d => d.stateName?.trim()).filter(Boolean))];

        if (allStateNames.length === 0) {
            return res.status(400).json({
                status: false,
                message: "No valid state names found in district data.",
            });
        }

        const resultSummary = [];

        // Process each state separately
        for (const stateName of allStateNames) {
            const stateExist = await StateModel.findOne({ stateName });

            if (!stateExist) {
                resultSummary.push({
                    stateName,
                    status: "failed",
                    reason: `State "${stateName}" not found.`,
                });
                continue;
            }

            // Get all districts for this state
            const stateDistricts = districts.filter(d => d.stateName.trim() === stateName);
            const existingDistricts = await DistrictModel.find({ stateName });
            const existingNames = existingDistricts.map(d => d.districtName.toLowerCase());

            // Filter out already existing ones
            const newDistricts = stateDistricts
                .filter(d => !existingNames.includes(d.districtName.toLowerCase()))
                .map(d => ({
                    districtName: d.districtName.trim(),
                    stateName,
                }));

            if (newDistricts.length === 0) {
                resultSummary.push({
                    stateName,
                    status: "skipped",
                    message: "All districts already exist for this state.",
                });
                continue;
            }

            // Insert new districts
            const inserted = await DistrictModel.insertMany(newDistricts);

            // Link new district IDs to the state
            stateExist.districtID.push(...inserted.map(d => d._id));
            await stateExist.save();

            resultSummary.push({
                stateName,
                status: "success",
                added: inserted.length,
                message: `${inserted.length} new districts added.`,
            });
        }

        return res.status(201).json({
            status: true,
            message: "District import completed.",
            summary: resultSummary,
        });

    } catch (error) {
        console.log(" ➡️ ~ districController.js:336 ~ createMultipleDistrictController ~ error:--", error);
        return res.status(500).json({
            status: false,
            error: error.message,
        });
    }
};