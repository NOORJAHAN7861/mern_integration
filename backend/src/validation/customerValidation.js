import { body } from "express-validator";

export const customerValidator = [
  body("name").trim().notEmpty().withMessage("Name required"),
  body("email").isEmail().withMessage("Valid email required"),
  body("phone").trim().notEmpty().withMessage("Phone required"),
  body("company").optional().isString(),
  body("notes").optional().isString(),
];