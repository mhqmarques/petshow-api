import { number, object, SchemaOf, string } from 'yup'
import { ISchema } from '../../interfaces/ISchema'
import { IUpdatePetSchema } from '../../interfaces/IUpdatePetSchema'

export const update: SchemaOf<ISchema<IUpdatePetSchema>> = object({
  body: object({
    name: string(),
    genre: string().min(3).max(3),
    description: string(),
    user_id: number(),
    breed_id: number(),
  }),
})
