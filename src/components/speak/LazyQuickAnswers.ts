import dynamic from "next/dynamic";

// Quick answers, loaded when they are opened.
export const QuickAnswers = dynamic(() => import("./QuickAnswers").then((mod) => mod.QuickAnswers));
