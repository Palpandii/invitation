import { useState } from "react";

// Reads the guest name from a personalised link: ?to=Ramesh%20Family
// Only letters, numbers, spaces and . & ' - are kept, max 60 characters.
export const readGuest = () => {
  try {
    const raw = new URLSearchParams(window.location.search).get("to") || "";
    const clean = raw.replace(/[^\p{L}\p{M}\p{N} .&'-]/gu, "").replace(/\s+/g, " ").trim();
    return clean.slice(0, 60);
  } catch (e) {
    return "";
  }
};

export function useGuest() {
  const [guest] = useState(readGuest);
  return guest;
}