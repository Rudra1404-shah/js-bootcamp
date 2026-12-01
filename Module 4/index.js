const express = require('express');
const app = express()

app.get('/', function (req,res){
    res.end("Homepage!!!")
});


app.get('/contact-us', function (req,res){
    res.end("You Can Contact Me at shahrudra1404@gmail.com")
});

app.post('/tweets',(req,res)=>{
    res.status(201).end("Tweet was Created Succesfully!!!")
});


app.listen(8000,()=>console.log("Your server was Started!!!!"));
