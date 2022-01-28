import { EntityRepository, Repository } from "typeorm";
import { Pet } from "../entities/Pet";
import { User } from "../entities/User";

@EntityRepository(Pet)
export class PetRepository extends Repository<Pet> {

}
