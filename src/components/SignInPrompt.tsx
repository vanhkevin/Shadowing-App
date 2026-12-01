import { Icon } from "@/components/Icon";
import { AuthButton } from "@/components/AuthButton";

interface SignInPromptProps {
  message: string;
}

export function SignInPrompt({ message }: SignInPromptProps) {
  return (
    <div className="card mx-auto mt-10 max-w-md p-6 text-center">
      <span className="tile mx-auto size-14 rounded-full">
        <Icon name="user" className="size-7" />
      </span>
      <p className="mt-4 text-ink">{message}</p>
      <div className="mt-4">
        <AuthButton variant="full" />
      </div>
    </div>
  );
}
