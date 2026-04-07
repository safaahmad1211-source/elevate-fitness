import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const conversations = [
  { name: "Alex Thompson", lastMsg: "Got it, thanks Coach!", time: "11:25 AM", unread: 0 },
  { name: "Jessica Martinez", lastMsg: "Can we adjust my meal plan?", time: "10:15 AM", unread: 1 },
  { name: "David Kim", lastMsg: "Hit a PR on deadlift today! 🎉", time: "Yesterday", unread: 0 },
  { name: "Maria Santos", lastMsg: "Sorry I missed today's session", time: "Yesterday", unread: 2 },
  { name: "James Mitchell", lastMsg: "See you Thursday!", time: "Mon", unread: 0 },
];

const activeMessages = [
  { from: "client", text: "Hey Coach, I've been feeling some tightness in my left shoulder during overhead press. Should I be concerned?", time: "9:30 AM" },
  { from: "me", text: "Good that you mentioned it. Is it a sharp pain or more of a dull ache? Does it happen at a specific point in the range of motion?", time: "9:45 AM" },
  { from: "client", text: "It's a dull ache, mainly at the top of the press. No sharp pain.", time: "9:52 AM" },
  { from: "me", text: "That's likely some tightness in your rotator cuff. Let's swap overhead press for landmine press this week and add some band pull-aparts to your warmup. I'll update your plan.", time: "10:00 AM" },
  { from: "client", text: "Can we adjust my meal plan? I've been struggling with the breakfast portion sizes.", time: "10:15 AM" },
];

export default function TrainerMessages() {
  const [selected, setSelected] = useState(1);
  const [newMsg, setNewMsg] = useState("");

  return (
    <div className="animate-fade-in h-[calc(100vh-140px)] flex gap-4">
      {/* Conversations List */}
      <div className="w-72 shrink-0 glass-card p-3 flex flex-col overflow-hidden hidden sm:flex">
        <h3 className="font-semibold font-display text-[15px] px-2 mb-3">Messages</h3>
        <div className="space-y-0.5 overflow-y-auto flex-1">
          {conversations.map((c, i) => (
            <button key={i} onClick={() => setSelected(i)} className={`w-full text-left p-3 rounded-lg transition-colors ${selected === i ? "bg-primary/8" : "hover:bg-secondary/30"}`}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0">
                  {c.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium truncate">{c.name}</p>
                    <span className="text-2xs text-muted-foreground">{c.time}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-2xs text-muted-foreground truncate">{c.lastMsg}</p>
                    {c.unread > 0 && <span className="w-4 h-4 rounded-full bg-primary text-2xs text-primary-foreground flex items-center justify-center shrink-0">{c.unread}</span>}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat */}
      <div className="flex-1 glass-card p-4 flex flex-col">
        <div className="flex items-center gap-3 pb-3 border-b border-border/30 mb-3">
          <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
            {conversations[selected].name.split(" ").map(n => n[0]).join("")}
          </div>
          <div>
            <p className="font-semibold font-display text-sm">{conversations[selected].name}</p>
            <p className="text-2xs text-success">Online</p>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto space-y-3 pb-3">
          {activeMessages.map((msg, i) => (
            <div key={i} className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.from === "me" ? "bg-primary text-primary-foreground rounded-br-md" : "bg-secondary/50 rounded-bl-md"
              }`}>{msg.text}</div>
            </div>
          ))}
        </div>
        <form className="flex gap-2 pt-3 border-t border-border/30" onSubmit={(e) => { e.preventDefault(); setNewMsg(""); }}>
          <Input value={newMsg} onChange={(e) => setNewMsg(e.target.value)} placeholder="Type a message..." className="bg-secondary/50 border-border/50 h-10 text-sm flex-1" />
          <Button type="submit" size="icon" className="h-10 w-10 bg-primary text-primary-foreground shrink-0"><Send className="w-4 h-4" /></Button>
        </form>
      </div>
    </div>
  );
}
