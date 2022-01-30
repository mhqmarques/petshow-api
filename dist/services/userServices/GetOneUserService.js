"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetOneUserService = void 0;
class GetOneUserService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(email) {
        const user = await this.userRepository.findOne({ email });
        if (!user) {
            throw new Error('User does not exists!');
        }
        return user;
    }
}
exports.GetOneUserService = GetOneUserService;
