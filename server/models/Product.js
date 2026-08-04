import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        productName: {
            type: String,
            required: true,
            trim: true
        },

        sku: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        category: {
            type: String,
            required: true,
            trim: true
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },

        cost: {
            type: Number,
            required: true,
            min: 0
        },

        stockQuantity: {
            type: Number,
            required: true,
            min: 0
        },

        reorderLevel: {
            type: Number,
            required: true,
            min: 0
        },

        lastUpdated: {
            type: Date,
            default: Date.now
        }
    },
    {
        versionKey: false
    }
);

/* -------------------------------
   Database Indexes
-------------------------------- */


productSchema.index({ productName: 1 });
productSchema.index({ category: 1 });

/* -------------------------------
   Auto Update lastUpdated
-------------------------------- */


productSchema.pre("save", function () {
    this.lastUpdated = new Date();
});

productSchema.pre("findOneAndUpdate", function () {
    this.set({
        lastUpdated: new Date()
    });
});

/* -------------------------------
   Product Model
-------------------------------- */

const Product = mongoose.model("Product", productSchema);

export default Product;