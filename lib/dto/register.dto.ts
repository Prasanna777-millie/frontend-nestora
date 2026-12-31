import {
  IsEmail,
  IsNotEmpty,
  MinLength,
  Validate,
  ValidatorConstraint,
  type ValidatorConstraintInterface,
  type ValidationArguments,
} from "class-validator";

@ValidatorConstraint({
  name: "matchesPassword",
  async: false,
})
class MatchesPassword
  implements ValidatorConstraintInterface
{
  validate(
    value: unknown,
    args: ValidationArguments
  ): boolean {
    const form = args.object as RegisterDto;

    return (
      typeof value === "string" &&
      value === form.password
    );
  }
}

export class RegisterDto {
  @IsNotEmpty({
    message: "Please enter your full name.",
  })
  @MinLength(2, {
    message: "Name must contain at least 2 characters.",
  })
  fullName!: string;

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
  @MinLength(8, {
    message: "Password must contain at least 8 characters.",
  })
  password!: string;

  @IsNotEmpty({
    message: "Please confirm your password.",
  })
  @Validate(MatchesPassword, {
    message: "Passwords do not match.",
  })
  confirmPassword!: string;
}