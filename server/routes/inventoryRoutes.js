import express from "express";

import {
    getInventory,
    createProduct,
    updateProduct
} from "../controllers/inventoryController.js";

import validateRequest from "../middleware/validateRequest.js";

import { productSchema } from "../validations/productValidation.js";

const router = express.Router();

/* ----------------------------------
   Inventory Routes
----------------------------------- */

router.get("/", getInventory);

router.post(
    "/",
    validateRequest(productSchema),
    createProduct
);

router.put(
    "/:id",
    validateRequest(productSchema),
    updateProduct
);

export default router;