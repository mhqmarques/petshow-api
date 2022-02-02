"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.update = void 0;
const yup_1 = require("yup");
exports.update = (0, yup_1.object)({
    body: (0, yup_1.object)({
        name: (0, yup_1.string)(),
        password: (0, yup_1.string)().min(6).max(16),
    }),
});
