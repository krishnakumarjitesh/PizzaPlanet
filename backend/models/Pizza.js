const mongoose = require('mongoose');
const {Schema} = mongoose;



const PizzaSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    category: { type: String, enum: ["Popular", "Veg", "NonVeg"], required: true },
    imageUrl: { type: String }, 
});

const Pizza = mongoose.model("Pizza", PizzaSchema);
module.exports=Pizza;