"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUserService = void 0;
class CreateUserService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute({ name, email, password }) {
        if (await this.userRepository.findOne({ email })) {
            throw new Error('User already exists');
        }
        return this.userRepository.push({
            name,
            email,
            password,
        });
    }
}
exports.CreateUserService = CreateUserService;
