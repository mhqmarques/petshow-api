"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TestRepository_1 = require("repositories/TestRepository");
const destroy = async ({ params: { id } }, res) => {
    try {
        const repository = (0, TestRepository_1.testRepository)();
        const item = await repository.findOneOrFail(id);
        await repository.safeDelete(item);
        res.end();
    }
    catch (error) {
        res.error(error);
    }
};
exports.default = destroy;
