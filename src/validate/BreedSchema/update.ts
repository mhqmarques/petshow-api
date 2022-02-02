import { object, SchemaOf, string } from 'yup'
import { ISchema } from '../../interfaces/ISchema'
import { IUpdateBreedSchema } from '../../interfaces/IUpdateBreedSchema'

export const update: SchemaOf<ISchema<IUpdateBreedSchema>> = object({
  body: object({
    name: string(),
    description: string(),
  }),
})
