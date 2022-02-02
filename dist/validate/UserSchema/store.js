"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.store = void 0;
const yup_1 = require("yup");
exports.store = (0, yup_1.object)({
    body: (0, yup_1.object)({
        name: (0, yup_1.string)().required('Name is required').defined(),
        email: (0, yup_1.string)()
            .email('Must be a email valid')
            .required('Email is required')
            .defined(),
        password: (0, yup_1.string)()
            .min(6)
            .max(16)
            .required('Password is required')
            .defined(),
    }),
});
