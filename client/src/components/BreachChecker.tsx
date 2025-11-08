import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShieldAlert, ShieldCheck, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { checkPasswordBreach } from "@/lib/crypto";

interface BreachCheckerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function BreachChecker({ open, onOpenChange }: BreachCheckerProps) {
  const [password, setPassword] = useState("");
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<{ isBreached: boolean; count: number } | null>(null);

  const handleCheck = async () => {
    if (!password) return;

    setChecking(true);
    setResult(null);

    try {
      const breachResult = await checkPasswordBreach(password);
      setResult(breachResult);
    } catch (error) {
      console.error("Breach check error:", error);
      alert("Failed to check password breach. Please try again.");
    } finally {
      setChecking(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-testid="dialog-breach-checker">
        <DialogHeader>
          <DialogTitle>Password Breach Checker</DialogTitle>
          <DialogDescription>
            Check if your password has been exposed in known data breaches using the Have I Been Pwned API
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="breach-password">Password to Check</Label>
            <Input
              id="breach-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password to check"
              data-testid="input-breach-password"
            />
          </div>

          <Button
            onClick={handleCheck}
            disabled={!password || checking}
            className="w-full"
            data-testid="button-check-breach"
          >
            {checking && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Check for Breaches
          </Button>

          {result && (
            <Alert variant={result.isBreached ? "destructive" : "default"} data-testid="alert-breach-result">
              {result.isBreached ? (
                <>
                  <ShieldAlert className="h-4 w-4" />
                  <AlertTitle>Password Compromised!</AlertTitle>
                  <AlertDescription>
                    This password has been found in <strong>{result.count.toLocaleString()}</strong> data breach
                    {result.count !== 1 ? "es" : ""}. We strongly recommend changing it immediately.
                  </AlertDescription>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  <AlertTitle>Password is Safe</AlertTitle>
                  <AlertDescription>
                    Good news! This password has not been found in any known data breaches.
                  </AlertDescription>
                </>
              )}
            </Alert>
          )}

          <p className="text-xs text-muted-foreground">
            This check uses the Have I Been Pwned API. Your password is securely hashed before checking and is never sent in plain text.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
