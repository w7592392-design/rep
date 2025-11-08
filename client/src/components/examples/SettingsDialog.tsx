import { useState } from "react";
import SettingsDialog from "../SettingsDialog";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/toaster";

export default function SettingsDialogExample() {
  const [open, setOpen] = useState(false);
  const [autoLockMinutes, setAutoLockMinutes] = useState(10);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Settings</Button>
      <SettingsDialog
        open={open}
        onOpenChange={setOpen}
        onChangeMasterPassword={(old, newPass) => {
          console.log("Change password from", old, "to", newPass);
        }}
        autoLockMinutes={autoLockMinutes}
        onAutoLockChange={setAutoLockMinutes}
      />
      <Toaster />
    </div>
  );
}
