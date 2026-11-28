import { useSyncExternalStore } from "react";
import { wedding } from "@/data/wedding";

/** Parameter URL standar semua template Chozy: /?invite=Budi+Santoso */
export const GUEST_PARAM = "invite";

const noopSubscribe = () => () => {};

function readGuestName() {
  const raw = new URLSearchParams(window.location.search).get(GUEST_PARAM);
  const name = raw?.replace(/\s+/g, " ").trim().slice(0, 50);
  return name || wedding.guest.fallbackName;
}

/**
 * Nama tamu dari URL; jika kosong memakai `wedding.guest.fallbackName`.
 * Aman untuk static export (tidak ada hydration mismatch).
 */
export function useGuestName() {
  return useSyncExternalStore(
    noopSubscribe,
    readGuestName,
    () => wedding.guest.fallbackName,
  );
}
