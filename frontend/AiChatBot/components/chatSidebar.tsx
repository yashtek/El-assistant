import { MessageSquarePlus, MessageSquare, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface ChatSidebarProps {
  onNewChat: () => void;
}

// const previousChats = [
//   "How to use React hooks",
//   "Explain async/await",
//   "CSS Grid vs Flexbox",
//   "TypeScript generics",
//   "REST API best practices",
// ];

const ChatSidebar = ({onNewChat}:ChatSidebarProps) => {
  return (
    <aside className="hidden md:flex w-72 flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-1 border-b border-sidebar-border">
        <div className="flex items-center  w-12 h-12 rounded-lg ">
          <Image src="/logo.png" alt="AI Chat logo" width={32} height={32} className="w-full h-full object-contain" />
        </div>
        <span className="text-lg font-semibold tracking-tight text-sidebar-primary-foreground">
          Zoro gpt
        </span>
      </div>

      {/* New Chat */}
      <div className="px-3 pt-4 pb-2">
        <Button
          onClick={onNewChat}
          className="w-full justify-start gap-2 bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-primary hover:text-sidebar-primary-foreground transition-colors"
          variant="ghost"
        >
          <MessageSquarePlus className="w-4 h-4" />
          New Chat
        </Button>
      </div>

      {/* Previous Chats */}
      {/* <div className="flex-1 overflow-y-auto px-3 py-2">
        <p className="px-2 pb-2 text-xs font-medium uppercase tracking-wider text-sidebar-foreground/50">
          Recent
        </p>
        <div className="space-y-0.5">
          {previousChats.map((chat, i) => (
            <button
              key={i}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-sidebar-foreground rounded-lg hover:bg-sidebar-accent transition-colors text-left truncate"
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0 opacity-50" />
              <span className="truncate">{chat}</span>
            </button>
          ))}
        </div> */}
      {/* </div> */}
    </aside>
  );
};

export default ChatSidebar;
