import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import HomePage from "../decision-log/components/HomePage";
import { DecisionWorkspace } from "../decision-log/components/DecisionWorkspace";
import { AtelierNav } from "../decision-log/components/AtelierNav";
import { SmoothScroll } from "../decision-log/components/smooth-scroll/smooth-scroll";
import { WebglProvider } from "../decision-log/components/webgl-provider/webgl-provider";
import { StaircasePreloader } from "../shared/ui/StaircasePreloader";
import "./styles.css";

const CaseStudyPage = lazy(() => import("./CaseStudyPage"));

function isCaseStudyRoute() {
  return window.location.hash === "#/case-study";
}

export default function App() {
  const [isCaseStudy, setIsCaseStudy] = useState(isCaseStudyRoute);
  const [hasEntered, setHasEntered] = useState(isCaseStudyRoute);
  const [view, setView] = useState<"landing" | "demo">("landing");
  const finishIntro = useCallback(() => setHasEntered(true), []);

  useEffect(() => {
    const syncRoute = () => {
      const nextIsCaseStudy = isCaseStudyRoute();
      setIsCaseStudy(nextIsCaseStudy);
      if (nextIsCaseStudy) setHasEntered(true);
    };

    window.addEventListener("hashchange", syncRoute);
    return () => window.removeEventListener("hashchange", syncRoute);
  }, []);

  useEffect(() => {
    document.body.dataset.appView = isCaseStudy ? "case-study" : view;
    return () => {
      delete document.body.dataset.appView;
    };
  }, [isCaseStudy, view]);

  const openDemo = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    setHasEntered(true);
    setView("demo");
  }, []);
  const returnToLanding = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    setView("landing");
    window.requestAnimationFrame(() => {
      document.querySelector<HTMLButtonElement>(".decision-header-demo")?.focus();
    });
  }, []);

  if (isCaseStudy) {
    return (
      <Suspense
        fallback={
          <main className="case-study-page" aria-busy="true">
            Loading case study…
          </main>
        }
      >
        <CaseStudyPage />
      </Suspense>
    );
  }

  return (
    <>
      <div style={{ display: view === "landing" ? "block" : "none" }}>
        <AtelierNav onTryDemo={openDemo} />
        <SmoothScroll>
          <WebglProvider>
            <HomePage />
          </WebglProvider>
        </SmoothScroll>
      </div>
      <div style={{ display: view === "demo" ? "block" : "none" }}>
        <DecisionWorkspace isVisible={view === "demo"} onExit={returnToLanding} />
      </div>
      {!hasEntered && (
        <StaircasePreloader
          quote="Whenever you make a key decision … write down what you expect will happen."
          attribution="Peter F. Drucker, Managing Oneself"
          onComplete={finishIntro}
        />
      )}
    </>
  );
}
