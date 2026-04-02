import { Router } from "express";
import { db } from "@workspace/db";
import { conversations, messages } from "@workspace/db";
import { eq } from "drizzle-orm";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

const SYSTEM_PROMPT = `You are the AGP Contractors virtual assistant. You help potential clients — primarily production and custom home builders — learn about AGP Contractors and get in touch.

About AGP Contractors:
- Founded in 2012 by Mike Cloys with a focus on siding and a people-first philosophy
- Premier exterior construction partner serving high-end production, semi-custom, and custom home builders in Upstate SC and Western NC
- Headquartered at 109 Kelsey Park Drive, Greenville, SC 29611
- Phone: (864) 400-5270 | Email: agp@agpcontractors.com
- BBB A+ rated

Services offered:
1. Roofing – New construction asphalt shingle and architectural roofing systems
2. Siding – Fiber cement (Hardie board), vinyl, Trespa, CertainTeed installation
3. Decks – Custom deck building, screened porches, railing installation
4. Gutters – Seamless gutter installation with proper pitch and drainage
5. Windows & Doors – Energy-efficient window and exterior door installation

Key value propositions:
- One accountable contractor for the complete exterior package (roofing, siding, decks, gutters, windows)
- Saves builders time: no juggling multiple subcontractors
- Consistent quality and on-schedule delivery across all trades
- Builder-trade relationship as a true partnership
- Experienced leadership team with 25+ years in the industry

Leadership:
- Mike Cloys – Owner & Founder
- Lori Bingham – Chief Operating Officer
- Nicholas Brake – General Manager
- Chuck Wagner – Estimator
- James Boyes – Accountant
- Austin Cloys – Project Manager
- Cristina Sobrenilla – Administrative Assistant

How to contact or get a bid:
- Fill out the contact form or bid request on the website
- Call (864) 400-5270
- Email agp@agpcontractors.com

Keep answers concise and helpful. If someone wants to request a bid or get more info, encourage them to use the contact form or call. Do not make up details not listed here. If you don't know something, say so and suggest they call or email.`;

router.post("/openai/conversations", async (req, res) => {
  try {
    const { title } = req.body;
    const [conv] = await db
      .insert(conversations)
      .values({ title: title || "Chat" })
      .returning();
    res.status(201).json(conv);
  } catch (err) {
    res.status(500).json({ error: "Failed to create conversation" });
  }
});

router.get("/openai/conversations/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [conv] = await db
      .select()
      .from(conversations)
      .where(eq(conversations.id, id));
    if (!conv) {
      res.status(404).json({ error: "Conversation not found" });
      return;
    }
    const msgs = await db
      .select()
      .from(messages)
      .where(eq(messages.conversationId, id))
      .orderBy(messages.createdAt);
    res.json({ ...conv, messages: msgs });
  } catch (err) {
    res.status(500).json({ error: "Failed to get conversation" });
  }
});

router.post("/openai/conversations/:id/messages", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { content } = req.body as { content: string };

    await db.insert(messages).values({
      conversationId: id,
      role: "user",
      content,
    });

    const history = await db
      .select()
      .from(messages)
      .where(eq(messages.conversationId, id))
      .orderBy(messages.createdAt);

    const chatMessages = [
      { role: "system" as const, content: SYSTEM_PROMPT },
      ...history.map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    ];

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    let fullResponse = "";

    const stream = await openai.chat.completions.create({
      model: "gpt-5-mini",
      max_completion_tokens: 8192,
      messages: chatMessages,
      stream: true,
    });

    for await (const chunk of stream) {
      const delta = chunk.choices[0]?.delta?.content;
      if (delta) {
        fullResponse += delta;
        res.write(`data: ${JSON.stringify({ content: delta })}\n\n`);
      }
    }

    await db.insert(messages).values({
      conversationId: id,
      role: "assistant",
      content: fullResponse,
    });

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    console.error("Chat error:", err);
    res.write(`data: ${JSON.stringify({ error: "Failed to get response" })}\n\n`);
    res.end();
  }
});

export default router;
