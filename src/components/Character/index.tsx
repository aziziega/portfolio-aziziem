import { lazy, Suspense, useEffect, useRef, useState } from "react";

const LazyScene = lazy(() => import("./Scene"));

const CharacterModel = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad3D, setShouldLoad3D] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShouldLoad3D(true);
    }, 850);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="character-container">
      <div className="character-model" ref={containerRef}>
        <div className="character-rim"></div>
        {shouldLoad3D && (
          <Suspense fallback={null}>
            <LazyScene canvasDiv={containerRef} />
          </Suspense>
        )}
      </div>
    </div>
  );
};

export default CharacterModel;
