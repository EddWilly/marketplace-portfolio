import { IsNotEmpty, IsOptional, IsString, Matches } from "class-validator";


export class CreateStoreDto {
    @IsString({message: 'The store name must be a string'})
    @IsNotEmpty({ message: 'Email field cannot be empty' })
    name: string;
}