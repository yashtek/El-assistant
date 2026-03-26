import { cn } from "@/lib/utils";
import { Bot, User } from "lucide-react";

interface ChatMessageProps {
  role: "user" | "Assistant";
  content: string;
}

const ChatMessage = ({role,content}:ChatMessageProps) => {
  const isUser = role === "user";

  return (
    <div className={cn("flex gap-3 px-4 py-2", isUser && "flex-row-reverse")}>
      <div
        className={cn(
          "flex items-center justify-center w-8 h-8 rounded-full shrink-0 mt-0.5",
          isUser ? "bg-chat-user" : "bg-muted"
        )}
      >
        {isUser ? (
          <User className="w-4 h-4 text-chat-user-foreground" />
        ) : (
          <Bot className="w-4 h-4 text-muted-foreground" />
        )}
      </div>
      <div
        className={cn(
          "max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
          isUser
            ? "bg-chat-user text-chat-user-foreground rounded-tr-sm"
            : "bg-chat-assistant text-chat-assistant-foreground rounded-tl-sm"
        )}
      >
        {content}
      </div>
    </div>
  );
};

export default ChatMessage;
