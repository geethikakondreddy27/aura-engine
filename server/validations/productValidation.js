import Joi from "joi";

export const productSchema = Joi.object({
    productName: Joi.string()
        .trim()
        .min(1)
        .required()
        .messages({
            "string.empty": "Product name is required.",
            "string.min": "Product name cannot be empty.",
            "any.required": "Product name is required."
        }),

    sku: Joi.string()
        .trim()
        .min(1)
        .required()
        .messages({
            "string.empty": "SKU is required.",
            "string.min": "SKU cannot be empty.",
            "any.required": "SKU is required."
        }),

    category: Joi.string()
        .trim()
        .min(1)
        .required()
        .messages({
            "string.empty": "Category is required.",
            "string.min": "Category cannot be empty.",
            "any.required": "Category is required."
        }),

    price: Joi.number()
        .min(0)
        .required()
        .messages({
            "number.base": "Price must be a number.",
            "number.min": "Price cannot be negative.",
            "any.required": "Price is required."
        }),

    cost: Joi.number()
        .min(0)
        .required()
        .messages({
            "number.base": "Cost must be a number.",
            "number.min": "Cost cannot be negative.",
            "any.required": "Cost is required."
        }),

    stockQuantity: Joi.number()
        .integer()
        .min(0)
        .required()
        .messages({
            "number.base": "Stock quantity must be a number.",
            "number.integer": "Stock quantity must be an integer.",
            "number.min": "Stock quantity cannot be negative.",
            "any.required": "Stock quantity is required."
        }),

    reorderLevel: Joi.number()
        .integer()
        .min(0)
        .required()
        .messages({
            "number.base": "Reorder level must be a number.",
            "number.integer": "Reorder level must be an integer.",
            "number.min": "Reorder level cannot be negative.",
            "any.required": "Reorder level is required."
        })

}).custom((value, helpers) => {

    if (value.price < value.cost) {
        return helpers.message(
            "Product price cannot be lower than its cost."
        );
    }

    return value;
});