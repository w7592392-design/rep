import { useState } from "react";
import PasswordStrengthMeter from "../PasswordStrengthMeter";
import { Input } from "@/components/ui/input";

export default function PasswordStrengthMeterExample() {
  const [password, setPassword] = useState("Test123!");
  
  return (
    <div className="max-w-md space-y-4 p-6">
      <div>
        <label className="text-sm font-medium mb-2 block">Password</label>
        <Input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
        />
        <div className="mt-2">
          <PasswordStrengthMeter password={password} />
        </div>
      </div>
      <div className="space-y-2 text-sm">
        <p className="font-medium">Try these examples:</p>
        <button onClick={() => setPassword("abc")} className="block text-primary hover:underline">
          Weak: "abc"
        </button>
        <button onClick={() => setPassword("Password123")} className="block text-primary hover:underline">
          Fair: "Password123"
        </button>
        <button onClick={() => setPassword("MyS3cur3P@ssw0rd")} className="block text-primary hover:underline">
          Strong: "MyS3cur3P@ssw0rd"
        </button>
      </div>
    </div>
  );
}
