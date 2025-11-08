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
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Wand2 } from "lucide-react";
import PasswordInput from "./PasswordInput";
import PasswordStrengthMeter from "./PasswordStrengthMeter";
import PasswordGenerator from "./PasswordGenerator";
import { Credential } from "./CredentialCard";

interface AddCredentialDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (credential: Omit<Credential, "id" | "createdAt" | "modifiedAt">) => void;
  editingCredential?: Credential | null;
}

const categories = ["Social", "Work", "Finance", "Email", "Gaming", "Shopping", "Personal"];

export default function AddCredentialDialog({
  open,
  onOpenChange,
  onSave,
  editingCredential,
}: AddCredentialDialogProps) {
  const [showGenerator, setShowGenerator] = useState(false);
  const [title, setTitle] = useState(editingCredential?.title || "");
  const [username, setUsername] = useState(editingCredential?.username || "");
  const [password, setPassword] = useState(editingCredential?.password || "");
  const [url, setUrl] = useState(editingCredential?.url || "");
  const [category, setCategory] = useState(editingCredential?.category || "Personal");
  const [notes, setNotes] = useState(editingCredential?.notes || "");

  const handleSave = () => {
    if (!title || !username || !password) {
      alert("Please fill in all required fields");
      return;
    }

    onSave({
      title,
      username,
      password,
      url,
      category,
      notes,
      isFavorite: editingCredential?.isFavorite || false,
    });

    resetForm();
    onOpenChange(false);
  };

  const resetForm = () => {
    setTitle("");
    setUsername("");
    setPassword("");
    setUrl("");
    setCategory("Personal");
    setNotes("");
    setShowGenerator(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="dialog-add-credential">
        <DialogHeader>
          <DialogTitle>
            {editingCredential ? "Edit Credential" : "Add New Credential"}
          </DialogTitle>
          <DialogDescription>
            {editingCredential
              ? "Update your credential information"
              : "Add a new credential to your secure vault"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">
                Website/Service <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Gmail, Facebook"
                data-testid="input-title"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="category" data-testid="select-category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="url">Website URL</Label>
            <Input
              id="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              data-testid="input-url"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="username">
              Username/Email <span className="text-destructive">*</span>
            </Label>
            <Input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="your@email.com"
              data-testid="input-username"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">
                Password <span className="text-destructive">*</span>
              </Label>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowGenerator(!showGenerator)}
                data-testid="button-toggle-generator"
              >
                <Wand2 className="h-4 w-4 mr-2" />
                {showGenerator ? "Hide" : "Generate"}
              </Button>
            </div>
            
            {showGenerator ? (
              <PasswordGenerator onUsePassword={setPassword} />
            ) : (
              <>
                <PasswordInput
                  value={password}
                  onChange={setPassword}
                  placeholder="Enter password"
                  data-testid="input-password"
                />
                {password && <PasswordStrengthMeter password={password} />}
              </>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Additional notes about this credential"
              rows={3}
              data-testid="textarea-notes"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button
              variant="outline"
              onClick={() => {
                resetForm();
                onOpenChange(false);
              }}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button onClick={handleSave} data-testid="button-save">
              {editingCredential ? "Update" : "Add"} Credential
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
