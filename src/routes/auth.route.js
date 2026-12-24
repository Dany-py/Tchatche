
import express from 'express';
import * as auth from '../controller/auth.controller.js';
import { authLimiter } from '../middleware/rateLimiter.js'
import { logReq } from '../middleware/logReq.js'

const router = express.Router();

router.post('/sign', logReq, authLimiter, auth.register);
router.post('/login', logReq, authLimiter, auth.login);
router.post('/logout', logReq, authLimiter, auth.logout)

export default router;