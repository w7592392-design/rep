import CredentialCard, { Credential } from "../CredentialCard";
import { Toaster } from "@/components/ui/toaster";

export default function CredentialCardExample() {
  const sampleCredential: Credential = {
    id: "1",
    title: "Gmail",
    username: "user@gmail.com",
    password: "MySecurePass123!",
    url: "https://mail.google.com",
    category: "Email",
    notes: "Main email account",
    isFavorite: true,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    modifiedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  };

  return (
    <div className="max-w-md p-6">
      <CredentialCard
        credential={sampleCredential}
        onEdit={(cred) => console.log("Edit:", cred)}
        onDelete={(id) => console.log("Delete:", id)}
        onToggleFavorite={(id) => console.log("Toggle favorite:", id)}
      />
      <Toaster />
    </div>
  );
}
