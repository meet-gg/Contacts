import { body } from "express-validator";

const userRegisterValidator = () =>{
    return [ 
        body("email")
        .trim()
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Please provide a valid email address"),
        body("name")
        .trim()
        .notEmpty().withMessage("Name is required")
        .isLength({min : 3}).withMessage("Name must be at least 3 characters long"),
        body("password")
        .notEmpty().withMessage("Password is required")
        .isLength({min : 4}).withMessage("Password must be at least 4 characters long"),
    ]
}


const loginValidator = () =>{
    return [ 
        body("email")
        .trim()
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Please provide a valid email address"),
        body("password")
        .notEmpty().withMessage("Password is required")
        .isLength({min : 4}).withMessage("Password must be at least 4 characters long"),
    ]
}

export {userRegisterValidator,loginValidator};