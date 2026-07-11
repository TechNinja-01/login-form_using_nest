import { Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { createuserdto } from "./registeruser.dto";
import { InjectModel } from "@nestjs/mongoose";
import { AuthDocument, Users } from "./auth.schema";
import { Model } from "mongoose";
import { loginuserdto } from "./loginuser.dto";



@Injectable()
export class RegistrationService {
    constructor(
        @InjectModel(Users.name)
        private readonly authModel: Model<AuthDocument>,
    ) {}

    async createAuth(dto: createuserdto) {
        return this.authModel.create(dto);
    }
}

@Injectable()
export class loginService {
  constructor(
    @InjectModel(Users.name)
    private authModel: Model<AuthDocument>,
  ) {}

    async loginAuth (logindto: loginuserdto) {
        const {UserID ,Password} = logindto;

        const user = await this.authModel.findOne({ UserID });

        if(!user){
            throw new UnauthorizedException(" Invalid User !")
        }

         if (user.Password !== Password) {
            throw new UnauthorizedException('Invalid Password !');
        }
        return {message: 'Login Successful',UserID: user.UserID,first_name: user.first_name,
                last_name: user.last_name,};
    }




   
    // async getUsers() {
    //     return this.authModel.find();
    // }

    // async getUserById(UserID: number) {
    //     const userid = this.authModel.findById(UserID === UserID);
    //     // return this.authModel.findById(UserID);
    //     if(!userid) throw new NotFoundException("User not found !");
    //     return userid;
    // }



}





// @Injectable()
// export class userService{
//     private users : user[] =[]
    
//     getallusers(): user[]{
//         return this.users
//     }

//     adduser(createuserdto: createuserdto) : user{
//         const newuser: user = {
//              Id : Date.now(),
//             ...createuserdto
//         };
//         this.users.push(newuser)
//         return newuser
//     }
// }