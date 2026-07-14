import { Controller, UseGuards , Get } from "@nestjs/common";
import { AuthGuard } from "./auth.guard";
import { Roles } from "./role.decorator";
import { Role } from "./role.enum";


@Controller('roles')
export class rolescontroller{d
    @Get('user-admin')
    @UseGuards(AuthGuard)
    @Roles(Role.Admin)
    getAdminData(){
        return{message: 'Only Admin Can Access'}
    }
    @Get('user-data')
    getuserData(){
        return{message: 'Anyone can Access'}
    }
} 