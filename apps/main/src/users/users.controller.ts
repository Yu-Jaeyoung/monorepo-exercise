import { User, UserSchema } from "@monorepo/libs-common";
import { Body, Controller, Get, Post } from "@nestjs/common";
import { z } from "zod";
import { UsersService } from "./users.service";

const CreateUserSchema = UserSchema.omit({
  createdAt: true,
});

type CreateUserDto = z.infer<typeof CreateUserSchema>;

@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(
    @Body()
    createUserDto: CreateUserDto,
  ): User {
    const validatedData = CreateUserSchema.parse(createUserDto);
    return this.usersService.create(validatedData);
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }
}
