import { Controller, Post, Body, HttpCode, HttpStatus, Get, UseGuards, Request, SerializeOptions } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { LoginResponseDto } from './dto/login-response.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { User } from '../users/user.entity';
import { UserResponseDto } from '../users/dtos/responses/CreateUserResponseDto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @SerializeOptions({ type: LoginResponseDto })
  @ApiOperation({ summary: 'Authenticate user and issue JWT' })
  @ApiResponse({ status: 200, type: LoginResponseDto, description: 'Login successful' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  async login(@Body() loginDto: LoginDto): Promise<LoginResponseDto> {
    return await this.authService.login(loginDto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth') // Ativa a autenticação por token na UI do Swagger
  @SerializeOptions({ type: UserResponseDto })
  @ApiOperation({ summary: 'Get current authenticated user details' })
  @ApiResponse({ status: 200, type: UserResponseDto, description: 'Profile retrieved successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized / Invalid Bearer Token' })
  async getProfile(@Request() req: Request & { user: User }): Promise<User> {
    return req.user;
  }
}