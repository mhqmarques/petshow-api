"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAllUsersService = void 0;
class GetAllUsersService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute() {
        const users = await this.userRepository.ormRepository.find({
            relations: ['pets']
        });
        return users;
    }
}
exports.GetAllUsersService = GetAllUsersService;
