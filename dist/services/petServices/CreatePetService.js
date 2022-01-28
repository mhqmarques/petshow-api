"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatePetService = void 0;
class CreatePetService {
    constructor(petRepository, breedRepository, userRepository) {
        this.petRepository = petRepository;
        this.breedRepository = breedRepository;
        this.userRepository = userRepository;
    }
    async execute({ name, genre, description, breed_id, user_id }) {
        if (await this.petRepository.ormRepository.findOne({ name, user_id })) {
            return new Error('Already exist a pet with this name for this owner!');
        }
        if (!await this.breedRepository.ormRepository.findOne(breed_id)) {
            return new Error('Breed does not exists!');
        }
        if (!await this.userRepository.ormRepository.findOne(user_id)) {
            return new Error('User does not exists!');
        }
        const pet = await this.petRepository.create({
            name,
            genre,
            description,
            breed_id,
            user_id
        });
        return pet;
    }
}
exports.CreatePetService = CreatePetService;
