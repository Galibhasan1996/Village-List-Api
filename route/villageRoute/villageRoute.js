import express from "express";
import { addMultipleVillageController, createVillageController, deleteAllVillageController, deleteVillageController, getAllVillageController, getVillageByTahsilNameController } from "../../controller/villageController/villageController.js";
import { villageValidation } from "../../util/validation/validation.js";

const route = express.Router()

// ------------create ------------------
route.post("/create", villageValidation, createVillageController)
// ---------------get village --------------------
route.get("/get", getAllVillageController)
// ---------------add multiple village---------------
route.post("/addMultipleVillage", addMultipleVillageController)
// -----------delete all village------------------
route.delete("/deleteAllVillage", deleteAllVillageController)
// ----------------delete one -------------------
route.delete("/delete/:id", deleteVillageController)
// ----------------get village by tahsil name------------------
route.get("/getByTahsilName/:name", getVillageByTahsilNameController)














export default route