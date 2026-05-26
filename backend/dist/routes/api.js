"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const blueprint_controller_1 = require("../controllers/blueprint.controller");
const chat_controller_1 = require("../controllers/chat.controller");
const router = (0, express_1.Router)();
router.post('/blueprint/generate', blueprint_controller_1.generateBlueprint);
router.post('/chat', chat_controller_1.handleChat);
exports.default = router;
