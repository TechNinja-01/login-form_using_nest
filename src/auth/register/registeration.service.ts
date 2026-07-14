import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { AuthDocument, Users } from "../auth.schema";
import { Model } from "mongoose";
import { createuserdto } from "./registeruser.dto";

@Injectable()
export class RegistrationService {
  constructor(
    @InjectModel(Users.name)
    private readonly authModel: Model<AuthDocument>,
  ) {}

  async createAuth(dto: createuserdto) {
    
  }
}






























// return this.authModel.create(dto, Image: file.filename,);