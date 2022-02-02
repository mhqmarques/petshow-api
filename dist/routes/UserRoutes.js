"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRoutes = void 0;
const express_1 = require("express");
const UserController = __importStar(require("../controllers/UserController"));
const validateMiddleware_1 = require("../middlewares/validateMiddleware");
const UserSchema = __importStar(require("../validate/UserSchema"));
const router = (0, express_1.Router)();
exports.UserRoutes = router;
router.post('/', (0, validateMiddleware_1.validateMiddleware)(UserSchema.store), UserController.store);
router.get('/', UserController.list);
router.get('/:email', UserController.show);
router.put('/:id', (0, validateMiddleware_1.validateMiddleware)(UserSchema.update), UserController.update);
router.delete('/:id', UserController.destroy);
