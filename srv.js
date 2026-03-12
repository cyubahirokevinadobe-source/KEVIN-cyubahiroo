const express = require("express");
const mysql = require("mysql");




const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"KigaliInnovationDB"
});

db.connect(err=>{
    if(err){
        console.log("Database connection failed");
    }else{
        console.log("Database connected");
    }
});



app.post("/clients",(req,res)=>{
    const {names,sex,address,phone,email}=req.body;

    const sql="INSERT INTO clients(names,sex,address,phone,email) VALUES(?,?,?,?,?)";

    db.query(sql,[names,sex,address,phone,email],(err,result)=>{
        if(err){
            res.send({message:"Error inserting client"});
        }else{
            res.send({message:"Client inserted successfully"});
        }
    });
});



app.get("/clients",(req,res)=>{

    db.query("SELECT * FROM clients",(err,result)=>{
        if(err){
            res.send({message:"Error retrieving clients"});
        }else{
            res.send(result);
        }
    });

});


app.put("/clients/:id",(req,res)=>{

    const id=req.params.id;
    const {names,sex,address,phone,email}=req.body;

    const sql="UPDATE clients SET names=?,sex=?,address=?,phone=?,email=? WHERE id=?";

    db.query(sql,[names,sex,address,phone,email,id],(err,result)=>{
        if(err){
            res.send({message:"Error updating client"});
        }else{
            res.send({message:"Client updated"});
        }
    });

});



app.delete("/clients/:id",(req,res)=>{

    const id=req.params.id;

    db.query("DELETE FROM clients WHERE id=?",[id],(err,result)=>{
        if(err){
            res.send({message:"Error deleting client"});
        }else{
            res.send({message:"Client deleted"});
        }
    });

});


// SERVER
app.listen(3000,()=>{
    console.log("Server running on port 3000");
});