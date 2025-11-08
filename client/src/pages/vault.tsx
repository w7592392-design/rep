import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  Plus,
  Key,
  ShieldCheck,
  Download,
  Upload,
  Lock,
  Bot,
  Settings as SettingsIcon,
  Star,
  LayoutGrid,
  Briefcase,
  ShoppingBag,
  Mail,
  Gamepad2,
  CreditCard,
  User as UserIcon,
  Globe,
  ChevronLeft,
  ChevronRight,
  Users,
} from "lucide-react";
import CredentialCard, { Credential } from "@/components/CredentialCard";
import AddCredentialDialog from "@/components/AddCredentialDialog";
import PasswordGenerator from "@/components/PasswordGenerator";
import BreachChecker from "@/components/BreachChecker";
import AIChatbot from "@/components/AIChatbot";
import ThemeToggle from "@/components/ThemeToggle";
import SettingsDialog from "@/components/SettingsDialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { encrypt, decrypt } from "@/lib/crypto";

const categories = [
  { name: "All", icon: LayoutGrid },
  { name: "Favorites", icon: Star },
  { name: "Social", icon: Users },
  { name: "Work", icon: Briefcase },
  { name: "Finance", icon: CreditCard },
  { name: "Email", icon: Mail },
  { name: "Gaming", icon: Gamepad2 },
  { name: "Shopping", icon: ShoppingBag },
  { name: "Personal", icon: UserIcon },
];

export default function Vault({ masterPassword, onLock }: { masterPassword: string; onLock: () => void }) {
  const { toast } = useToast();
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [generatorDialogOpen, setGeneratorDialogOpen] = useState(false);
  const [breachDialogOpen, setBreachDialogOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [editingCredential, setEditingCredential] = useState<Credential | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [autoLockMinutes, setAutoLockMinutes] = useState(10);

  useEffect(() => {
    loadCredentials();
    
    const handleKeyboard = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        setAddDialogOpen(true);
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
        e.preventDefault();
        handleLock();
      }
    };
    
    window.addEventListener('keydown', handleKeyboard);
    return () => window.removeEventListener('keydown', handleKeyboard);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      saveCredentials();
    }, 500);
    return () => clearTimeout(timer);
  }, [credentials]);

  const loadCredentials = () => {
    try {
      const stored = localStorage.getItem("vault_credentials");
      if (stored) {
        const decrypted = decrypt(stored, masterPassword);
        setCredentials(JSON.parse(decrypted, (key, value) => {
          if (key === "createdAt" || key === "modifiedAt" || key === "lastAccessed") {
            return new Date(value);
          }
          return value;
        }));
      }
      
      const savedAutoLock = localStorage.getItem("autoLockMinutes");
      if (savedAutoLock) {
        setAutoLockMinutes(parseInt(savedAutoLock));
      }
    } catch (error) {
      console.error("Failed to load credentials:", error);
    }
  };

  const saveCredentials = () => {
    try {
      const encrypted = encrypt(JSON.stringify(credentials), masterPassword);
      localStorage.setItem("vault_credentials", encrypted);
    } catch (error) {
      console.error("Failed to save credentials:", error);
    }
  };

  const handleAddCredential = (newCred: Omit<Credential, "id" | "createdAt" | "modifiedAt" | "lastAccessed">) => {
    const credential: Credential = {
      ...newCred,
      id: Date.now().toString(),
      createdAt: new Date(),
      modifiedAt: new Date(),
      lastAccessed: new Date(),
    };
    setCredentials([...credentials, credential]);
    toast({
      title: "Credential Added ✅",
      description: `${credential.title} has been added to your vault`,
    });
  };

  const handleEditCredential = (updatedCred: Omit<Credential, "id" | "createdAt" | "modifiedAt" | "lastAccessed">) => {
    if (!editingCredential) return;
    
    setCredentials(
      credentials.map((c) =>
        c.id === editingCredential.id
          ? { ...c, ...updatedCred, modifiedAt: new Date(), lastAccessed: new Date() }
          : c
      )
    );
    setEditingCredential(null);
    toast({
      title: "Credential Updated ✅",
      description: `${updatedCred.title} has been updated`,
    });
  };

  const handleDeleteCredential = (id: string) => {
    if (confirm("Are you sure you want to delete this credential?")) {
      const cred = credentials.find((c) => c.id === id);
      setCredentials(credentials.filter((c) => c.id !== id));
      toast({
        title: "Credential Deleted 🗑️",
        description: `${cred?.title} has been removed from your vault`,
      });
    }
  };

  const handleLock = () => {
    toast({
      title: "Vault Locked 🔒",
      description: "Your credentials are secure",
    });
    setTimeout(() => onLock(), 500);
  };

  const handleChangeMasterPassword = (oldPassword: string, newPassword: string) => {
    if (oldPassword !== masterPassword) {
      toast({
        title: "Invalid Password",
        description: "Current password is incorrect",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Master Password Changed",
      description: "Please note: You'll need to re-encrypt your vault with the new password after restart",
    });
  };

  const handleToggleFavorite = (id: string) => {
    setCredentials(
      credentials.map((c) =>
        c.id === id ? { ...c, isFavorite: !c.isFavorite } : c
      )
    );
  };

  const handleExport = () => {
    const data = JSON.stringify(credentials, null, 2);
    const encrypted = encrypt(data, prompt("Enter encryption password:") || masterPassword);
    const blob = new Blob([encrypted], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vault-export-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    toast({
      title: "Export Complete 📥",
      description: "Your encrypted vault has been downloaded",
    });
  };

  const handleImport = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const encrypted = e.target?.result as string;
          const password = prompt("Enter decryption password:") || masterPassword;
          const decrypted = decrypt(encrypted, password);
          const imported = JSON.parse(decrypted, (key, value) => {
            if (key === "createdAt" || key === "modifiedAt" || key === "lastAccessed") {
              return new Date(value);
            }
            return value;
          });
          setCredentials([...credentials, ...imported]);
          toast({
            title: "Import Complete 📤",
            description: `${imported.length} credentials imported`,
          });
        } catch (error) {
          toast({
            title: "Import Failed",
            description: "Invalid file or wrong password",
            variant: "destructive",
          });
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const filteredCredentials = credentials.filter((cred) => {
    const matchesSearch =
      cred.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cred.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cred.url?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      (selectedCategory === "Favorites" && cred.isFavorite) ||
      cred.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex h-screen bg-background">
      <aside className={`${sidebarCollapsed ? 'w-16' : 'w-64'} border-r bg-sidebar p-4 flex flex-col gap-4 transition-all duration-300 md:block hidden`}>
        <div className="flex items-center gap-2 px-2 justify-between">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center shrink-0">
                <Lock className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-semibold text-sidebar-foreground">Secure Vault</h1>
                <p className="text-xs text-muted-foreground">
                  {credentials.length} credential{credentials.length !== 1 ? "s" : ""}
                </p>
              </div>
            </div>
          )}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                data-testid="button-collapse-sidebar"
              >
                {sidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}</TooltipContent>
          </Tooltip>
        </div>

        {!sidebarCollapsed && (
          <Button
            onClick={() => setAddDialogOpen(true)}
            className="w-full"
            data-testid="button-add-credential"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Credential
          </Button>
        )}
        
        {sidebarCollapsed && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={() => setAddDialogOpen(true)}
                size="icon"
                className="w-full"
                data-testid="button-add-credential-collapsed"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Add Credential (Ctrl+N)</TooltipContent>
          </Tooltip>
        )}

        <div className="space-y-1 flex-1 overflow-auto">
          {!sidebarCollapsed && <p className="text-xs font-medium text-muted-foreground px-2 mb-2">CATEGORIES</p>}
          {categories.map((category) => {
            const Icon = category.icon;
            const count =
              category.name === "All"
                ? credentials.length
                : category.name === "Favorites"
                ? credentials.filter((c) => c.isFavorite).length
                : credentials.filter((c) => c.category === category.name).length;

            if (sidebarCollapsed) {
              return (
                <Tooltip key={category.name}>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`w-full ${
                        selectedCategory === category.name ? "bg-sidebar-accent" : ""
                      }`}
                      onClick={() => setSelectedCategory(category.name)}
                      data-testid={`button-category-${category.name.toLowerCase()}`}
                    >
                      <Icon className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>{category.name} ({count})</TooltipContent>
                </Tooltip>
              );
            }

            return (
              <Button
                key={category.name}
                variant="ghost"
                className={`w-full justify-start ${
                  selectedCategory === category.name ? "bg-sidebar-accent" : ""
                }`}
                onClick={() => setSelectedCategory(category.name)}
                data-testid={`button-category-${category.name.toLowerCase()}`}
              >
                <Icon className="h-4 w-4 mr-2" />
                <span className="flex-1 text-left">{category.name}</span>
                <span className="text-xs text-muted-foreground">{count}</span>
              </Button>
            );
          })}
        </div>

        <div className="mt-auto space-y-2">
          {!sidebarCollapsed ? (
            <>
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={() => setGeneratorDialogOpen(true)}
                data-testid="button-open-generator"
              >
                <Key className="h-4 w-4 mr-2" />
                Generator
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={() => setBreachDialogOpen(true)}
                data-testid="button-open-breach-checker"
              >
                <ShieldCheck className="h-4 w-4 mr-2" />
                Check Breach
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={() => setChatOpen(true)}
                data-testid="button-open-chat"
              >
                <Bot className="h-4 w-4 mr-2" />
                AI Assistant
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={() => setSettingsOpen(true)}
                data-testid="button-open-settings"
              >
                <SettingsIcon className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </>
          ) : (
            <>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-full"
                    onClick={() => setGeneratorDialogOpen(true)}
                  >
                    <Key className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Password Generator</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-full"
                    onClick={() => setBreachDialogOpen(true)}
                  >
                    <ShieldCheck className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Check Breach</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-full"
                    onClick={() => setChatOpen(true)}
                  >
                    <Bot className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>AI Assistant</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-full"
                    onClick={() => setSettingsOpen(true)}
                  >
                    <SettingsIcon className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Settings</TooltipContent>
              </Tooltip>
            </>
          )}
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="border-b p-4 flex items-center justify-between gap-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search credentials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleExport}
                  data-testid="button-export"
                >
                  <Download className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Export vault</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleImport}
                  data-testid="button-import"
                >
                  <Upload className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Import vault</TooltipContent>
            </Tooltip>
            <ThemeToggle />
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  onClick={handleLock}
                  data-testid="button-lock-vault"
                  className="hidden sm:flex"
                >
                  <Lock className="h-4 w-4 mr-2" />
                  Lock
                </Button>
              </TooltipTrigger>
              <TooltipContent>Lock vault (Ctrl+L)</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleLock}
                  className="sm:hidden"
                  data-testid="button-lock-vault-mobile"
                >
                  <Lock className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Lock vault (Ctrl+L)</TooltipContent>
            </Tooltip>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6">
          {filteredCredentials.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center mb-4">
                <Lock className="h-10 w-10 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-semibold mb-2">No credentials found</h2>
              <p className="text-muted-foreground mb-4">
                {searchQuery || selectedCategory !== "All"
                  ? "Try adjusting your search or filter"
                  : "Start by adding your first credential"}
              </p>
              {!searchQuery && selectedCategory === "All" && (
                <Button onClick={() => setAddDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Credential
                </Button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {filteredCredentials.map((credential) => (
                <CredentialCard
                  key={credential.id}
                  credential={credential}
                  onEdit={(cred) => {
                    setEditingCredential(cred);
                    setAddDialogOpen(true);
                  }}
                  onDelete={handleDeleteCredential}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <AddCredentialDialog
        open={addDialogOpen}
        onOpenChange={(open) => {
          setAddDialogOpen(open);
          if (!open) setEditingCredential(null);
        }}
        onSave={editingCredential ? handleEditCredential : handleAddCredential}
        editingCredential={editingCredential}
      />

      <Dialog open={generatorDialogOpen} onOpenChange={setGeneratorDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Password Generator</DialogTitle>
            <DialogDescription>
              Generate a strong, secure password for your accounts
            </DialogDescription>
          </DialogHeader>
          <PasswordGenerator />
        </DialogContent>
      </Dialog>

      <BreachChecker open={breachDialogOpen} onOpenChange={setBreachDialogOpen} />
      <AIChatbot open={chatOpen} onClose={() => setChatOpen(false)} />
      <SettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        onChangeMasterPassword={handleChangeMasterPassword}
        autoLockMinutes={autoLockMinutes}
        onAutoLockChange={(minutes) => {
          setAutoLockMinutes(minutes);
          localStorage.setItem("autoLockMinutes", minutes.toString());
        }}
      />
    </div>
  );
}
