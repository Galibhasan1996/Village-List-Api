import express from "express";
import { createStateController, deleteStateController, getAllStateController, getAllStateNameController, getBySearchStateController, updateStateController } from "../../controller/stateController/StateController.js";
import { stateValidation } from "../../util/validation/validation.js";

const route = express.Router()


// ---------------create state------------------
route.post("/create", stateValidation, createStateController)
// --------get all state-------------------
route.get("/getAllState", getAllStateController)
// --------------get state by name & search----------------

route.get("/getSearchByState", getBySearchStateController)

// -----------update state----------------
route.put("/update/:id", updateStateController)
// --------------get all state only name-------------
route.get("/getAllStateName", getAllStateNameController)
// ------------delete state---------------
route.delete("/delete/:id", deleteStateController)











export default route


