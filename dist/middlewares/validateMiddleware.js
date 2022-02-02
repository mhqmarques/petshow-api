"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateMiddleware = void 0;
const validateMiddleware = (schema) => (async (request, response, next) => {
    try {
        await schema.validate({
            body: request.body,
            query: request.query,
            params: request.params,
        });
        return next();
    }
    catch (error) {
        return response.status(400).json({
            type: error.name,
            message: error.message,
        });
    }
});
exports.validateMiddleware = validateMiddleware;
