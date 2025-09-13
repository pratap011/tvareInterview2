import express from 'express';
const app:any=express();


app.listen(4000,(err:any,res:any)=>{
    if(err){
        console.log(err);
    }
    else{
        console.log("Server started!");
    }
})