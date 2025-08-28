import React, { useEffect, useRef } from "react";
import { FaStar } from "react-icons/fa"; // star icon

export default function NewsTicker() {
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const animationFrameId = useRef(null);
  const scrollLeftRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;

    if (!container || !content) return;

    const contentWidth = content.offsetWidth;
    const speed = 1; // Adjust speed here

    const step = () => {
      scrollLeftRef.current += speed;

      if (scrollLeftRef.current >= contentWidth) {
        scrollLeftRef.current = 0;
      }

      container.scrollLeft = scrollLeftRef.current;

      animationFrameId.current = requestAnimationFrame(step);
    };

    animationFrameId.current = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationFrameId.current);
  }, []);

  const headlines = [
    "Theme Switching",
    "Component-Based Architecture",
    "Language Toggle",
    "Hooks",
    "useState",
    "useEffect",
    "Context API",
    "Redux",
    "Redux Toolkit",
    "Next.js SSR",
    "Static Generation",
    "Dynamic Routing",
    "API Routes",
    "Server Components",
    "React Query",
    "React Router",
    "Code Splitting",
    "Lazy Loading",
    "Custom Hooks",
    "Error Boundaries",
    "Prop Drilling",
    "State Management",
    "CSS Modules",
    "Styled Components",
    "Tailwind CSS",
    "TypeScript",
    "React Testing Library",
    "Jest",
    "Formik",
    "React Hook Form",
  ];

  const duplicatedHeadlines = [...headlines, ...headlines];

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        overflowX: "hidden",
        whiteSpace: "nowrap",
        backgroundColor: "blue",
        userSelect: "none",
        height: "50px",
        display: "flex",
        alignItems: "center",
        paddingLeft: "10px",
        fontWeight: "600",
        fontSize: "1rem",
        color: "white",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        zIndex: 1000,
      }}
    >
      <div ref={contentRef} style={{ display: "inline-flex" }}>
        {duplicatedHeadlines.map((headline, idx) => (
          <div
            key={idx}
            style={{
              paddingRight: "50px",
              whiteSpace: "nowrap",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <FaStar color="yellow" /> {headline}
          </div>
        ))}
      </div>
    </div>
  );
}
