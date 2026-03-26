import type { Request, Response } from "express";
import schema from "../db/schema.ts";
const { message, chat } = schema;

import { db } from "../db/index.ts";
import { asc, desc, eq } from "drizzle-orm";
import { chatService } from "../service/chat.service.ts";

export const createChatController = async (req: Request, res: Response) => {
  try {
    const [newChat] = await db.insert(chat).values({}).returning();

    return res.status(201).json({
      success: true,
      chatId: newChat.id,
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

export const messageController = async (req: Request, res: Response) => {
  const { chatId, prompts } = req.body as { chatId: string; prompts: string };

  if (!chatId || !prompts) {
    return res.status(400).json({
      message: "Provide ChatId and prompt",
    });
  }

  try {
  
    // const history = await db
    //   .select()
    //   .from(message)
    //   .where(eq(message.chatId, chatId as any))
    //   .orderBy(desc(message.createdAt))
    //   .limit(4);
    // const orderHistory = history.reverse();
    // const historyContext = orderHistory
    //   .map((msg) => `${msg.roles}: ${msg.message}`)
    //   .join("\n");

    const systemPrompt = "You are a helpful AI assistant. Answer questions directly and concisely.";
  
    const finalPrompt = `${systemPrompt}\n\nUser: ${prompts}`;

    await db.insert(message).values({
      chatId,
      roles: "user",
      message: prompts,
    });

    const apiresponse = await chatService(finalPrompt);

    if (!apiresponse) {
      throw new Error("AI did not return response");
    }

    
    let assistantResponse = apiresponse.trim();
    if (assistantResponse.startsWith('User:')) {
      assistantResponse = assistantResponse.substring('User:'.length).trim();
    }

    await db.insert(message).values({
      chatId,
      roles: "Assistant",
      message: assistantResponse,
    });

    return res.status(200).json({
      success: true,
      data: assistantResponse,
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      error: err.message || "Internal Server Error",
    });
  }
};

export const getAllChatQA = async (req: Request, res: Response) => {
  try {
    const { page, limit } = req.query;

    const pageNumber = parseInt(page as string) || 1;
    const limitNumber = parseInt(limit as string) || 10;

    const offset = (pageNumber - 1) * limitNumber;

    // 1. Paginate chats
    const chats = await db
      .select()
      .from(chat)
      .orderBy(desc(chat.createdAt))
      .limit(limitNumber)
      .offset(offset);

    const total = await db.$count(chat);

    const result = [];

    // 2. For each chat → get messages → pair
    for (const c of chats) {
      const messages = await db
        .select()
        .from(message)
        .where(eq(message.chatId, c.id))
        .orderBy(asc(message.createdAt));

      let lastUser: string | null = null;
      const pairs = [];

      for (const msg of messages) {
        const role = msg.roles.toLowerCase();

        if (role === "user") {
          lastUser = msg.message;
        } else if (role === "assistant" && lastUser) {
          pairs.push({
            question: lastUser,
            answer: msg.message,
          });
          lastUser = null;
        }
      }

      result.push({
        chatId: c.id,
        createdAt: c.createdAt,
        conversations: pairs,
      });
    }

    return res.status(200).json({
      success: true,
      page: pageNumber,
      limit: limitNumber,
      total,
      totalPages: Math.ceil(total / limitNumber),
      data: result,
    });

  } catch (err: any) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};
