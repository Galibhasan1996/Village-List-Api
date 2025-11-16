import mongoose from "mongoose";


const stateSchema = new mongoose.Schema({
    stateName: {
        type: String,
        unique: true,
        lowercase: true,
        trim: true,
        required: [true, "Please provide a state name"],
    },
    districtID: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "District",
        // required: [true, "Please provide a district ID"],
    }],
}, { timestamps: true });

export const StateModel = mongoose.model("State", stateSchema);