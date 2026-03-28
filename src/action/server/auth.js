"use server";

import { collections, dbConnect } from "@/lib/dbConnect";
import bcrypt from "bcryptjs";

export const PostUser = async (payload)=>{
    const {email,password , name } = payload;
    // check payload
    if(!email || !password) return null;
    // check user
    const isExit = await dbConnect(collections.USERS).findOne({email});
    if(isExit) return null;
    // create user
    const newUser = {
        provider: "credentials",
        email,
        password : bcrypt.hash(password,10),
        name,
        role: "user",
    }    
    // insert user in db
    const result = await dbConnect(collections.USERS).insertOne(newUser);
    return result;

}