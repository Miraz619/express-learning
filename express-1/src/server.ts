// const express = require('express')
import express, {
  type Application,
  type Request,
  type Response,
} from "express";

import { Pool } from "pg";

const app: Application = express();
const port = 5000;
const pool = new Pool({
  connectionString:
    "postgresql://neondb_owner:npg_5XsZRPEkJA2v@ep-flat-grass-aqd2x0ot-pooler.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
});

const initDB = async () => {
  try {
    await pool.query(`
                
                CREATE TABLE IF NOT EXISTS users(
                
                  id SERIAL PRIMARY KEY,
                  name VARCHAR(20),
                  email VARCHAR(100) UNIQUE NOT NULL,
                  password VARCHAR(200) NOT NULL,
                  is_active BOOLEAN DEFAULT true,
                  age INT,
                  created_at TIMESTAMP DEFAULT NOW(),
                  updated_at  TIMESTAMP DEFAULT NOW()  
                   )
                
        
                `);

                console.log("db creted succesfully");

  } catch(error) {

    
     console.log("db error:", error);
  }
};

initDB();
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  //   res.send('Hello World!')
  res.status(200).json({
    message: "all ok",
    author: "ok",
  });
});

app.post("/api/user", async (req: Request, res: Response) => {
  //   const data=req.body
  const { name, email, password,age } = req.body;
  
   try {
    const result=await pool.query(`
        INSERT INTO users(name,email,password, age)  VALUES($1,$2,$3,$4)
        RETURNING *
    `,
    [name,email,password,age]
    
);

  

//   console.log(result.rows[0]);
   res.status(200).json({
    msg: "success",
    data: result.rows[0]
   })
 
   } catch (error:any) {
     
     res.status(400).json({
    msg: error.message,
    data: error
  });
   }
});


app.get('/api/user', async(req: Request,res: Response)=>{
         

    try {

        const result=await pool.query(`
             
            SELECT * FROM users

            `)

            res.status(200).json({
                success: true,
                message: "users retrived successfully",
                data: result.rows
            })
        
    } catch (error:any) {
         res.status(500).json({
                success: false,
                message: error.message,
                error: error
            })
    }
})

app.get('/api/user/:id', async(req:Request,res: Response)=>{
    
    const {id}=req.params;
    try {
         
        const result=await pool.query(`
           SELECT * FROM users WHERE id=$1  
            `,
            [id]
        )
        // console.log(result);
        if(result.rows.length===0){
   return  res.status(500).json({
    msg: "false",
    data: {}
   })
  }
        res.status(200).json({
                success: true,
                message: "users retrived successfully",
                data: result.rows[0]
            })

    } catch (error:any) {
       return res.status(404).json({
                success: false,
                message: error.message,
                error: error
            })
    }
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
