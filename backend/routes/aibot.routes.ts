import express from "express";
import { messageController,createChatController,getAllChatQA } from "../controller/aibot.ts";
const routes = express();

routes.post("/chat",createChatController)
routes.post("/chat/message",messageController);
routes.get("/chat/message",getAllChatQA);

export default routes;