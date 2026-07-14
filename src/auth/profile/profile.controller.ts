import {
  Body,
  Controller,
  Post,
  UsePipes,
  UploadedFile,
  UseInterceptors,
  Get,
  Req,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ProfileService } from './profile.services';
import { YupValidationPipe } from '../auth.pipe';
import { createUserSchema, createuserdto } from '../register/registeruser.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { Users } from '../auth.schema';
import { loginUserSchema } from '../login/loginuser.dto';
import { profileUserSchema } from './profile.schema';
import { AuthGuard } from '../auth.guard';

@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get(':id')
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('Image'))
  //@UsePipes(new YupValidationPipe(profileUserSchema))
  async profile(@Param('id') id: string) {
  
    try {
      const user = await this.profileService.getUserById(Number(id));
      return {
      sucess: true,
      data: user,
    };
      
    } catch (error:any) {
       const userid_error = error.inner.map((error: any) => ({
        field: userid_error.path,
        message: userid_error.message,
      }));
    }
    

    
  }
}

// @Body() createuserdto : createuserdto , @UploadedFile() file: Express.Multer.File,
//   if(!File){
//     throw new Error("File Not Upload")
//   }
//     const user = await  this.userService.createAuth(createuserdto , file)
//     return {
//   success: true,
//   data: user,
// };
// }
