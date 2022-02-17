"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAllUsersService = void 0;
class GetAllUsersService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute() {
        return this.userRepository.find({
            relations: ['pets', 'pets.breed'],
        });
    }
}
exports.GetAllUsersService = GetAllUsersService;
