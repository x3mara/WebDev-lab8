const express = require("express")
const app = express()
app.use(express.json());

class Book {
    constructor(id, title, author, available = true){
        this.id = id;
        this.title = title;
        this.author = author;
        this.available = available;
    }
}

const books = [
    new Book(1,"Legendary Book","SigmaMan"),
    new Book(2,"Bad Book","BetaMan"),
    new Book(3,"Mid Book","BetaMan"),
    new Book(4,"Goated Book","SigmaMan"),
];

app.get('/books', (req,res) => {
    res.end(JSON.stringify(books));
})

app.get('/books/:id', (req,res) => {
    const id = req.params.id;
    const book = books.find(book => book.id == id);
    if (book == null){
        return res.status(400).end();
    }
    res.end(JSON.stringify(book));
})

app.post('/books',(req,res) => {
    if(!req.body){
        return res.status(400).end();
    }
    if(!req.body?.author || !req.body?.title){
        return res.status(400).end();
    }
    const newId = books[books.length-1].id + 1;
    const newBook = new Book(newId, req.body.author, req.body.author);
    books.push(newBook);
    return res.status(201).end(JSON.stringify(newBook));
})

app.delete('/books/:id',(req,res)=>{
    const id = req.params.id;
    const index = books.findIndex(book => book.id == id);
    if (index == -1){
        return res.status(404).end();
    }
    books.splice(index, 1);
    res.end("Deleted Book With ID = " + id + " Successfully!");
})

app.listen(5000, () => {
    console.log("Server is listening on http://localhost:5000/.");
})