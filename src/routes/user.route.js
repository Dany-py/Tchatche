import express from 'express'
import * as userControl from '../controller/user.controller.js'
//import { authLimiter } from '../middleware/rateLimiter.js'
//import { logReq } from '../middleware/logReq.js'

const router = express.Router();

router.get('/:email', /*logReq, authLimiter, */userControl.getUserByEmail);
router.delete('/:email', /*logReq, authLimiter, */userControl.deleteUser);
router.patch('/:email', /*logReq, authLimiter, */userControl.updateUser);
router.put('/:email', /*logReq, authLimiter, */userControl.updateUser);
router.post('/', /*logReq, authLimiter, */userControl.createUser);
router.get('/', /*logReq, authLimiter, */userControl.getAllUser);

export default router;