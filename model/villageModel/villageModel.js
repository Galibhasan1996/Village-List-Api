import mongoose from "mongoose";


const villageSchema = new mongoose.Schema({
    villageName: {
        type: String,
        required: [true, "Please provide a state name"],
        trim: true,
        lowercase: true
    },
    villageCode: {
        type: Number,
        required: [true, "Please provide a state name"],
        trim: true
    },
    districtID: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "District",
    }],
    stateID: [{
        type: mongoose.Types.ObjectId,
        ref: "State",
    }],
    tahsilID: [{
        type: mongoose.Types.ObjectId,
        ref: "Tahsil",
    }],
}, { timestamps: true });

export const villageModel = mongoose.model("Village", villageSchema);