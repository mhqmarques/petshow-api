"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = void 0;
const yup_1 = require("yup");
exports.auth = (0, yup_1.object)({
    body: (0, yup_1.object)({
        email: (0, yup_1.string)()
            .email('Must be a email valid')
            .required('Email is required')
            .defined(),
        password: (0, yup_1.string)()
            .min(3)
            .max(16)
            .required('Password is required')
            .defined(),
    }),
});
