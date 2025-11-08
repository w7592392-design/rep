import PasswordGenerator from "../PasswordGenerator";
import { Toaster } from "@/components/ui/toaster";

export default function PasswordGeneratorExample() {
  return (
    <div className="max-w-2xl p-6">
      <h2 className="text-xl font-semibold mb-4">Password Generator</h2>
      <PasswordGenerator onUsePassword={(pwd) => console.log("Using password:", pwd)} />
      <Toaster />
    </div>
  );
}
