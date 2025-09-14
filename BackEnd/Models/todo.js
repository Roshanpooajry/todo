const mongoose = require('mongoose')
const todoSchema = new mongoose.Schema({
    title:{
        type:String,
        require:true,
        trim:true
    },
    complete:{
        type:Boolean,
        default:false
    },
    createAt:{
        type:Date,
        default:Date.now
    }
})
module.exports=mongoose.model('ToDo',todoSchema)