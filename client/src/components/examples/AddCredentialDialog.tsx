import { useState } from "react";
import AddCredentialDialog from "../AddCredentialDialog";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/toaster";

export default function AddCredentialDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Add Credential Dialog</Button>
      <AddCredentialDialog
        open={open}
        onOpenChange={setOpen}
        onSave={(cred) => {
          console.log("Saving credential:", cred);
          setOpen(false);
        }}
      />
      <Toaster />
    </div>
  );
}
