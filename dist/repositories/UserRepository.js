"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const typeorm_1 = require("typeorm");
const User_1 = require("../entities/User");
class UserRepository {
    constructor() {
        this.ormRepository = (0, typeorm_1.getRepository)(User_1.User);
    }
    async create(userData) {
        const user = this.ormRepository.create(userData);
        await this.ormRepository.save(user);
        return user;
    }
}
exports.UserRepository = UserRepository;
