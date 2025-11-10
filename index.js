require("dotenv").config()
const express=require("express")
const app=express()
const cors=require("cors")
const todoRoutes= require("./view/todo.route")

app.use(cors({
    origin:"http://localhost:5173",
    methods:["GET","POST","DELETE","PATCH","PUT"]
}))
app.use(express.json())
app.use(todoRoutes)

const uri="mongodb+srv://Deepanshu:deep1234@usermanagement.g1ygo2z.mongodb.net/?appName=userManagement"
const mongoose=require("mongoose")
mongoose.connect(uri)
.then(()=>{
    app.listen(process.env.PORT, ()=>{
    console.log(`server is running http://localhost:${process.env.PORT}`);
})
    console.log("db connect");
})
.catch((error)=>{
console.log(error.message);
})



app.get("/",(req,res)=>{
    res.send("welcome too todo app")
})

