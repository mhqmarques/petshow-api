import { object, SchemaOf, string } from "yup";
import { ISchema } from "../../interfaces/ISchema";
import { AuthRequest } from "../../interfaces/requests/AuthRequest";


export const auth: SchemaOf<ISchema<AuthRequest>> = object({
  body: object({
    email: string()
      .email('Must be a email valid')
      .required('Email is required')
      .defined(),
    password: string()
      .min(3)
      .max(16)
      .required('Password is required')
      .defined(),
  }),
})
