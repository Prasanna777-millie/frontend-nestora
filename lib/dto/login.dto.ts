import { IsEmail, IsNotEmpty } from "class-validator";

export class LoginDto {
  @IsNotEmpty({
    message: "Please enter your email.",
  })
  @IsEmail(
    {},
    {
      message: "Please enter a valid email address.",
    }
  )
  email!: string;

  @IsNotEmpty({
    message: "Please enter your password.",
  })
  password!: string;
}