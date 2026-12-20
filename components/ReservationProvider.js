"use client";

import { createContext, useCallback, useContext, useState } from "react";
import ReservationModal from "./ReservationModal";

const ReservationContext = createContext({ open: () => {} });

export function useReservation() {
  return useContext(ReservationContext);
}

export default function ReservationProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <ReservationContext.Provider value={{ open, close, isOpen }}>
      {children}
      <ReservationModal isOpen={isOpen} onClose={close} />
    </ReservationContext.Provider>
  );
}
