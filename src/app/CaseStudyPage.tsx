import caseStudyMarkdown from "../content/case-study.md?raw";
import MarkdownPage from "./MarkdownPage";

export default function CaseStudyPage({
  onNavigateHome,
}: {
  onNavigateHome: (href?: string) => void;
}) {
  return (
    <MarkdownPage
      title="Case study"
      markdown={caseStudyMarkdown}
      onNavigateHome={onNavigateHome}
    />
  );
}
