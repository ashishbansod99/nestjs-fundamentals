import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsIn,
} from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsEmail()
  email!: string;

  @IsIn(['admin', 'user'])
  role!: string;
}