import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Users, AuthSchema } from './auth.schema';
import { LoginController } from 'src/auth/login.controller';
import { RegistrationController } from 'src/auth/registeration.controller';
import { loginService,RegistrationService } from 'src/auth/user.services';

@Module({
  imports: [
    ConfigModule.forRoot(),
    MongooseModule.forFeature([
      {
        name: Users.name,
        schema: AuthSchema,
      },
    ]),
  ],
  controllers: [
    RegistrationController,
    LoginController,
  ],
  providers: [
    loginService,
    RegistrationService,
  ],
  exports: [
    MongooseModule,
  ],
})
export class AuthModule {}