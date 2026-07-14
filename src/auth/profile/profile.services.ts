import {Injectable} from '@nestjs/common';
// import { createuserdto } from './registeruser.dto';
import { InjectModel } from '@nestjs/mongoose';
import { AuthDocument, Users } from '../auth.schema';
import { Model } from 'mongoose';
import { loginuserdto } from '../login/loginuser.dto';
// import { Multer } from 'multer';





@Injectable()
export class ProfileService {
  constructor(
    @InjectModel(Users.name)
    private authModel: Model<Users>,
  ) {}
  async getUserById(UserID: any) {
    console.log(await this.authModel.findOne({ UserID }));

    
    return await this.authModel.findOne({ UserID });


  }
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

// async getUsers() {
//     return this.authModel.find();
// }

// async getUserById(UserID: number) {
//     const userid = this.authModel.findById(UserID === UserID);
//     // return this.authModel.findById(UserID);
//     if(!userid) throw new NotFoundException("User not found !");
//     return userid;
// }
