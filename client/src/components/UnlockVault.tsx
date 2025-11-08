import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";
import PasswordInput from "./PasswordInput";
import PasswordStrengthMeter from "./PasswordStrengthMeter";

interface UnlockVaultProps {
  onUnlock: (masterPassword: string) => void;
  isNewUser?: boolean;
}

export default function UnlockVault({ onUnlock, isNewUser = false }: UnlockVaultProps) {
  const [masterPassword, setMasterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isNewUser && masterPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    
    if (masterPassword.length < 8) {
      alert("Master password must be at least 8 characters");
      return;
    }
    
    onUnlock(masterPassword);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
              <Shield className="h-10 w-10 text-primary" />
            </div>
          </div>
          <div>
            <CardTitle className="text-2xl">
              {isNewUser ? "Create Master Password" : "Unlock Your Vault"}
            </CardTitle>
            <CardDescription>
              {isNewUser
                ? "Set a strong master password to secure your vault"
                : "Enter your master password to access your credentials"}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Master Password</label>
              <PasswordInput
                value={masterPassword}
                onChange={setMasterPassword}
                placeholder="Enter master password"
                autoComplete="current-password"
                data-testid="input-master-password"
              />
              {isNewUser && masterPassword && (
                <PasswordStrengthMeter password={masterPassword} />
              )}
            </div>

            {isNewUser && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Confirm Password</label>
                <PasswordInput
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  placeholder="Confirm master password"
                  autoComplete="new-password"
                  data-testid="input-confirm-password"
                />
              </div>
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={!masterPassword || (isNewUser && !confirmPassword)}
              data-testid="button-unlock"
            >
              {isNewUser ? "Create Vault" : "Unlock Vault"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
