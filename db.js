import mongoose from "mongoose";
import chalk from "chalk";
import { config, currentIPAddress, currentTime, styleConsole } from "./util/envHelper/envHelper.js";
import { tahsilModel } from "./model/tahsilModel/tahsilModel.js";


export const connectDB = async () => {
    try {
        mongoose.connect(config.get("MONGO_URI"),)
            .then(() => {
                console.log(`DB Connected ( ${chalk.bold.red(currentIPAddress())}:${chalk.bold.red(config.get("PORT"))} ${chalk.bold.red(currentTime)} )`);
                // const dropIndex = tahsilModel.collection.dropIndex("tahsilName_1");
                // console.log(" ➡️ ~ db.js:13 ~ connectDB ~ dropIndex:--", dropIndex);

            })
            .catch((error) => {
                styleConsole("🚀 ~ file: db.js:12 ~ connectDB ~ error:", "error", error.message)
            })
    } catch (error) {
        styleConsole("🚀 ~ file: db.js:15 ~ connectDB ~ error:", "error", error.message)
    }
}




