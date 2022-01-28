"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateUserService = void 0;
class UpdateUserService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute({ id, name, password }) {
        const user = await this.userRepository.ormRepository.findOne(id);
        if (!user) {
            return new Error('User does not exists!');
        }
        user.name = name ? name : user.name;
        user.password = password ? password : user.password;
        await this.userRepository.ormRepository.save(user);
        return user;
    }
}
exports.UpdateUserService = UpdateUserService;
