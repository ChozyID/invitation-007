import { useSyncExternalStore } from "react";
import { wedding } from "@/data/wedding";

export const GUEST_PARAM = "invite";

const noopSubscribe = () => () => {};

function readGuestName() {
  const raw = new URLSearchParams(window.location.search).get(GUEST_PARAM);
  const name = raw?.replace(/\s+/g, " ").trim().slice(0, 50);
  return name || wedding.guest.fallbackName;
}

export function useGuestName() {
  return useSyncExternalStore(
    noopSubscribe,
    readGuestName,
    () => wedding.guest.fallbackName,
  );
}
