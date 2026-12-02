import { Injectable, Post, Body, ConflictException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import type { CreateUserInterface } from './interfaces/create-user.interface';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  getUser(): string {
    return 'Hello World';
  }

  @Post()
  async create(createUserInterface: CreateUserInterface): Promise<User> {
    
    const { email, password, fullName } = createUserInterface;
    
    // 1 - Verify that a user with this email isn't already registered
    const existingUser = await this.userRepository.findOne({ where: { email } });

    if (existingUser) {
      throw new ConflictException('This email is already in use.');
    }
    
    // 2 - Generate secure hash of the password with bcrypt
    const passwordHash = await bcrypt.hash(password, 12);

    try {
      // 3. Create user's entity instance
      const newUser = this.userRepository.create({
        email,
        passwordHash,
        fullName,
        // isAdmin: false, //it's already set to false by default in the entity
        isActive: true,
      });

      // 4. Persist user to postgreSQL database
      const savedUser = await this.userRepository.save(newUser);
      return savedUser
    } catch (error) {
      console.error('ERRO REAL NO TYPEORM:', error);
      throw new InternalServerErrorException('An error occured while persisting the user to the database hahaha');
    }
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { email } });
  }

  async findById(id: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { id } });
  }
}
