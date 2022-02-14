"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TestRepository_1 = require("repositories/TestRepository");
const list = async ({ query }, res) => {
    const { page = 1, perPage = 10 } = query;
    try {
        res.json(await (0, TestRepository_1.testRepository)().paginate(page, perPage));
    }
    catch (error) {
        res.error(error);
    }
};
exports.default = list;
