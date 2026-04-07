import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const messages = [
  { id: 1, from: "trainer", name: "Marcus J.", text: "Hey Alex! I've updated your workout plan for this week. Increased the volume slightly on push day.", time: "10:30 AM", date: "Today" },
  { id: 2, from: "me", name: "Alex", text: "Thanks Coach! I noticed the bench press went up to 185. Should I attempt that on all sets?", time: "10:45 AM", date: "Today" },
  { id: 3, from: "trainer", name: "Marcus J.", text: "Try 185 for the first 2 sets. If you can hit all 8 reps cleanly, keep it for sets 3-4. Otherwise drop to 175. Listen to your body!", time: "11:02 AM", date: "Today" },
  { id: 4, from: "me", name: "Alex", text: "Got it! Also wanted to ask — is it okay to swap incline DB for incline barbell? My left shoulder feels better with the barbell.", time: "11:15 AM", date: "Today" },
  { id: 5, from: "trainer", name: "Marcus J.", text: "Absolutely! That's a smart swap. Barbell lets you control the path better. I'll update the plan to reflect that. How's the nutrition going?", time: "11:20 AM", date: "Today" },
  { id: 6, from: "me", name: "Alex", text: "Really good! Hit my protein target every day last week. The meal prep suggestions you gave were a game changer.", time: "11:25 AM", date: "Today" },
  { id: 7, from: "trainer", name: "Marcus J.", text: "That's awesome to hear! Consistency with nutrition is what separates good results from great results. Keep it up 💪", time: "11:30 AM", date: "Today" },
];

export default function MemberMessages() {
  const [newMessage, setNewMessage] = useState("");

  return (
    <div className="space-y-0 animate-fade-in h-[calc(100vh-140px)] flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-border/30 mb-4">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">MJ</div>
        <div>
          <p className="font-semibold font-display text-sm">Marcus Johnson</p>
          <p className="text-2xs text-success flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-success inline-block" /> Online
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 pb-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[75%] ${msg.from === "me" ? "order-last" : ""}`}>
              <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.from === "me"
                  ? "bg-primary text-primary-foreground rounded-br-md"
                  : "bg-secondary/50 rounded-bl-md"
              }`}>
                {msg.text}
              </div>
              <p className={`text-2xs text-muted-foreground mt-1 ${msg.from === "me" ? "text-right" : ""}`}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="pt-4 border-t border-border/30">
        <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setNewMessage(""); }}>
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="bg-secondary/50 border-border/50 h-10 text-sm flex-1"
          />
          <Button type="submit" size="icon" className="h-10 w-10 bg-primary text-primary-foreground shrink-0">
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
