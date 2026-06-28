import express from "express"
import { getProfile, getRecentSubmissions } from "../controllers/userController.js";
import tokenValidator from "../middlewares/tokenValidator.js";

const userRouter = express.Router();

userRouter.get("/profile",     tokenValidator, getProfile);
userRouter.get("/submissions", tokenValidator, getRecentSubmissions);  

export default userRouter;