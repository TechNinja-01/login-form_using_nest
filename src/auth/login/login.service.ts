import { Injectable, UnauthorizedException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { AuthDocument, Users } from "../auth.schema";
import { loginuserdto } from "./loginuser.dto";

@Injectable()
export class loginService {
  constructor(
    @InjectModel(Users.name)
    private authModel: Model<AuthDocument>,
  ) {}

  async loginAuth(logindto: loginuserdto) {
    const { UserID, Password } = logindto;

    const user = await this.authModel.findOne({ UserID });

    if (!user) {
      throw new UnauthorizedException(' Invalid User !');
    }

    if (user.Password !== Password) {
      throw new UnauthorizedException('Invalid Password !');
    }
  }
}