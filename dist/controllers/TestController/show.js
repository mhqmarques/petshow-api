"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TestRepository_1 = require("repositories/TestRepository");
const show = async ({ params: { id } }, res) => {
    try {
        res.json(await (0, TestRepository_1.testRepository)().findOneOrFail(id));
    }
    catch (error) {
        res.error(error);
    }
};
exports.default = show;
