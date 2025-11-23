import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from "class-validator";

export class CreateUserDto {
  @IsNotEmpty({ message: "This field is required" })
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty({ message: "This field is required" })
  @MinLength(6, { message: "Password must be at least 6 characters long" })
  @MaxLength(20, { message: "Password must be at most 20 characters long" })
  password: string;

  @IsString()
  @IsOptional()
  name?: string;
}
