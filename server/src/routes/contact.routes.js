import express from "express";
import { verifyJWT } from "../middlewares/user.middleware.js";
import { contactById, createContact, updateContact ,deleteContact} from "../controllers/contact.controller.js";
import { upload } from "../middlewares/multer.middleware.js";

const router = express.Router();

router.route('/create').post(verifyJWT,upload.single("avatar"),createContact);
router.route('/:id').get(verifyJWT,contactById);
router.route('/update/:id').put(verifyJWT,upload.single("avatar"),updateContact);
router.route('/delete/:id').delete(verifyJWT,deleteContact);

export default router;
