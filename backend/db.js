const mongoose  = require("mongoose");

const mongoURI = 'mongodb://localhost:27017/pizzaApp' ;


// Connecting to the mongodb server

const Connecttomongo = async()=>{

    mongoose.connect(mongoURI)
    {
        console.log("The database has been connected");
    }
}

module.exports = Connecttomongo;