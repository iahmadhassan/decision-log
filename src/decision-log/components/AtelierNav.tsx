import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";

const links = [
  { href: "#top", label: "Homepage" },
  { href: "#reasoning", label: "The reasoning" },
  { href: "#examples", label: "Examples" },
  { label: "About" },
  { href: "#/case-study", label: "Case study" },
  { href: "#/prompts", label: "Prompts" },
  { label: "Contact" },
];

export function AtelierNav({
  isLandingView,
  onNavigateHome,
  onTryDemo,
}: {
  isLandingView: boolean;
  onNavigateHome: (href?: string) => void;
  onTryDemo: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const lenis = useLenis();
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpen.current) {
        triggerRef.current?.focus();
        wasOpen.current = false;
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    wasOpen.current = true;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = drawerRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    firstLinkRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, lenis]);

  return (
    <>
      <header className="decision-header">
        <button
          ref={triggerRef}
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="decision-log-drawer"
          onClick={() => setIsOpen((open) => !open)}
          className={`decision-menu-trigger${isOpen ? " is-open" : ""}`}
        >
          <span className="decision-menu-trigger-line is-top" aria-hidden="true" />
          <span className="decision-menu-trigger-line is-bottom" aria-hidden="true" />
        </button>

        <div className="decision-header-actions">
          <button
            type="button"
            className="decision-header-demo"
            onClick={() => {
              setIsOpen(false);
              onTryDemo();
            }}
          >
            Try Demo
          </button>
        </div>
      </header>

      <aside
        ref={drawerRef}
        id="decision-log-drawer"
        className={`decision-menu-panel${isOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal={isOpen}
        aria-label="Decision Log navigation"
        aria-hidden={!isOpen}
      >
        <nav aria-label="Main navigation" className="decision-menu-links">
          {links.map(({ href, label }, index) => {
            const isDocumentRoute = href === "#/case-study" || href === "#/prompts";
            const content = (
              <>
                <span className="decision-menu-link-title-window">
                  <span className="decision-menu-link-title">{label}</span>
                </span>
                <span className="decision-menu-link-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="decision-menu-link-rule" aria-hidden="true" />
                <span className="decision-menu-link-fill" aria-hidden="true" />
              </>
            );

            return href ? (
              <a
                key={label}
                ref={index === 0 ? firstLinkRef : undefined}
                href={href}
                tabIndex={isOpen ? 0 : -1}
                onClick={(event) => {
                  setIsOpen(false);
                  if (!isDocumentRoute) {
                    event.preventDefault();
                    if (isLandingView) {
                      if (window.location.hash !== href) window.location.hash = href;
                      if (lenis) {
                        lenis.start();
                        lenis.scrollTo(href, { duration: 1.1, force: true });
                      } else {
                        document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
                      }
                    } else {
                      onNavigateHome(href);
                    }
                  }
                }}
                className="decision-menu-link"
              >
                {content}
              </a>
            ) : (
              <button
                key={label}
                type="button"
                aria-disabled="true"
                aria-label={`${label}, coming soon`}
                tabIndex={isOpen ? 0 : -1}
                className="decision-menu-link"
              >
                {content}
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
