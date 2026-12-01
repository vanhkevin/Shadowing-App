import { AuthButton } from "@/components/AuthButton";

interface SignInPromptProps {
  message: string;
}

export function SignInPrompt({ message }: SignInPromptProps) {
  return (
    <div className="mt-8 max-w-md card p-6">
      <p className="text-ink">{message}</p>
      <div className="mt-4">
        <AuthButton variant="full" />
      </div>
    </div>
  );
}
