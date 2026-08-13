"use client";

import React, { createContext, useContext, useState } from "react";
import VIPWaitlistModal from "@/components/VIPWaitlistModal";

export type WaitlistFlavor = "mocha" | "hazelnut" | "both";

interface WaitlistContextValue {
  openWaitlist: (flavor?: WaitlistFlavor) => void;
}

const WaitlistContext = createContext<WaitlistContextValue | null>(null);

export function WaitlistProvider({ children }: { children: React.ReactNode }) {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const [selectedFlavor, setSelectedFlavor] = useState<WaitlistFlavor>("both");

  const openWaitlist = (flavor: WaitlistFlavor = "both") => {
    setSelectedFlavor(flavor);
    setIsWaitlistOpen(true);
  };

  return (
    <WaitlistContext.Provider value={{ openWaitlist }}>
      {children}
      <VIPWaitlistModal
        key={`${isWaitlistOpen}-${selectedFlavor}`}
        isOpen={isWaitlistOpen}
        onClose={() => setIsWaitlistOpen(false)}
        defaultFlavor={selectedFlavor}
      />
    </WaitlistContext.Provider>
  );
}

export function useWaitlist() {
  return useContext(WaitlistContext)?.openWaitlist ?? (() => undefined);
}
