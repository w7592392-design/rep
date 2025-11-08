import { useState } from "react";
import UnlockVault from "../UnlockVault";

export default function UnlockVaultExample() {
  const [mode, setMode] = useState<"login" | "register">("login");

  return (
    <div>
      <div className="fixed top-4 right-4 z-50 space-x-2">
        <button
          onClick={() => setMode("login")}
          className="px-3 py-1 text-sm bg-primary text-primary-foreground rounded"
        >
          Login Mode
        </button>
        <button
          onClick={() => setMode("register")}
          className="px-3 py-1 text-sm bg-secondary text-secondary-foreground rounded"
        >
          Register Mode
        </button>
      </div>
      <UnlockVault
        onUnlock={(pwd) => console.log("Unlocked with:", pwd)}
        isNewUser={mode === "register"}
      />
    </div>
  );
}
