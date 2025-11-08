import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Copy, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import PasswordStrengthMeter from "./PasswordStrengthMeter";

interface PasswordGeneratorProps {
  onUsePassword?: (password: string) => void;
}

export default function PasswordGenerator({ onUsePassword }: PasswordGeneratorProps) {
  const { toast } = useToast();
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);

  const generatePassword = () => {
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

    let chars = "";
    if (includeUppercase) chars += uppercase;
    if (includeLowercase) chars += lowercase;
    if (includeNumbers) chars += numbers;
    if (includeSymbols) chars += symbols;

    if (chars === "") {
      toast({
        title: "Selection Required",
        description: "Please select at least one character type",
        variant: "destructive",
      });
      return;
    }

    let newPassword = "";
    for (let i = 0; i < length; i++) {
      newPassword += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    setPassword(newPassword);
  };

  const copyToClipboard = async () => {
    if (!password) return;
    
    await navigator.clipboard.writeText(password);
    toast({
      title: "Copied!",
      description: "Password copied to clipboard",
    });
  };

  return (
    <div className="space-y-6" data-testid="password-generator">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 font-mono text-lg bg-muted px-4 py-3 rounded-md break-all" data-testid="generated-password">
            {password || "Click generate to create password"}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={copyToClipboard}
              disabled={!password}
              data-testid="button-copy-password"
            >
              <Copy className="h-4 w-4" />
            </Button>
            <Button
              onClick={generatePassword}
              data-testid="button-generate"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Generate
            </Button>
          </div>
        </div>
        
        {password && <PasswordStrengthMeter password={password} />}
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Length: {length}</Label>
          </div>
          <Slider
            value={[length]}
            onValueChange={(value) => setLength(value[0])}
            min={8}
            max={64}
            step={1}
            data-testid="slider-length"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center justify-between space-x-2">
            <Label htmlFor="uppercase" className="cursor-pointer">Uppercase (A-Z)</Label>
            <Switch
              id="uppercase"
              checked={includeUppercase}
              onCheckedChange={setIncludeUppercase}
              data-testid="switch-uppercase"
            />
          </div>

          <div className="flex items-center justify-between space-x-2">
            <Label htmlFor="lowercase" className="cursor-pointer">Lowercase (a-z)</Label>
            <Switch
              id="lowercase"
              checked={includeLowercase}
              onCheckedChange={setIncludeLowercase}
              data-testid="switch-lowercase"
            />
          </div>

          <div className="flex items-center justify-between space-x-2">
            <Label htmlFor="numbers" className="cursor-pointer">Numbers (0-9)</Label>
            <Switch
              id="numbers"
              checked={includeNumbers}
              onCheckedChange={setIncludeNumbers}
              data-testid="switch-numbers"
            />
          </div>

          <div className="flex items-center justify-between space-x-2">
            <Label htmlFor="symbols" className="cursor-pointer">Symbols (!@#$)</Label>
            <Switch
              id="symbols"
              checked={includeSymbols}
              onCheckedChange={setIncludeSymbols}
              data-testid="switch-symbols"
            />
          </div>
        </div>
      </div>

      {onUsePassword && password && (
        <Button
          onClick={() => onUsePassword(password)}
          className="w-full"
          data-testid="button-use-password"
        >
          Use This Password
        </Button>
      )}
    </div>
  );
}
