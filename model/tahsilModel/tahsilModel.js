import mongoose from "mongoose";


const tahsilSchema = new mongoose.Schema({
    tahsilName: {
        type: String,
        required: [true, "Please provide a tahsil name"],
        trim: true,
        lowercase: true
    },
    districtID: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "District",
    }],
    stateID: [{
        type: mongoose.Types.ObjectId,
        ref: "State",
    }],
    villageID: [{
        type: mongoose.Types.ObjectId,
        ref: "Village",
    }],
}, { timestamps: true });

export const tahsilModel = mongoose.model("Tahsil", tahsilSchema);