"use client";

import { useSyncExternalStore } from "react";
import { clients, movements } from "./demo";
import type { Ledger } from "./ledger";

const key = "mi-minimarket:ledger:v1";
const initial: Ledger = { clients, movements };
const subscriptions = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedLedger = initial;

function readLedger() {
  const raw = localStorage.getItem(key);
  if (raw === cachedRaw) return cachedLedger;
  const value: Ledger = raw === null ? initial : JSON.parse(raw);
  if (!Array.isArray(value?.clients) || !Array.isArray(value?.movements)) {
    throw new Error("No se pueden leer los datos guardados en este navegador.");
  }
  cachedRaw = raw;
  cachedLedger = value;
  return value;
}

function getSnapshot() {
  try {
    return readLedger();
  } catch {
    return cachedLedger;
  }
}

function subscribe(listener: () => void) {
  subscriptions.add(listener);
  function changed(event: StorageEvent) {
    if (event.key === key || event.key === null) listener();
  }
  window.addEventListener("storage", changed);
  return () => {
    subscriptions.delete(listener);
    window.removeEventListener("storage", changed);
  };
}

export function useLedger() {
  return useSyncExternalStore(subscribe, getSnapshot, () => initial);
}

export async function saveLedger(change: (current: Ledger) => Ledger) {
  function save() {
    const current = readLedger();
    const next = change(current);
    if (next === current) return;
    const raw = JSON.stringify(next);
    try {
      localStorage.setItem(key, raw);
    } catch {
      throw new Error("No se pudo guardar. Comprueba el almacenamiento del navegador.");
    }
    cachedRaw = raw;
    cachedLedger = next;
    for (const listener of subscriptions) listener();
  }

  if (navigator.locks) await navigator.locks.request(key, save);
  else save();
}
