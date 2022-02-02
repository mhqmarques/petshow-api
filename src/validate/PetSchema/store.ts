import { number, object, SchemaOf, string } from "yup";
import { ISchema } from "../../interfaces/ISchema";
import { PetRequest } from "../../interfaces/requests/PetRequest";


export const store: SchemaOf<ISchema<PetRequest>> = object({
  body: object({
    name: string().required('Name is required').defined(),
    genre: string().min(3).max(3).required().defined(),
    description: string().required('Description is required').defined(),
    user_id: number().required('User_id is required').defined(),
    breed_id: number().required('Breed_id is required').defined(),
  }),
})
