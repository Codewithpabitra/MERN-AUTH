import express from 'express';
import { isAuthenticated, login, logout, register, resetPassword, sendResetOtp, sendVerifyOtp, verifyEmail } from '../controllers/authController.js';
import userAuth from '../middleware/user.auth.js';

const autheRouter = express.Router();

autheRouter.post('/register', register);
autheRouter.post('/login',login);
autheRouter.post('/logout', logout);
autheRouter.post('/send-verify-otp', userAuth, sendVerifyOtp);
autheRouter.post('/verify-account', userAuth, verifyEmail);
autheRouter.get('/is-auth', userAuth, isAuthenticated);
autheRouter.post('/send-reset-otp', sendResetOtp);
autheRouter.post('/reset-password', resetPassword);


export default autheRouter;