import { useState, useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import UnlockVault from "@/components/UnlockVault";
import Vault from "@/pages/vault";

function App() {
  const [isLocked, setIsLocked] = useState(true);
  const [masterPassword, setMasterPassword] = useState("");
  const [isNewUser, setIsNewUser] = useState(false);

  useEffect(() => {
    const hasVault = localStorage.getItem("vault_credentials");
    setIsNewUser(!hasVault);

    const savedAutoLock = localStorage.getItem("autoLockMinutes");
    const autoLockMinutes = savedAutoLock ? parseInt(savedAutoLock) : 10;

    let inactivityTimer: NodeJS.Timeout;

    const resetTimer = () => {
      clearTimeout(inactivityTimer);
      if (!isLocked) {
        inactivityTimer = setTimeout(() => {
          handleLock();
        }, autoLockMinutes * 60 * 1000);
      }
    };

    const events = ["mousedown", "keydown", "scroll", "touchstart"];
    events.forEach((event) => {
      document.addEventListener(event, resetTimer);
    });

    resetTimer();

    return () => {
      clearTimeout(inactivityTimer);
      events.forEach((event) => {
        document.removeEventListener(event, resetTimer);
      });
    };
  }, [isLocked]);

  const handleUnlock = (password: string) => {
    setMasterPassword(password);
    setIsLocked(false);
    
    if (isNewUser) {
      localStorage.setItem("vault_master_hint", "true");
    }
  };

  const handleLock = () => {
    setIsLocked(true);
    setMasterPassword("");
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {isLocked ? (
          <UnlockVault onUnlock={handleUnlock} isNewUser={isNewUser} />
        ) : (
          <Vault masterPassword={masterPassword} onLock={handleLock} />
        )}
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
