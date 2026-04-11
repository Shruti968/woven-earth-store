const express = require("express")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

const products = require("./products")
const reviews = require("./reviews")

app.get("/", (req,res)=>{
  res.send("Woven Earth API Running")
})

app.get("/api/products",(req,res)=>{
  res.json(products)
})

app.get("/api/reviews",(req,res)=>{
  res.json(reviews)
})

app.post("/newsletter",(req,res)=>{
  const email = req.body.email
  console.log("New subscriber:", email)
  res.json({message:"Subscribed successfully"})
})

app.listen(5000,()=>{
  console.log("Server running on port 5000")
})