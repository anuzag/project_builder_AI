"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.insforge = void 0;
const sdk_1 = require("@insforge/sdk");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const baseUrl = process.env.INSFORGE_API_BASE_URL;
const anonKey = process.env.INSFORGE_ANON_KEY;
if (!baseUrl || !anonKey) {
    throw new Error('InsForge credentials missing in .env');
}
exports.insforge = (0, sdk_1.createClient)({
    baseUrl,
    anonKey
});
