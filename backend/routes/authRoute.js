import express from 'express';
import { signIn, signUp ,registerUser} from '../controller/authController.js';
const router = express.Router();

router.post('/signUp',registerUser);
router.post('/signIn',signIn);

export default router;