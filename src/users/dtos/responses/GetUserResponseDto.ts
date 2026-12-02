import { ApiProperty } from '@nestjs/swagger';

export class GetUserResponseDto {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: `User's unique ID (UUID)`,
  })
  id: string;

  @ApiProperty({
    example: 'user@example.com',
    description: `User's email address`,
  })
  email: string;

  @ApiProperty({
    example: 'John Doe',
    description: `User's full name`,
  })
  fullName: string;

  @ApiProperty({
    example: true,
    description: 'Account activation status',
  })
  isActive: boolean;

  @ApiProperty({
    example: '2026-11-04T01:51:00.000Z',
    description: 'Creation date of the register',
  })
  createdAt: Date;
}