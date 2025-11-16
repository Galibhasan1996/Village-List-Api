import express from "express";
import { createDistrictController, createMultipleDistrictController, deleteAllDistrictController, deleteByIdDistrictController, getAllDistrictController, getDistrictByNameController, getDistrictByStateController } from "../../controller/districController/districController.js";
import { districtValidation } from "../../util/validation/validation.js";

const route = express.Router()

// ----------------create------------------
route.post("/create", districtValidation, createDistrictController)
// ------------get all district------------------
route.get("/getAllDistrict", getAllDistrictController)
// --------------delete-----------------
route.delete("/delete/:id", deleteByIdDistrictController)
// ------------add multiple district------------------
route.post("/addMultipleDistrict", createMultipleDistrictController)
// -------------delete all district------------------
route.delete("/deleteAllDistrict", deleteAllDistrictController)
// -------------get district by state-------------------

route.get("/getDistrictByState/:name", getDistrictByStateController)
// ----------get by name-----------------
route.get("/getByName", getDistrictByNameController)


















export default route