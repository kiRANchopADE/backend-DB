const mongoose = require("mongoose")

const noteSchema = new mongoose.Schema({  
    title: String,
    info: String,
})

const noteModel = mongoose.model("notes",noteSchema)  //to perform CRUD operation
                                                      //we use modelhya
module.exports = noteModel