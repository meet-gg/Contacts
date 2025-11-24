import express from 'express';
import { CurrentUser, loginUser, logoutUser, registerUser,getAllContacts } from '../controllers/user.controller.js';
import { verifyJWT } from '../middlewares/user.middleware.js';
import { userRegisterValidator,loginValidator } from '../../validator/index.js';
import { validate } from '../middlewares/validator.middlewares.js';
const router = express.Router();

router.route('/sign-up').post(userRegisterValidator(), validate, registerUser);
router.route('/sign-in').post(loginValidator(), validate, loginUser);


router.route('/logout').post(verifyJWT, logoutUser);   
router.route('/me').get(verifyJWT,CurrentUser);
router.route('/contacts').get(verifyJWT,getAllContacts);


export default router;