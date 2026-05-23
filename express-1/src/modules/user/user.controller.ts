import type { Request, Response } from "express";
import { pool } from "../../db/index.db";
import {  UserService } from "./user.service";


 const createUser= async (req: Request, res: Response) => {
  //   const data=req.body


  try {
       
     const result:any= await UserService.createUserIntoDB(req.body)

    //   console.log(result.rows[0]);
    res.status(200).json({
      msg: "success",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(400).json({
      msg: error.message,
      data: error,
    });
  }
}

const getUser=async (req: Request, res: Response) => {

  console.log(req.user);
  try {
    
    const result:any=await UserService.getUsersFromDB();
    res.status(200).json({
      success: true,
      message: "users retrived successfully",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
}

const specificUser=async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result:any= await UserService.getSingleUser(id);
    // console.log(result);
    if (result.rows.length === 0) {
      return res.status(500).json({
        msg: "false",
        data: {},
      });
    }
    res.status(200).json({
      success: true,
      message: "users retrived successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
}

const updateUser= async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
   

    

    const result = await UserService.updateUserFromDB(req.body, id as string);

  if (result.rows.length === 0) {
      return res.status(500).json({
        msg: "false",
        data: {},
      });
    }

    res.status(201).json({
      success: true,
      message: "updated successfully",
      data: result.rows[0],
    });

    
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
}

const deleteUser=async(req:Request,res:Response)=>{
  const {id}=req.params;
  
   try {

    const result= await UserService.deleteUserFromDB(id as string);
  
      if (result.rows.length === 0) {
      return res.status(500).json({
        msg: "false",
        data: {},
      });
    }
      
    res.status(200).json({
      success: true,
      message: "deleted successfully",
      data: result.rows[0],
    });
   } catch (error:any) {
      return res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
   }
}
export const userController={
    createUser,
    getUser,
    specificUser,
    updateUser,
    deleteUser,
}