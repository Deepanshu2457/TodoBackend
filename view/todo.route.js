const express=require("express")

const router=express.Router()
const {todo}=require("../model/todo.schema")

router.get("/todos", async (req,res)=>{
   try {
const data= await todo.find()
res.status(200).json({data})

    
   } catch (error) {
    res.status(400).json({error:error.message})
    
   }
})

router.get("/todo/:id", async (req,res)=>{

    try {
            const id=req.params.id
    const todoid= await todo.findByOne({_id:id})
    res.status(200).json(todoid)
        
    } catch (error) {
        res.status(400).json({error:error.message})
        
    }

})

router.post("/todos", async (req,res)=>{
      try {
        const {title , desc}=req.body
        const val= await todo.insertOne({title , desc ,isCompleted:false})
        res.status(201).json({message:"done", data:val })
        
      } catch (error) {
        res.status(400).json({error:error.message})
      }
})

router.patch("/todos/:id", async (req,res)=>{
    try {
        const {title,desc,isCompleted}=req.body
        const {id}=req.params
       const data = await todo.findByIdAndUpdate(id,{title,desc,isCompleted} , {new:true})
        res.status(200).json({message:"done",data})
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

router.delete("/todos/:id", async (req,res)=>{
    try {
        const {id}=req.params
        const data= await todo.deleteOne({_id:id})
        res.status(200).json({message:"delete succesfully " , data:true })
        
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

module.exports=router


// router.get("/todos", getAllTodos)
// router.get("/todos/:id", getTodoById)
// router.post("/todos", addTodo)
// router.patch("/todos/:id", editTodo)
// router.delete("/todos/:id", deleteTodo)