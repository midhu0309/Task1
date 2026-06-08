const express = require("express");
const cors = require("cors");

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Portfolio API Running");
});

app.get("/projects",(req,res)=>{

    const sql = "SELECT * FROM projects";

    db.query(sql,(err,result)=>{

        if(err){
            res.status(500).json(err);
        }else{
            res.json(result);
        }

    });

});

const PORT = 5000;

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});
