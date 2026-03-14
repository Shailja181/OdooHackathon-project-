const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.static("public"))

/* ---------------- DATA STORAGE ---------------- */

let products = []
let receipts = []
let deliveries = []
let transfers = []
let adjustments = []

/* ---------------- PRODUCTS ---------------- */

app.get("/api/products",(req,res)=>{
res.json(products)
})

app.post("/api/products",(req,res)=>{

const product = {
name:req.body.name,
qty:Number(req.body.qty),
category:req.body.category
}

products.push(product)

res.json({message:"Product added"})
})

/* ---------------- RECEIPTS ---------------- */

app.get("/api/receipts",(req,res)=>{
res.json(receipts)
})

app.post("/api/receipts",(req,res)=>{

const receipt = req.body
receipts.push(receipt)

/* increase stock */

let product = products.find(p => p.name === receipt.product)

if(product){
product.qty += Number(receipt.qty)
}

res.json({message:"Receipt added and stock updated"})

})

/* ---------------- DELIVERIES ---------------- */

app.get("/api/deliveries",(req,res)=>{
res.json(deliveries)
})

app.post("/api/deliveries",(req,res)=>{

const delivery = req.body
deliveries.push(delivery)

/* decrease stock */

let product = products.find(p => p.name === delivery.product)

if(product){
product.qty -= Number(delivery.qty)
}

res.json({message:"Delivery created and stock updated"})

})

/* ---------------- TRANSFERS ---------------- */

app.get("/api/transfers",(req,res)=>{
res.json(transfers)
})

app.post("/api/transfers",(req,res)=>{

const transfer = req.body
transfers.push(transfer)

res.json({message:"Stock transferred successfully"})

})

/* ---------------- ADJUSTMENTS ---------------- */

app.get("/api/adjustments",(req,res)=>{
res.json(adjustments)
})

app.post("/api/adjustments",(req,res)=>{

const adjustment = req.body
adjustments.push(adjustment)

let product = products.find(p => p.name === adjustment.product)

if(product){
product.qty += Number(adjustment.qty)
}

res.json({message:"Inventory adjusted and stock updated"})

})

/* ---------------- SERVER ---------------- */

app.listen(5001, ()=>{
console.log("CoreInventory running on port 5000")
})