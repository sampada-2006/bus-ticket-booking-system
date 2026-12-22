const express=require('express');

const app=express();

app.use(express.json());  //built-in Express middleware that parses incoming JSON request bodies with an appropriate JSON content type.


//A health check endpoint is a lightweight API that helps determine whether a backend application is running and responding to requests
app.get("/api/health",(req,res)=>{ //cheking for express connectivity
  res.status(200).json({
    status: "success",
    message : "Bus tickiet booking api is running"
  });
});

module.exports=app;
