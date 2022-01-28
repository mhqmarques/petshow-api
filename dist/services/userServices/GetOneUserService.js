"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetOneUserService = void 0;
class GetOneUserService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(email) {
        const user = await this.userRepository.ormRepository.findOne({ email });
        if (!user) {
            return new Error('User does not exists!');
        }
        return user;
    }
}
exports.GetOneUserService = GetOneUserService;
