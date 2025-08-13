import type { User } from "@monorepo/libs-common";
import { Injectable } from "@nestjs/common";

@Injectable()
export class UsersService {
  private readonly users: Array<User> = [];

  findAll(): Array<User> {
    // const user: User = {
    //   username: "Jaeyoung",
    //   fullname: "Jaeyoung Yu",
    //   email: "jaeyoung@wisoft.io",
    //   createdAt: new Date(),
    // };
    //
    // this.users.push(user);

    return this.users;
  }

  public create(user: User): User {
    const createdUser: User = {
      ...user,
      createdAt: new Date(),
    };

    this.users.push(createdUser);
    return createdUser;
  }
}
