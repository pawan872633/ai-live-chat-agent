import { Router } from "express";
import prisma from "../db/prisma";
import { validateMessage } from "../utils/validate";
import { generateReply } from "../services/llm.service";

const router = Router();

router.post("/message", async (req, res) => {
  try {
    const { message, sessionId } = req.body;
    validateMessage(message);

    // 1️⃣ Conversation create / reuse
    let conversationId = sessionId;
    if (!conversationId) {
      const convo = await prisma.conversation.create({ data: {} });
      conversationId = convo.id;
    }

    // 2️⃣ Save user message
    await prisma.message.create({
      data: {
        conversationId,
        sender: "user",
        text: message
      }
    });

    // 3️⃣ Load entire conversation history
    const history = await prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: "asc" }
    });

    // 4️⃣ AI reply (demo for now)
    const reply = await generateReply(history, message);

    // 5️⃣ Save AI message
    await prisma.message.create({
      data: {
        conversationId,
        sender: "ai",
        text: reply
      }
    });

    res.json({ reply, sessionId: conversationId });
  } catch (error: any) {
    res.status(400).json({
      error: error.message || "Something went wrong"
    });
  }
});

export default router;

