import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import HomePage from "../decision-log/components/HomePage";
import { DecisionWorkspace } from "../decision-log/components/DecisionWorkspace";
import { AtelierNav } from "../decision-log/components/AtelierNav";
import { SmoothScroll } from "../decision-log/components/smooth-scroll/smooth-scroll";
import { WebglProvider } from "../decision-log/components/webgl-provider/webgl-provider";
import { StaircasePreloader } from "../shared/ui/StaircasePreloader";
import "./styles.css";

const CaseStudyPage = lazy(() => import("./CaseStudyPage"));
const PromptsPage = lazy(() => import("./PromptsPage"));

function getDocumentRoute(): "case-study" | "prompts" | null {
  if (window.location.hash === "#/case-study") return "case-study";
  if (window.location.hash === "#/prompts") return "prompts";
  return null;
}

function AppShell() {
  const [documentRoute, setDocumentRoute] = useState(getDocumentRoute);
  const [hasEntered, setHasEntered] = useState(() => getDocumentRoute() !== null);
  const [view, setView] = useState<"landing" | "demo">("landing");
  const lenis = useLenis();
  const finishIntro = useCallback(() => setHasEntered(true), []);

  useEffect(() => {
    const syncRoute = () => {
      const nextRoute = getDocumentRoute();
      setDocumentRoute(nextRoute);
      if (nextRoute) {
        setHasEntered(true);
        window.requestAnimationFrame(() => {
          lenis?.resize();
          lenis?.scrollTo(0, { immediate: true, force: true });
        });
      }
    };

    window.addEventListener("hashchange", syncRoute);
    return () => window.removeEventListener("hashchange", syncRoute);
  }, [lenis]);

  useEffect(() => {
    document.body.dataset.appView = documentRoute ?? view;
    document.title =
      documentRoute === "case-study"
        ? "Case study | Decision Log"
        : documentRoute === "prompts"
          ? "Prompts I used | Decision Log"
          : view === "demo"
            ? "Demo | Decision Log"
            : "Decision Log";
    window.requestAnimationFrame(() => {
      lenis?.resize();
    });
    return () => {
      delete document.body.dataset.appView;
    };
  }, [documentRoute, view, lenis]);

  const navigateHome = useCallback(
    (href = "#top") => {
      const target = ["#top", "#reasoning", "#examples", "#pricing", "#connect"].includes(href)
        ? href
        : "#top";
      const wasLanding = documentRoute === null && view === "landing";
      setDocumentRoute(null);
      setView("landing");
      setHasEntered(true);
      if (window.location.hash !== target) window.location.hash = target;
      window.requestAnimationFrame(() => {
        lenis?.resize();
        if (lenis) {
          lenis.scrollTo(target, {
            immediate: !wasLanding,
            duration: wasLanding ? 1.1 : undefined,
            force: true,
          });
        } else {
          document.getElementById(target.slice(1))?.scrollIntoView({ behavior: "auto" });
        }
      });
    },
    [documentRoute, view, lenis],
  );

  const openDemo = useCallback(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    setDocumentRoute(null);
    setHasEntered(true);
    setView("demo");
    window.requestAnimationFrame(() => {
      lenis?.resize();
    });
  }, [lenis]);

  const returnToLanding = useCallback(() => {
    navigateHome("#top");
    window.requestAnimationFrame(() => {
      document.querySelector<HTMLButtonElement>(".decision-header-demo")?.focus();
    });
  }, [navigateHome]);

  return (
    <>
      <AtelierNav
        isLandingView={documentRoute === null && view === "landing"}
        onNavigateHome={navigateHome}
        onTryDemo={openDemo}
      />
      {documentRoute !== null ? (
        <Suspense
          fallback={
            <main className="case-study-page" aria-busy="true">
              Loading {documentRoute === "case-study" ? "case study" : "prompts"}…
            </main>
          }
        >
          {documentRoute === "case-study" ? (
            <CaseStudyPage onNavigateHome={navigateHome} />
          ) : (
            <PromptsPage onNavigateHome={navigateHome} />
          )}
        </Suspense>
      ) : (
        <>
          <div style={{ display: view === "landing" ? "block" : "none" }}>
            <WebglProvider>
              <HomePage onTryDemo={openDemo} />
            </WebglProvider>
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
      )}
    </>
  );
}

export default function App() {
  return (
    <SmoothScroll>
      <AppShell />
    </SmoothScroll>
  );
}
