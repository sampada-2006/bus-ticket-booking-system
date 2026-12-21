const express=require('express');

const app=express();

app.use(express.json());  //built-in Express middleware that parses incoming JSON request bodies with an appropriate JSON content type.

module.exports=app;
