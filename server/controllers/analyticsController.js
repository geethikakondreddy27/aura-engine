import Product from "../models/Product.js";

export const getAnalytics = async (req, res) => {
    try {

        /* ----------------------------------
           Reserved for Future Filters
        ----------------------------------- */

        const matchStage = {};

        const analytics = await Product.aggregate([

            {
                $match: matchStage
            },

            {
                $group: {
                    _id: "$category",

                    totalProducts: {
                        $sum: 1
                    },

                    totalStock: {
                        $sum: "$stockQuantity"
                    },

                    averagePrice: {
                        $avg: "$price"
                    },

                    totalInventoryValue: {
                        $sum: {
                            $multiply: [
                                "$price",
                                "$stockQuantity"
                            ]
                        }
                    }
                }
            },

            {
                $project: {
                    _id: 0,

                    category: "$_id",

                    totalProducts: 1,

                    totalStock: 1,

                    averagePrice: {
                        $round: [
                            "$averagePrice",
                            2
                        ]
                    },

                    totalInventoryValue: {
                        $round: [
                            "$totalInventoryValue",
                            2
                        ]
                    }
                }
            },

            {
                $sort: {
                    totalInventoryValue: -1,
                    category: 1
                }
            }

        ]);

        return res.status(200).json({
            success: true,
            message: "Inventory analytics generated successfully.",
            analytics
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Failed to generate analytics.",
            error: error.message
        });

    }
};