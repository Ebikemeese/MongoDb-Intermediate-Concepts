const Product = require('../models/product')

const sampleProducts = [
    {
        name: "Laptop",
        category: "Electronics",
        price: 999,
        inStock: true,
        tages: ["computer", "tech"]
    },
    {
        name: "Chair",
        category: "Furniture",
        price: 898,
        inStock: false,
        tages: ["furniture", "house"]
    },
    {
        name: "Router",
        category: "Electronics",
        price: 676,
        inStock: true,
        tages: ["router", "tech"]
    },
    {
        name: "Wardrobe",
        category: "Furniture",
        price: 999,
        inStock: true,
        tages: ["furniture", "wood-work"]
    },
    {
        name: "Flask",
        category: "Kitchen Utensils",
        price: 23,
        inStock: false,
        tages: ["kitchen", "flask"]
    },
]

const insertSampleProducts = async (req, res) => {
    try {
        const result = await Product.insertMany(sampleProducts)
        res.status(201).json({
            success: true,
            data: `Inserted ${result.length} sample products`
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: 'An error occured, please try again'
        })
    }
}

//products filter
const getProductStats = async (req, res) => {
    try {
        const result = await Product.aggregate([
            //filter 1
            {
                $match: {
                    inStock: true,
                    price: {
                        $gte: 100
                    }
                }
            },
            //filter 2
            {
                $group: {
                    _id: "$category",
                    avgPrice: {
                        $avg: "$price"
                    },
                    count: {
                        $sum: 1
                    }
                }
            }
        ])

        res.status(200).json({
            success: true,
            data: result
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: 'An error occured, please try again',
            length: result.length
        })
    }
}

//get product analysis
const getProductAnalysis = async (req, res) => {
    try {
        const result = await Product.aggregate([
            {
                //filter by category
                $match: {
                    category: 'Electronics'
                }
            },
            {
                //get total revenue, average price, max price and min price from that category
                $group: {
                    _id: null,
                    totalRevenue: {
                        $sum: '$price'
                    },
                    averagePrice: {
                        $avg: '$price'
                    },
                    maxProductPrice: {
                        $max: '$price'
                    },
                    minProductPrice: {
                        $min: '$price'
                    }
                }
            },
            {
                $project: {
                    _id: 0,
                    totalRevenue: 1,
                    averagePrice: 1,
                    maxProductPrice: 1,
                    minProductPrice: 1,
                    priceRange: {
                        $subtract: ["$maxProductPrice", "$minProductPrice"]
                    }
                }
            }
        ])

        res.status(200).json({
            success: true,
            data: result
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: 'An error occured, please try again',
        })
    }
}

module.exports = {
    insertSampleProducts,
    getProductStats,
    getProductAnalysis
}