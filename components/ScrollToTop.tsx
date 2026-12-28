"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  // The homepage signs off with its own Back to top, and its chat bar sits here.
  const path = usePathname() ?? "";
  const home = path === "/" || path.startsWith("/lab");

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) return;
      // Case studies end on their own Next case card, which this pill would cover.
      if (document.querySelector("[data-case-shell]")) return setVisible(false);
      setVisible(scrolled / total >= 0.9);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && !home && (
        <motion.div
          key="scroll-to-top"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0  }}
          exit={{    opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 340, damping: 28 }}
          className="fixed bottom-6 right-6 z-[9999] flex items-center gap-3 rounded-full border border-black/10 bg-[#f4f1ec]/90 py-1.5 pl-4 pr-1.5 backdrop-blur-md"
          style={{
            boxShadow: "0 4px 20px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06)",
          }}
        >
          {/* Left label */}
          <span className="text-[12px] font-light text-black/55 whitespace-nowrap select-none">
            You&apos;ve made it to the end
          </span>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            aria-label="Jump to top"
            className="rounded-full px-3 py-1.5 text-[12px] font-normal text-white whitespace-nowrap transition-all duration-150 hover:brightness-110 active:scale-95"
            style={{ backgroundColor: "#141216" }}
          >
            Jump to Top
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
