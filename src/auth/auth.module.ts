
import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import {AuthController} from './auth.controller.js';
import {CredentialsService} from './credentials.service.js';
import { SessionAuth } from './session-auth.provider.js';

@Module({
  imports: [UsersModule],
  providers: [CredentialsService,SessionAuth],
  controllers: [AuthController],
})
export class AuthModule {}
