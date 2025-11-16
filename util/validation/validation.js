import { check } from "express-validator"




export const stateValidation = [
    check("stateName").not().isEmpty().withMessage("State name is required"),
]

export const districtValidation = [
    check("districtName").not().isEmpty().withMessage("districtName name is required"),
    check("stateName").not().isEmpty().withMessage("stateName name is required"),
]



export const villageValidation = [
    check("villageName").not().isEmpty().withMessage("villageName name is required"),
    check("villageCode").not().isEmpty().withMessage("villageCode name is required"),
    check("stateName").not().isEmpty().withMessage("stateName name is required"),
    check("districtName").not().isEmpty().withMessage("districtName name is required"),
    check("tahsilName").not().isEmpty().withMessage("tahsilName name is required"),

]