const mongoose=require("mongoose")

const todoSchema=mongoose.Schema({
    //tittle desc iscomplete

    title:{
        type:String,
        required:true,
        minLength:5,
        maxLength:25
    },
    desc:{
        type:String,
        required:true,
        minLength:10,
        maxLength:50
    },
    isCompleted:{
        type:Boolean,
        required:true,
        default:false
    }
})

const todo = mongoose.model("todo",todoSchema)

module.exports={todo}