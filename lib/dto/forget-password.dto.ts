import { IsEmail, IsNotEmpty } from "class-validator";

export class ForgotPasswordDto {
  @IsNotEmpty({
    message: "Please enter your email address.",
  })
  @IsEmail(
    {},
    {
      message: "Please enter a valid email address.",
    }
  )
  email!: string;
}