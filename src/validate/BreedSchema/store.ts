import { object, SchemaOf, string } from 'yup'
import { BreedRequest } from '../../interfaces/requests/BreedRequest'
import { ISchema } from '../../interfaces/ISchema'

export const store: SchemaOf<ISchema<BreedRequest>> = object({
  body: object({
    name: string().required('Name is required').defined(),
    description: string().required('Description is required').defined(),
  }),
})
