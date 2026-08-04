import mongoose from "mongoose";
import Product from "../models/Product.js";

/* ----------------------------------
   Get Inventory
----------------------------------- */

export const getInventory = async (req, res) => {
    try {

        const page = Math.max(parseInt(req.query.page) || 1, 1);

        const limit = Math.min(
            Math.max(parseInt(req.query.limit) || 50, 1),
            100
        );

        const skip = (page - 1) * limit;

        const search = req.query.search?.trim();
        const category = req.query.category?.trim();

        /* -----------------------------
           Safe Sorting
        ------------------------------ */

        const allowedSortFields = [
            "productName",
            "price",
            "stockQuantity",
            "category",
            "lastUpdated"
        ];

        let sortField = req.query.sort || "productName";
        let sortOrder = 1;

        if (sortField.startsWith("-")) {
            sortOrder = -1;
            sortField = sortField.substring(1);
        }

        const sort = allowedSortFields.includes(sortField)
            ? { [sortField]: sortOrder }
            : { productName: 1 };

        /* -----------------------------
           Filters
        ------------------------------ */

        const filter = {};

        if (search) {
            filter.productName = {
                $regex: search,
                $options: "i"
            };
        }

        if (category) {
            filter.category = category;
        }

        /* -----------------------------
           Database Queries
        ------------------------------ */

        const totalRecords = await Product.countDocuments(filter);

        const products = await Product.find(filter)
            .sort(sort)
            .skip(skip)
            .limit(limit)
            .lean();

        const totalPages = Math.ceil(totalRecords / limit);

        return res.status(200).json({
            success: true,
            message: "Inventory fetched successfully.",
            data: products,
            pagination: {
                totalRecords,
                totalPages,
                currentPage: page,
                hasNextPage: page < totalPages,
                limit
            }
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Failed to fetch inventory.",
            error: error.message
        });

    }
};

/* ----------------------------------
   Create Product
----------------------------------- */

export const createProduct = async (req, res) => {
    try {

        const product = await Product.create(req.body);

        return res.status(201).json({
            success: true,
            message: "Product created successfully.",
            data: product
        });

    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "SKU already exists."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to create product.",
            error: error.message
        });

    }
};

/* ----------------------------------
   Update Product
----------------------------------- */

export const updateProduct = async (req, res) => {
    try {

        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID."
            });
        }

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            {
                ...req.body,
                lastUpdated: new Date()
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product updated successfully.",
            data: product
        });

    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "SKU already exists."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to update product.",
            error: error.message
        });

    }
};