import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

@Expose()
export class LoginResponseDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'Signed JSON Web Token for Bearer authentication',
  })
  accessToken: string;

  @ApiProperty({ example: 'Bearer', description: 'Token authorization type' })
  tokenType: string = 'Bearer';
}