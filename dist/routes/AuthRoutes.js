"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthRoutes = void 0;
const express_1 = require("express");
const AuthenticationController_1 = require("../controllers/authControllers/AuthenticationController");
const router = (0, express_1.Router)();
exports.AuthRoutes = router;
router.post('/', AuthenticationController_1.AuthenticationController);
