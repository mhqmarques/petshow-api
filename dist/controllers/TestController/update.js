"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TestRepository_1 = require("repositories/TestRepository");
const update = async ({ params: { id }, body }, res) => {
    try {
        const repository = (0, TestRepository_1.testRepository)();
        const item = await repository.findOneOrFail(id);
        await repository.update(item, body);
        res.json(item);
    }
    catch (error) {
        res.error(error);
    }
};
exports.default = update;
