import mongoose from "mongoose";


const districtSchema = new mongoose.Schema({
    districtName: {
        type: String,
        required: [true, "Please provide a district name"],
        trim: true,
        // unique: true,
        lowercase: true

    },
    statwList: [{
        type: mongoose.Types.ObjectId,
        ref: "State",
        // required: [true, "Please provide a state ID"]
    }],
    stateName: {
        type: String,
        required: [true, "Please provide a state name"]

    },
    tahsilID: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tahsil",
        // required: [true, "Please provide a district ID"],
    }],
}, { timestamps: true });

export const DistrictModel = mongoose.model("District", districtSchema);