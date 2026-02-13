"use client";

import { useState } from "react";
import ProposalView from "@/components/valentines/ProposalView";
import ResponseView from "@/components/valentines/ResponseView";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  const [yesClicked, setYesClicked] = useState(false);

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 overflow-hidden">
      <AnimatePresence mode="wait">
        {!yesClicked ? (
          <motion.div
            key="proposal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full flex items-center justify-center"
          >
            <ProposalView onYesClick={() => setYesClicked(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="response"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full flex items-center justify-center"
          >
            <ResponseView />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
