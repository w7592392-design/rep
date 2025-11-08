import { useState } from "react";
import PasswordInput from "../PasswordInput";

export default function PasswordInputExample() {
  const [password, setPassword] = useState("mySecretPassword123!");
  
  return (
    <div className="max-w-md p-6 space-y-4">
      <div>
        <label className="text-sm font-medium mb-2 block">Password with toggle</label>
        <PasswordInput
          value={password}
          onChange={setPassword}
          data-testid="input-password"
        />
      </div>
      <p className="text-sm text-muted-foreground">Current value: {password}</p>
    </div>
  );
}
