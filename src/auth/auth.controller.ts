import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/registerUser.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly appService: AuthService) {}

  @Post('register')
  async register(@Body() registerUserDto: RegisterDto) {
    const createdUser = await this.appService.registerUser(registerUserDto);
    return createdUser;
  }
}
