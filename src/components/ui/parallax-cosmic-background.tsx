import { useMemo } from "react";
import { ShaderBackground } from "./dark-mono";

interface CosmicParallaxBgProps {
  head: string;
  text: string;
  loop?: boolean;
  className?: string;
}

function createStarField(count: number, initialSeed: number) {
  let seed = initialSeed;
  const random = () => {
    seed = (seed * 1_664_525 + 1_013_904_223) >>> 0;
    return seed / 4_294_967_296;
  };

  return Array.from({ length: count }, () => {
    const x = Math.floor(random() * 2000);
    const y = Math.floor(random() * 2000);
    const opacity = (0.32 + random() * 0.58).toFixed(2);
    return `${x}px ${y}px 0 rgba(226, 239, 255, ${opacity})`;
  }).join(", ");
}

export function CosmicParallaxBg({
  head,
  text,
  loop = true,
  className = "",
}: CosmicParallaxBgProps) {
  const smallStars = useMemo(() => createStarField(700, 241), []);
  const mediumStars = useMemo(() => createStarField(200, 587), []);
  const bigStars = useMemo(() => createStarField(100, 991), []);
  const textParts = text.split(",").map((part) => part.trim());

  return (
    <section
      className={`cosmic-hero-shell${className ? ` ${className}` : ""}`}
    >
      <div className="cosmic-parallax-container" data-loop={loop}>
        <div className="cosmic-sky" aria-hidden="true">
          <ShaderBackground className="cosmic-shader-texture" />
          <div className="cosmic-stars cosmic-stars-small" style={{ boxShadow: smallStars }} />
          <div className="cosmic-stars cosmic-stars-medium" style={{ boxShadow: mediumStars }} />
          <div className="cosmic-stars cosmic-stars-large" style={{ boxShadow: bigStars }} />
          <div className="cosmic-horizon">
            <div className="cosmic-horizon-glow" />
          </div>
          <div className="cosmic-earth" />
        </div>

        <div className="cosmic-content">
          <h1 className="cosmic-title">{head}</h1>
          <p className="cosmic-subtitle">
            {textParts.map((part, index) => (
              <span
                className="cosmic-subtitle-part"
                key={`${index}-${part}`}
                style={{ animationDelay: `${index * 320}ms` }}
              >
                {part}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
