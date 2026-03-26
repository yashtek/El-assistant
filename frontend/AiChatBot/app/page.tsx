"use client"
import { ScrollArea } from "@/components/ui/scroll-area";
import ChatSidebar from "@/components/chatSidebar";
import ChatInput from "@/components/ChatInput";
import ChatMessage from "@/components/ChatMessage";
import { chatGeneration, sendMessage } from "@/lib/api";
import { Bot, Loader2 } from "lucide-react";
import { useState } from "react";
type Message = {
  role: "user" | "Assistant";
  content: string;
};
export default function Page() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [chatId, setChatId] = useState<string | null>(null);
const handleSendMessage = async (text: string) => {
  try {
    // 1. show user message instantly
    setMessages((prev) => [
      ...prev,
      { role: "user", content: text },
    ]);

    let currentChatId = chatId;

    // 2. create chat if needed
    if (!currentChatId) {
      const chat = await chatGeneration();
      currentChatId = chat.chatId;
      setChatId(currentChatId);
    }

    // 3. call backend
    const res = await sendMessage({
      chatId: currentChatId!,
      prompts: text,
    });

    // 4. show AI response
    setMessages((prev) => [
      ...prev,
      { role: "Assistant", content: res.data },
    ]);

  } catch (err) {
    console.error(err);
  }
};
const handleNewChat = () => {
  setMessages([]);     // clear chat UI
  setChatId(null);     // reset backend chat
};

  return (
     <div className="flex h-screen bg-background">
      <ChatSidebar onNewChat={handleNewChat}/>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="flex items-center h-14 px-5 border-b border-border bg-background/80 backdrop-blur-sm">
          <h1 className="text-sm font-semibold text-foreground">New Conversation</h1>
        </header>

        {/* Messages */}
        <ScrollArea className="flex-1">
          <div className="mx-auto max-w-3xl py-6 space-y-1">
           
              {messages.length ===0 && (<div className="flex flex-col items-center justify-center pt-32 text-muted-foreground">
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-muted mb-4">
                  <Bot className="w-7 h-7" />
                </div>
                <p className="text-lg font-medium">How can I help you today?</p>
                <p className="text-sm mt-1">Send a message to start a conversation.</p>
              </div>)}
       

           
          {messages.map((msg, i) => (
  <ChatMessage key={i} role={msg.role} content={msg.content} />
))}
       

          
              <div className="flex gap-3 px-4 py-2">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted shrink-0">
                  <Bot className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex items-center gap-2 rounded-2xl rounded-tl-sm bg-chat-assistant text-chat-assistant-foreground px-4 py-2.5 text-sm">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Typing…
                </div>
              </div>
       

            <div  />
          </div>
        </ScrollArea>

        {/* Input */}
        <ChatInput onSend={handleSendMessage} />
      </div>
    </div>
  )
}
