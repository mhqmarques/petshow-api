"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteUserService = void 0;
class DeleteUserService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(id) {
        if (!(await this.userRepository.ormRepository.findOne(id))) {
            return new Error('User does not exists!');
        }
        ;
        const result = await this.userRepository.ormRepository.delete(id);
        return !!result;
    }
}
exports.DeleteUserService = DeleteUserService;
