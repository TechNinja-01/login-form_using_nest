import { Body, Controller, Post , UsePipes ,  UploadedFile, UseInterceptors, } from '@nestjs/common';
import { RegistrationService } from './registeration.service';
import { YupValidationPipe } from '../auth.pipe';
import { createUserSchema,createuserdto } from './registeruser.dto';
import { FileInterceptor } from '@nestjs/platform-express';


@Controller('user')
export class RegistrationController {
    constructor(private readonly userService : RegistrationService){}

    @Post()
    @UseInterceptors(FileInterceptor('Image'))
    @UsePipes(new YupValidationPipe(createUserSchema))
    async postuser(@Body() createuserdto : createuserdto ){
      if(!File){
        throw new Error("File Not Upload")
      }
        // const user = await  this.userService.createAuth(createuserdto , file)
        return {
      success: true,
      // data: user,
    };
    }
  
}
