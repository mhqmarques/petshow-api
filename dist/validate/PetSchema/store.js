"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.store = void 0;
const yup_1 = require("yup");
exports.store = (0, yup_1.object)({
    body: (0, yup_1.object)({
        name: (0, yup_1.string)().required('Name is required').defined(),
        genre: (0, yup_1.string)().min(3).max(3).required().defined(),
        description: (0, yup_1.string)().required('Description is required').defined(),
        user_id: (0, yup_1.number)().required('User_id is required').defined(),
        breed_id: (0, yup_1.number)().required('Breed_id is required').defined(),
    }),
});
