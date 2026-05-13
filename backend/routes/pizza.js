const express = require("express");
const Item = require("../models/Pizza");
const router = express.Router();

router.post("/addpizza", async (req, res) => {
  try {
      const { name, description, price, category, imageUrl } = req.body;

      if (!name || !description || !price || !category || !imageUrl) {
          return res.status(400).json({ success: false, message: "All fields are required!" });
      }

      // Create a new pizza document
      const newPizza = new Item({
          name,
          description,
          price,
          category,
          imageUrl,
      });

      // Save the pizza to the database
      await newPizza.save();

      res.status(200).json({ success: true, message: "Pizza added successfully!" });
  } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

//update data 
router.put("/updateItem/:id",async(req,res)=>{
    try{
        const{name,description,price,category,imageUrl}=req.body;
        const pizzaId=req.params.id;
        const updatePizza=await Item.findByIdAndUpdate(
            pizzaId,{name,description,price,category,imageUrl},{new: true}
        );
        if(!updatePizza){
            return res.status(400).json({message: "pizza not found"});
        }
        res.status(200).json({msg: "pizza updated successfully",updatePizza});
    }catch(err){
        console.error(err);

    }
})

//delete items
router.delete("/delete/:id",async(req,res)=>{
    try{
        const pizzaId=req.params.id;
        const deletePizza=await Item.findByIdAndDelete(
            pizzaId
        );
        if(!deletePizza){
            return res.status(400).json({message: "pizza not found"});
        }
        res.status(200).json({msg: "pizza deleted successfully",deletePizza});
    }catch(err){
        console.error(err);
    }
})

//show pizza
router.get("/",async(req,res)=>{
    try{
        const pizzas=await Item.find();
        if (!pizzas || pizzas.length === 0) {
            return res.status(404).json({ message: "No pizzas found" });
          }
          res.status(200).json(pizzas); // Send the list of pizzas as response
        } catch (err) {
          console.error(err);
          res.status(500).json({ message: "Internal Server Error" });
        }
})

module.exports = router;