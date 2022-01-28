"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUserService = void 0;
class CreateUserService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute({ name, email, password }) {
        if (await this.userRepository.ormRepository.findOne({ email })) {
            return new Error('User already exists');
        }
        const user = await this.userRepository.create({
            name,
            email,
            password
        });
        return user;
    }
}
exports.CreateUserService = CreateUserService;
