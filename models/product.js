const mongoose = require('mongoose')

//create product schema
const ProductSchema = new mongoose.Schema({
    name: String,
    category: String,
    price: Number,
    inStock: Boolean,
    tags: [String]
})

module.exports = mongoose.model('Product', ProductSchema)