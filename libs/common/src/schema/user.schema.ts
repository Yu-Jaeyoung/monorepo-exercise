import { z } from "zod";

export const UserSchema = z.object({
  username: z
    .string()
    .min(2, { message: "Username은 2글자 이상이어야 합니다." }),
  fullname: z
    .string()
    .min(2, { message: "Fullname은 2글자 이상이어야 합니다." }),
  email: z.email({ message: "유효한 이메일 주소를 입력해주세요." }),
  createdAt: z.date().optional(),
});

export type User = z.infer<typeof UserSchema>;
