"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TestRepository_1 = require("repositories/TestRepository");
const store = async ({ body }, res) => {
    try {
        const repository = (0, TestRepository_1.testRepository)();
        const item = await repository.create(body);
        await repository.save(item);
        res.json(item);
    }
    catch (error) {
        if (error.message.includes('Duplicate entry')) {
            return res.status(403).json({
                error: 'Este registro já existe em nossa base de dados'
            });
        }
        res.error(error);
    }
};
exports.default = store;
