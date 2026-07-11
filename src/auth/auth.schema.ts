import { Prop , Schema ,SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type AuthDocument = Users & Document;

@Schema({timestamps : true})
 export class Users {
    
    @Prop({required : true})
    first_name!: string;

    @Prop({required : true})
    last_name!: string;

    @Prop({required : true})
    Age!: number;

    @Prop({})
    Gender?: string;

    @Prop({required: true})
    Image!:string;

    @Prop({required: true , unique: true})
    UserID!:number

    @Prop({required : true})
    Password!: string;


}

export const AuthSchema = SchemaFactory.createForClass(Users);


