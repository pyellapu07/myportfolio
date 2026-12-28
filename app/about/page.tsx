"use client";

import { RecruiterProvider } from "@/lib/recruiter-context";
import Header from "@/components/Header";
import About from "@/components/About";
import { Closing } from "@/components/landing/Sections";
import ChatBar from "@/components/ChatBar";
import CustomCursor from "@/components/CustomCursor";

export default function AboutPage() {
  return (
    <RecruiterProvider>
      <CustomCursor />
      <Header initialDark />
      <main id="main" className="bg-[#f4f1ec] pt-16">
        <About />
      </main>
      <Closing />
      <ChatBar />
    </RecruiterProvider>
  );
}
