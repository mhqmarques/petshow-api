import { EntityRepository, Repository } from "typeorm";
import { Breed } from "../entities/Breed";

@EntityRepository(Breed)
export class BreedRepository extends Repository<Breed> {
}