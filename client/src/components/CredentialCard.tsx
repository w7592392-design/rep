import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Copy, 
  Eye, 
  EyeOff, 
  Edit, 
  Trash2, 
  Star, 
  Globe,
  Briefcase,
  ShoppingBag,
  Mail,
  Gamepad2,
  CreditCard,
  User as UserIcon,
  Users
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export interface Credential {
  id: string;
  title: string;
  username: string;
  password: string;
  url?: string;
  category: string;
  notes?: string;
  isFavorite: boolean;
  createdAt: Date;
  modifiedAt: Date;
  lastAccessed?: Date;
}

interface CredentialCardProps {
  credential: Credential;
  onEdit: (credential: Credential) => void;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

export default function CredentialCard({
  credential,
  onEdit,
  onDelete,
  onToggleFavorite,
}: CredentialCardProps) {
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);

  const copyToClipboard = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    toast({
      title: `${label} copied to clipboard 🔑`,
      description: "Ready to paste",
    });
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Social: "bg-chart-3",
      Work: "bg-chart-1",
      Finance: "bg-chart-2",
      Email: "bg-chart-4",
      Gaming: "bg-chart-5",
      Shopping: "bg-destructive",
      Personal: "bg-muted-foreground",
    };
    return colors[category] || "bg-muted-foreground";
  };

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, any> = {
      Social: Users,
      Work: Briefcase,
      Finance: CreditCard,
      Email: Mail,
      Gaming: Gamepad2,
      Shopping: ShoppingBag,
      Personal: UserIcon,
    };
    return icons[category] || Globe;
  };

  const getFaviconUrl = (url?: string) => {
    if (!url) return null;
    try {
      const domain = new URL(url).hostname;
      return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
    } catch {
      return null;
    }
  };

  const CategoryIcon = getCategoryIcon(credential.category);
  const faviconUrl = getFaviconUrl(credential.url);

  return (
    <Card className="hover-elevate transition-transform hover:scale-[1.02]" data-testid={`credential-card-${credential.id}`}>
      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-muted shrink-0 relative">
            {faviconUrl ? (
              <img 
                src={faviconUrl} 
                alt={`${credential.title} favicon`}
                className="h-6 w-6"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                }}
              />
            ) : null}
            <CategoryIcon className={`h-5 w-5 text-muted-foreground ${faviconUrl ? 'hidden' : ''}`} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold truncate" data-testid="text-title">
              {credential.title}
            </h3>
            {credential.url && (
              <p className="text-xs text-muted-foreground truncate">
                {credential.url}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-start gap-1 shrink-0">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => onToggleFavorite(credential.id)}
                data-testid="button-favorite"
              >
                <Star
                  className={`h-4 w-4 ${credential.isFavorite ? "fill-chart-4 text-chart-4" : ""}`}
                />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {credential.isFavorite ? "Remove from favorites" : "Add to favorites"}
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => onEdit(credential)}
                data-testid="button-edit"
              >
                <Edit className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Edit credential</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => onDelete(credential.id)}
                data-testid="button-delete"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Delete credential</TooltipContent>
          </Tooltip>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm text-muted-foreground">Username</span>
            <div className="flex items-center gap-2">
              <code className="text-sm font-mono" data-testid="text-username">
                {credential.username}
              </code>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => copyToClipboard(credential.username, "Username")}
                    data-testid="button-copy-username"
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Copy username</TooltipContent>
              </Tooltip>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-sm text-muted-foreground">Password</span>
            <div className="flex items-center gap-2">
              <code className="text-sm font-mono" data-testid="text-password">
                {showPassword ? credential.password : "••••••••••••"}
              </code>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => setShowPassword(!showPassword)}
                    data-testid="button-toggle-password"
                  >
                    {showPassword ? (
                      <EyeOff className="h-3 w-3" />
                    ) : (
                      <Eye className="h-3 w-3" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{showPassword ? "Hide password" : "Show password"}</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => copyToClipboard(credential.password, "Password")}
                    data-testid="button-copy-password"
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Copy password</TooltipContent>
              </Tooltip>
            </div>
          </div>
        </div>

        {credential.notes && (
          <p className="text-sm text-muted-foreground" data-testid="text-notes">
            {credential.notes}
          </p>
        )}

        <div className="flex items-center justify-between pt-2">
          <Badge className={getCategoryColor(credential.category)} data-testid="badge-category">
            <CategoryIcon className="h-3 w-3 mr-1" />
            {credential.category}
          </Badge>
          <div className="text-right">
            <p className="text-xs text-muted-foreground" data-testid="text-modified">
              Modified {formatDistanceToNow(credential.modifiedAt, { addSuffix: true })}
            </p>
            {credential.lastAccessed && (
              <p className="text-xs text-muted-foreground" data-testid="text-accessed">
                Accessed {formatDistanceToNow(credential.lastAccessed, { addSuffix: true })}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
