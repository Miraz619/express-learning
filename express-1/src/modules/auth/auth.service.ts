import { pool } from "../../db/index.db";
import bcrypt from "bcrypt";

import jwt, { type JwtPayload } from "jsonwebtoken";
import { config } from "../../config";
const loginUserIntoDB= async(payload :{email: string, password: string})=>{

const{email,password}=payload;

const userData=await pool.query(`
        
    SELECT * FROM users WHERE email=$1
    
     `,[email])

      if(userData.rows.length===0){
       
        throw new Error("invalid credentials");

      }

     const user=userData.rows[0];

     const matchPassword= await bcrypt.compare(password,userData.rows[0].password)
    //  console.log(matchPassword);
     if(!matchPassword){
         throw new Error("invalid credentials");
     }

     const jwtpayload={
        id:user.id,
        name:user.name,
        email:user.email,
        role:user.role,
        is_active:user.is_active
     }
     const accessToken=jwt.sign(
        jwtpayload,
        config.secret as string,
        {
        expiresIn: "7d"}
     )

     const refreshToken=jwt.sign(
        jwtpayload,
        config.refresh_secret as string,
        {
        expiresIn: "7d"}
     )

    //  console.log(user);
// console.log(accessToken);
    return {accessToken,refreshToken} ;

}


const generateFreshToken=async(token:string)=>{

   
     
        if(!token){
        
            throw new Error("unauthorized")
        
        }
    
        const decoded=jwt.verify(token as string,config.refresh_secret) as JwtPayload;
        // console.log(decoded);
    
        const userData=await pool.query(`
          
          SELECT * FROM users WHERE email =$1
          `,[decoded.email])
    
          // console.log(userData);
       if(userData.rows.length===0){
    
        throw new Error("user not found")
       }
    
    
       const user=userData.rows[0];
    
       if(!user.is_active){
         throw new Error("forbidden")
       }

     const jwtpayload={
        id:user.id,
        name:user.name,
        email:user.email,
        role:user.role,
        is_active:user.is_active
     }
     const accessToken=jwt.sign(
        jwtpayload,
        config.secret as string,
        {
        expiresIn: "7d"}
     )

     return accessToken;

}

export const authService={
    loginUserIntoDB,
    generateFreshToken,
}