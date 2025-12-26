import mongoose, { Schema } from "mongoose";

interface IUser{
    pid:string,
    name:string,
    age:string,
    result:string
}

const resultSchema = new Schema<IUser>({
    pid :{
        type: String,
        required : true
    },
    name :{
        type: String,
        required : true
    },
    age : {
        type:String,
        required : true
    },
    result : {
        type:String,
        required : true
    }
})

export const Result = mongoose.model('Result',resultSchema);
