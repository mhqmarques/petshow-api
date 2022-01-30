"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteUserService = void 0;
class DeleteUserService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(id) {
        if (!(await this.userRepository.findOne(id))) {
            throw new Error('User does not exists!');
        }
        return this.userRepository.delete(id);
    }
}
exports.DeleteUserService = DeleteUserService;
