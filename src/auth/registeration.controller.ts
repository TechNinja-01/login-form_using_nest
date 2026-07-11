import { Body, Controller, Post , UsePipes } from '@nestjs/common';
import { RegistrationService } from './user.services';
import { YupValidationPipe } from './auth.pipe';
import { createUserSchema,createuserdto } from './registeruser.dto';

@Controller('user')
export class RegistrationController {
    constructor(private readonly userService : RegistrationService){}

    @Post()

    @UsePipes(new YupValidationPipe(createUserSchema))
    async postuser(@Body() createuserdto : createuserdto ){
        const user = await  this.userService.createAuth(createuserdto)
        return {
      success: true,
      data: user,
    };
    }
  
}
