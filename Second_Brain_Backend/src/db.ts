import mongoose, { model, Schema } from "mongoose";
import { MONGO_URL } from "./config.js";



mongoose.connect(MONGO_URL)


export interface IUser {
  username: string;
  password: string;
}

export interface IContent {
    title: string;
    link: string;
    type: string;
    tags: mongoose.Types.ObjectId[];
    userId: mongoose.Types.ObjectId;
}

export interface ILinks {
    hash: string;
    userId: mongoose.Types.ObjectId
}


const UserSchema = new Schema<IUser>({
  username: { type: String, unique: true, required: true },
  password: { type: String, required: true, select: false }
});


const LinkSchema = new Schema<ILinks>({
    hash: { type: String, required: true },
    userId: {type: mongoose.Types.ObjectId, ref: 'User',required: true, unique: true}  
})

const ContentSchema = new Schema<IContent>({
    title: { type: String, required: true },
    link: { type: String, required: true },
    type: { type: String, required: true },
    tags: [{ type: mongoose.Types.ObjectId, ref: "Tag" }],
    userId: {type: mongoose.Types.ObjectId, ref: 'User',required: true}
})
 
export const ContentModel = model<IContent>("Content", ContentSchema)
export const UserModel = model<IUser>("User", UserSchema)
export const LinkModel = model<ILinks>("Links", LinkSchema)