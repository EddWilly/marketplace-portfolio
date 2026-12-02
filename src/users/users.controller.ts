import { Body, Controller, Get, HttpCode, HttpStatus, Post, SerializeOptions } from '@nestjs/common';
import { CreateUserDto } from './dtos/requests/CreateUserDto';
import { UsersService } from './users.service';
import { CreateUserInterface } from './interfaces/create-user.interface';
import { UserResponseDto } from './dtos/responses/CreateUserResponseDto';
//Don't like bringing entities to controllers but will do this for the sake of Nest's class serializer interceptor
import { User } from './user.entity'; 
import { ApiCreatedResponse } from '@nestjs/swagger';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  get(){
    return "Hello World! hsuahiaus"
  }
  
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @SerializeOptions({ type: UserResponseDto })
  @ApiCreatedResponse({ type: UserResponseDto })
  create(@Body() createUserDto: CreateUserDto): Promise<User> {
    // Transform the data to Interface before sending it to the service
    const userData: CreateUserInterface = {
      email: createUserDto.email,
      password: createUserDto.password,
      fullName: createUserDto.fullName,
    };

    // Sending the data to the service and returning the result
    return this.usersService.create(userData);
  }
}