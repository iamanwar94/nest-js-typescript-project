import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcrypt';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/registerUser.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async registerUser(registerUserDto: RegisterDto) {
    const hashedPassword = await bcrypt.hash(registerUserDto.password, 12);
    const userCreated = await this.userService.createUser({
      ...registerUserDto,
      password: hashedPassword,
    });

    const payload = { sub: userCreated.email };
    const token = await this.jwtService.signAsync(payload);
    console.log('loading => token', token);
    return { ...userCreated, token };
  }
}
