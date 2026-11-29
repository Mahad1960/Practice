const express = require("express")
const app = express()
const port = 3000

app.get("/", (req, res)=>{
    res.send("Hello World")
})

app.get("/Login", (req, res)=>{
    res.send(`<h1>Please Login</h1>`)
})

app.get("/Github", (req, res)=>{
    res.send(`<h1>Commits Applied</h1>`)
})

app.listen(port, ()=>{
    console.log(`App listening on port ${port}`)
})
