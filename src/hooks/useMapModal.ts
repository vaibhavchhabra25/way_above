import { useState } from "react";
import { TravelPin } from "@/types";

export function useMapModal() {
  const [selectedPin, setSelectedPin] = useState<TravelPin | null>(null);

  const openModal = (pin: TravelPin) => setSelectedPin(pin);
  const closeModal = () => setSelectedPin(null);

  return { selectedPin, openModal, closeModal };
}
