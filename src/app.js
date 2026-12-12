const express = require('express'); 
const noteModel = require("./models/note.model")
const app = express(); 

app.use(express.json());

app.post("/notes",async (req,res)=>{
    const{ titel, info } = req.body
    
    const note = await noteModel.create({
        titel,info
    })
    res.status(201).json({
        message:"note is created",
        note
    })
})

module.exports = app;
