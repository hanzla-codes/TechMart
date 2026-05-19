const mongoose = require('mongoose')
const productModel = require('./models/productModel') // adjust path if needed
require('dotenv').config()

const products = require('./data/Products.json') // the file I gave you

async function seed() {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log("Connected to DB")

    await productModel.deleteMany({}) // clears old data (remove this line to keep existing)
    await productModel.insertMany(products)

    console.log(`✅ Seeded ${products.length} products successfully`)
    await mongoose.disconnect()
}

seed().catch(console.error)