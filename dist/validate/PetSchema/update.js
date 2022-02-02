"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.update = void 0;
const yup_1 = require("yup");
exports.update = (0, yup_1.object)({
    body: (0, yup_1.object)({
        name: (0, yup_1.string)(),
        genre: (0, yup_1.string)().min(3).max(3),
        description: (0, yup_1.string)(),
        user_id: (0, yup_1.number)(),
        breed_id: (0, yup_1.number)(),
    }),
});
