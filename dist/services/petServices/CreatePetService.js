"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatePetService = void 0;
class CreatePetService {
    constructor(petRepository, breedRepository, userRepository) {
        this.petRepository = petRepository;
        this.breedRepository = breedRepository;
        this.userRepository = userRepository;
    }
    async execute({ name, genre, description, breed_id, user_id, }) {
        if (await this.petRepository.findOne({ name, user_id })) {
            throw new Error('Already exist a pet with this name for this owner!');
        }
        if (!(await this.breedRepository.findOne(breed_id))) {
            throw new Error('Breed does not exists!');
        }
        if (!(await this.userRepository.findOne(user_id))) {
            throw new Error('User does not exists!');
        }
        return this.petRepository.push({
            name,
            genre,
            description,
            breed_id,
            user_id,
        });
    }
}
exports.CreatePetService = CreatePetService;
