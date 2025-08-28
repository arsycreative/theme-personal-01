"use client";
import { useEffect } from "react";

export default function SmoothScroll({ children }) {
  useEffect(() => {
    // Enhanced smooth scrolling with CSS
    const style = document.createElement("style");
    style.textContent = `
      html {
        scroll-behavior: smooth;
        scroll-padding-top: 80px;
      }
      
      /* Custom scrollbar */
      ::-webkit-scrollbar {
        width: 8px;
      }
      
      ::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.1);
      }
      
      ::-webkit-scrollbar-thumb {
        background: linear-gradient(135deg, #8b5cf6, #ec4899);
        border-radius: 4px;
      }
      
      ::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(135deg, #7c3aed, #db2777);
      }
      
      /* Smooth transitions for all elements */
      * {
        transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
        transition-timing-function: cubic-bezier(0.25, 0.4, 0.25, 1);
        transition-duration: 200ms;
      }
    `;

    document.head.appendChild(style);

    // Enhanced scroll behavior for anchor links
    const handleClick = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (target) {
        const href = target.getAttribute("href");
        if (href && href.startsWith("#")) {
          e.preventDefault();
          const elementId = href.substring(1);
          const element = document.getElementById(elementId);

          if (element) {
            const headerHeight = 80;
            const elementPosition =
              element.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - headerHeight;

            window.scrollTo({
              top: offsetPosition,
              behavior: "smooth",
            });
          }
        }
      }
    };

    document.addEventListener("click", handleClick);

    return () => {
      document.head.removeChild(style);
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return children;
}
