import { useState } from "react";
import AIChatbot from "../AIChatbot";
import { Button } from "@/components/ui/button";

export default function AIChatbotExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="h-screen">
      <div className="p-6">
        <Button onClick={() => setOpen(!open)}>
          {open ? "Close" : "Open"} AI Chatbot
        </Button>
      </div>
      <AIChatbot open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
