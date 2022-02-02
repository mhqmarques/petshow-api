import { object, SchemaOf, string } from 'yup'
import { ISchema } from '../../interfaces/ISchema'
import { UserRequest } from '../../interfaces/requests/UserRequest'

export const store: SchemaOf<ISchema<UserRequest>> = object({
  body: object({
    name: string().required('Name is required').defined(),
    email: string()
      .email('Must be a email valid')
      .required('Email is required')
      .defined(),
    password: string()
      .min(6)
      .max(16)
      .required('Password is required')
      .defined(),
  }),
})
