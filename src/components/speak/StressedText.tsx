import { getStressParts } from "@/lib/stress";

interface StressedTextProps {
  text: string;
  // The same text with the stressed syllables in capitals.
  marked: string;
}

// The sentence with its stressed syllables bold and coloured; plain text if the marks don't fit.
export function StressedText({ text, marked }: StressedTextProps) {
  const parts = getStressParts(text, marked);
  if (!parts) return <>{text}</>;
  return (
    <>
      {parts.map((part, i) =>
        part.isStressed ? (
          <strong key={i} className="font-extrabold text-brand">
            {part.text}
          </strong>
        ) : (
          <span key={i} className="font-normal">
            {part.text}
          </span>
        ),
      )}
    </>
  );
}
