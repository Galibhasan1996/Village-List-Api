import fs from "node:fs";
import path from "node:path";
import { DistrictModel } from "../../model/districModel/districModel.js";
import { StateModel } from "../../model/stateModel/stateModel.js";
import { tahsilModel } from "../../model/tahsilModel/tahsilModel.js";
import { styleConsole } from "../../util/envHelper/envHelper.js";

export const createTahsilController = async (req, res) => {
    try {

        const { tahsilName, districtName, stateName } = req.body

        if (!tahsilName) {
            return res.status(400).json({
                status: false,
                error: "Tahsil name is required"
            })
        }

        // -------------find district--------------------

        const existDistrict = await DistrictModel.findOne({ districtName: districtName.trim() })

        if (!existDistrict) {
            return res.status(400).json({
                status: false,
                error: "District not found"
            })
        }
        // -------------find state----------------------

        const existState = await StateModel.findOne({ stateName: stateName.trim() })

        if (!existState) {
            return res.status(400).json({
                status: false,
                error: "State not found"
            })
        }


        const existTahsil = await tahsilModel.findOne({ tahsilName: tahsilName.trim() })

        if (existTahsil) {
            return res.status(400).json({
                status: false,
                error: "Tahsil already exist"
            })
        }

        const create = await tahsilModel.create({
            tahsilName: tahsilName.trim()
        })

        if (!create) {
            return res.status(400).json({
                status: false,
                error: "Tahsil not created"
            })
        }

        create.districtID = existDistrict._id
        create.stateID = existState._id

        await create.save()

        existDistrict.tahsilID.push(create._id)
        await existDistrict.save()

        return res.status(200).json({
            status: true,
            message: "Tahsil created successfully",
            data: create
        })

    } catch (error) {
        console.log("🚀 ~ tahsilController.js:1 ~ createTahsilController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};


export const getAllTahsilController = async (req, res) => {
    try {

        const tahsil = await tahsilModel.find({}).sort({ tahsilName: 1 })
        if (!tahsil) {
            return res.status(400).json({
                status: false,
                error: "Tahsil not found"
            })
        }

        return res.status(200).json({
            status: true,
            message: "Tahsil fetch successfully",
            count: tahsil.length,
            data: tahsil
        })


    } catch (error) {
        console.log("🚀 ~ tahsilController.js:84 ~ getAllTahsilController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};


export const deleteTahsilController = async (req, res) => {
    try {

        const { id } = req.params

        if (!id) {
            return res.status(400).json({
                status: false,
                error: "Tahsil id is required"
            })
        }

        const deleteTahsil = await tahsilModel.findByIdAndDelete({ _id: id })

        if (!deleteTahsil) {
            return res.status(400).json({
                status: false,
                error: "Tahsil not found"
            })
        }


        return res.status(200).json({
            status: true,
            message: "Tahsil deleted successfully",
            data: deleteTahsil
        })


    } catch (error) {
        console.log("🚀 ~ tahsilController.js:112 ~ deleteTahsilController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};

export const getTahsilByDistrictNameController = async (req, res) => {
    try {

        const { name } = req.params


        if (!name) {
            return res.status(400).json({
                status: false,
                error: "District name is required"
            })
        }

        const tahsil = await DistrictModel.findOne({ districtName: name }).populate("tahsilID")

        if (!tahsil) {
            return res.status(400).json({
                status: false,
                error: "Tahsil not found"
            })
        }


        return res.status(200).json({
            status: true,
            message: "Tahsil fetch successfully",
            count: tahsil.length,
            data: tahsil
        })


    } catch (error) {
        console.log("🚀 ~ tahsilController.js:156 ~ getTahsilByDistrictNameController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};

export const addMultipleTahsilController = async (req, res) => {
    try {
        // ----------- Load JSON File -----------
        const filePath = path.join(process.cwd(), "data", "tahsil.json");
        const fileData = fs.readFileSync(filePath, "utf-8");
        const tahsilList = JSON.parse(fileData);

        if (!Array.isArray(tahsilList) || tahsilList.length === 0) {
            return res.status(400).json({
                status: false,
                error: "Tahsil data must be a non-empty array.",
            });
        }

        // ----------- Extract Unique State and District Names -----------
        const uniqueStateNames = [...new Set(tahsilList.map(t => t.stateName?.trim().toLowerCase()))];

        // ----------- Validate State -----------
        const state = await StateModel.findOne({ stateName: uniqueStateNames[0] });
        if (!state) {
            return res.status(400).json({
                status: false,
                error: "State not found in database.",
            });
        }

        const resultSummary = [];

        for (const item of tahsilList) {
            const tahsilName = item.tahsilName?.trim();
            const districtName = item.districtName?.trim();

            if (!tahsilName || !districtName) {
                resultSummary.push({
                    tahsilName,
                    status: "failed",
                    reason: "Missing tahsilName or districtName.",
                });
                continue;
            }

            const district = await DistrictModel.findOne({ districtName: districtName });

            if (!district) {
                resultSummary.push({
                    tahsilName,
                    status: "failed",
                    reason: `District '${districtName}' not found.`,
                });
                continue;
            }

            // ----------- Insert New Tahsil -----------
            const newTahsil = await tahsilModel.create({
                tahsilName,
                districtID: district._id,
                stateID: state._id,
            });


            district.tahsilID.push(newTahsil._id);
            await district.save();

            resultSummary.push({
                tahsilName,
                status: "added",
            });
        }

        return res.status(200).json({
            status: true,
            message: "Tahsil import completed.",
            summary: {
                total: resultSummary.length,
                added: resultSummary.filter(r => r.status === "added").length,
                skipped: resultSummary.filter(r => r.status === "skipped").length,
                failed: resultSummary.filter(r => r.status === "failed").length,
            },
            data: resultSummary,
        });

    } catch (error) {
        console.log(" ➡️ ~ tahsilController.js:285 ~ addMultipleTahsilController ~ error:--", error);
        return res.status(500).json({
            status: false,
            error: error.message,
        });
    }
};

export const deleteAllTahsilController = async (req, res) => {
    try {

        const deleteTahsil = await tahsilModel.deleteMany({})

        if (!deleteTahsil) {
            return res.status(400).json({
                status: false,
                error: "Tahsil not found"
            })
        }


        const district = await DistrictModel.find({})

        if (!district) {
            return res.status(400).json({
                status: false,
                error: "District not found"
            })
        }


        await DistrictModel.updateMany({}, { $set: { tahsilID: [] } })


        return res.status(200).json({
            status: true,
            message: "Tahsil deleted successfully",
            count: deleteTahsil.length,
            data: deleteTahsil
        })

    } catch (error) {
        console.log("🚀 ~ tahsilController.js:293 ~ deleteAllTahsilController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};


export const byNameTahsilController = async (req, res) => {
    try {

        const { tahsilName } = req.query

        if (!tahsilName) {
            return res.status(400).json({
                status: false,
                error: "Tahsil name is required"
            })
        }


        const tahsil = await tahsilModel.findOne({ tahsilName: tahsilName })

        if (!tahsil) {
            return res.status(400).json({
                status: false,
                error: "Tahsil not found"
            })
        }

        return res.status(200).json({
            status: true,
            message: "Tahsil fetch successfully",
            data: tahsil
        })


    } catch (error) {
        console.log("🚀 ~ tahsilController.js:337 ~ byNameTahsilController ~ error:", error);
        return res.status(400).json({
            status: false,
            error: error.message
        })
    }
};



