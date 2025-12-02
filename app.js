import { json } from "body-parser"
import db from "./data/db.js"
import express from "express"


const PORT = 3010
const app = express(json)

app.listen(PORT, (res)=>{
    res.message(`Server runs on ${PORT}`)
})

app.get("/books", (req, res)=>{
    const books = db.getBooks()
    if(!books){
        res.json(400, "No book found!")
    }
    else{
        res.json(books)
    }
})

app.get("/books/:id", (req, res) =>{
    const book = db.getBooksById()
    if(!book){
        res.json(400, "No book found!")
    }
    else{
        res.json(book)
    }
})

app.put("/books/:id", (req, res) =>{
    const book = db.getBooksById()
    if(!book){
        res.json(400, "No book found!")
    }
    
})


