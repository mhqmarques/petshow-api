"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
require("dotenv/config");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const UserRepository_1 = require("../repositories/UserRepository");
const typeorm_1 = require("typeorm");
const authMiddleware = async (request, response, next) => {
    const { authorization } = request.headers;
    if (!authorization) {
        throw new Error('No token provided');
    }
    const token = authorization.replace('Bearer', '').trim();
    try {
        const data = jsonwebtoken_1.default.verify(token, process.env.SECRET);
        const { id } = data;
        const userRepository = (0, typeorm_1.getCustomRepository)(UserRepository_1.UserRepository);
        const user = await userRepository.findOne(id);
        request.user = user;
        return next();
    }
    catch {
        return response.sendStatus(401);
    }
};
exports.authMiddleware = authMiddleware;
