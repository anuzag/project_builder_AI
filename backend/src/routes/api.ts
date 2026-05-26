import { Router } from 'express';
import { generateBlueprint } from '../controllers/blueprint.controller';
import { handleChat } from '../controllers/chat.controller';

const router = Router();

router.post('/blueprint/generate', generateBlueprint);
router.post('/chat', handleChat);

export default router;
