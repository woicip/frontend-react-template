import * as v from "valibot";

export const LoginSchema = v.object({
  username: v.pipe(v.string(), v.minLength(4, "Username must be at least 4 characters long")),
  password: v.pipe(v.string(), v.minLength(1, "Password is required"))
});

export type LoginSchemaType = v.InferOutput<typeof LoginSchema>;