import promptsMarkdown from "../content/prompts.md?raw";
import MarkdownPage from "./MarkdownPage";

export default function PromptsPage({
  onNavigateHome,
}: {
  onNavigateHome: (href?: string) => void;
}) {
  return (
    <MarkdownPage
      title="Prompts"
      markdown={promptsMarkdown}
      onNavigateHome={onNavigateHome}
    />
  );
}
