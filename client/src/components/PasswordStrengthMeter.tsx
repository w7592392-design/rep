import { useMemo } from "react";
import { cn } from "@/lib/utils";

interface PasswordStrengthMeterProps {
  password: string;
  className?: string;
}

export type StrengthLevel = "weak" | "fair" | "good" | "strong";

export function calculatePasswordStrength(password: string): {
  score: number;
  level: StrengthLevel;
  feedback: string;
} {
  if (!password) {
    return { score: 0, level: "weak", feedback: "Enter a password" };
  }

  let score = 0;
  
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;
  
  if (/[a-z]/.test(password)) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^a-zA-Z0-9]/.test(password)) score += 2;
  
  const hasSequence = /(.)\1{2,}/.test(password);
  if (hasSequence) score -= 1;
  
  score = Math.max(0, Math.min(10, score));
  
  let level: StrengthLevel;
  let feedback: string;
  
  if (score <= 3) {
    level = "weak";
    feedback = "Weak - Use longer password with mixed characters";
  } else if (score <= 6) {
    level = "fair";
    feedback = "Fair - Add more variety to strengthen";
  } else if (score <= 8) {
    level = "good";
    feedback = "Good - Strong enough for most uses";
  } else {
    level = "strong";
    feedback = "Strong - Excellent password strength";
  }
  
  return { score, level, feedback };
}

export default function PasswordStrengthMeter({ password, className }: PasswordStrengthMeterProps) {
  const { score, level, feedback } = useMemo(
    () => calculatePasswordStrength(password),
    [password]
  );
  
  const segments = 4;
  const filledSegments = Math.ceil((score / 10) * segments);
  
  const colors = {
    weak: "bg-destructive",
    fair: "bg-chart-4",
    good: "bg-chart-2",
    strong: "bg-chart-2"
  };
  
  return (
    <div className={cn("space-y-2", className)} data-testid="password-strength-meter">
      <div className="flex gap-1">
        {Array.from({ length: segments }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "h-1 flex-1 rounded-full transition-colors",
              i < filledSegments ? colors[level] : "bg-muted"
            )}
          />
        ))}
      </div>
      <p className="text-xs text-muted-foreground" data-testid="strength-feedback">
        {feedback}
      </p>
    </div>
  );
}
