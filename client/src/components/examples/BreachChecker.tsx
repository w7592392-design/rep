import { useState } from "react";
import BreachChecker from "../BreachChecker";
import { Button } from "@/components/ui/button";

export default function BreachCheckerExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Breach Checker</Button>
      <BreachChecker open={open} onOpenChange={setOpen} />
    </div>
  );
}
