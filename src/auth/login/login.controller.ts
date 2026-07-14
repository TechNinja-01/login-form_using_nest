import { Body, Controller ,Get,Post, UsePipes } from '@nestjs/common';
import { loginService} from'./login.service';
import { loginuserdto, loginUserSchema } from './loginuser.dto';
import { YupValidationPipe } from '../auth.pipe';

@Controller('login')
export class LoginController {
    constructor(private loginService :loginService){}
@Post()
@UsePipes(new YupValidationPipe(loginUserSchema))
async login(@Body() logindto: loginuserdto) {
  const user = await this.loginService.loginAuth(logindto)
        return {
      success: true,
      data: user,
    };
}
// @Post()
// async login(@Body() body: any) {
//   console.log(body);
//   return body;
// }
}

