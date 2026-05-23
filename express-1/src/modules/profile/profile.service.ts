import { pool } from "../../db/index.db";


const createProfileIntoDB=async(payload:any)=>{
 
  const{user_id, bio, address, phone, gender}=payload;
  console.log(bio);
  const user=await pool.query(`
      SELECT * FROM users WHERE id=$1
    `,[user_id])

    // console.log(user);

    if(user.rows.length===0){
      throw new Error("user not exist");
    }

   const result=await pool.query(`
  
   INSERT INTO profile(user_id, bio, adress, phone, gender) VALUES($1,$2,$3,$4,$5)
   RETURNING *
  `,[user_id, bio, address, phone, gender]);

 console.log(result);
 return result;
}



export const  ProfileDB={
  createProfileIntoDB,
}