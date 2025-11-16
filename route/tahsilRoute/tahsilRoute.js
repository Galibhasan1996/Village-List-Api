import express from "express"
import { addMultipleTahsilController, byNameTahsilController, createTahsilController, deleteAllTahsilController, deleteTahsilController, getAllTahsilController, getTahsilByDistrictNameController } from "../../controller/tahsilController/tahsilController.js"

const route = express.Router()

// -------------create-------------------
route.post("/create", createTahsilController)
// -----------get all tahsil---------------
route.get("/getAllTahsil", getAllTahsilController)
// -----------delete tahsil------------------
route.delete("/delete/:id", deleteTahsilController)
// -----------get all tahsil by distric name--------------
route.get("/getTahsilByDistrictName/:name", getTahsilByDistrictNameController)
// -------------add multiple------------------
route.post("/addMultipleTahsil", addMultipleTahsilController)
// -------------delete All tahsil-----------------
route.delete("/deleteAllTahsil", deleteAllTahsilController)
// --------------by name-----------------
route.get("/byName", byNameTahsilController)





















export default route


