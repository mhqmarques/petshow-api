import { object, SchemaOf, string } from 'yup'
import { ISchema } from '../../interfaces/ISchema'
import { IUpdateUserSchema } from '../../interfaces/IUpdateUserSchema'

export const update: SchemaOf<ISchema<IUpdateUserSchema>> = object({
  body: object({
    name: string(),
    password: string().min(6).max(16),
  }),
})
