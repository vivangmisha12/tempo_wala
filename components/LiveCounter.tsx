"use client";

import { useEffect, useState } from "react";

/**
 * Live Viewer Counter — tracks real open tabs using BroadcastChannel + localStorage,
 * then adds a simulated "base" of remote viewers for a realistic live feel.
 */

const STORAGE_KEY = "tempo_live_tab_id";
const ACTIVE_TABS_KEY = "tempo_active_tabs";
const BASE_REMOTE_VIEWERS = 30; // simulated remote viewer base count

function getOrCreateTabId(): string {
  if (typeof window === "undefined") return "";
  let id = sessionStorage.getItem(STORAGE_KEY);
  if (!id) {
    id = `tab_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    sessionStorage.setItem(STORAGE_KEY, id);
  }
  return id;
}

function registerTab(tabId: string) {
  try {
    const raw = localStorage.getItem(ACTIVE_TABS_KEY);
    const tabs: Record<string, number> = raw ? JSON.parse(raw) : {};
    tabs[tabId] = Date.now();
    localStorage.setItem(ACTIVE_TABS_KEY, JSON.stringify(tabs));
  } catch (_) { }
}

function unregisterTab(tabId: string) {
  try {
    const raw = localStorage.getItem(ACTIVE_TABS_KEY);
    const tabs: Record<string, number> = raw ? JSON.parse(raw) : {};
    delete tabs[tabId];
    localStorage.setItem(ACTIVE_TABS_KEY, JSON.stringify(tabs));
  } catch (_) { }
}

function getActiveTabs(): number {
  try {
    const raw = localStorage.getItem(ACTIVE_TABS_KEY);
    const tabs: Record<string, number> = raw ? JSON.parse(raw) : {};
    const now = Date.now();
    // Only count tabs that have heartbeated in the last 12 seconds
    const active = Object.values(tabs).filter((ts) => now - ts < 12000);
    return Math.max(1, active.length);
  } catch (_) {
    return 1;
  }
}

export default function LiveCounter() {
  const [liveCount, setLiveCount] = useState(BASE_REMOTE_VIEWERS + 1);
  const [tabId, setTabId] = useState("");

  useEffect(() => {
    const id = getOrCreateTabId();
    setTabId(id);
    registerTab(id);

    // Drift the base remote viewer count slowly for a realistic live feel
    let remoteBase = BASE_REMOTE_VIEWERS;

    const update = () => {
      registerTab(id); // heartbeat
      const localTabs = getActiveTabs();
      // Slowly drift remote base ±1 every cycle
      const drift = Math.random() > 0.5 ? 1 : -1;
      remoteBase = Math.min(BASE_REMOTE_VIEWERS + 40, Math.max(BASE_REMOTE_VIEWERS - 15, remoteBase + drift));
      setLiveCount(remoteBase + localTabs);
    };

    update();
    const interval = setInterval(update, 4000);

    // Listen to storage changes from other tabs
    const onStorage = (e: StorageEvent) => {
      if (e.key === ACTIVE_TABS_KEY) {
        update();
      }
    };
    window.addEventListener("storage", onStorage);

    // Cleanup on tab close
    const onUnload = () => unregisterTab(id);
    window.addEventListener("beforeunload", onUnload);

    return () => {
      clearInterval(interval);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("beforeunload", onUnload);
      unregisterTab(id);
    };
  }, []);

  return (
    <div className="flex items-center gap-2 rounded-full border border-bone/15 bg-midnight/30 px-4 py-2 backdrop-blur-md">
      {/* Pulsing green live dot */}
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-emerald-400" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
      </span>
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-bone/80">
        <span className="font-bold text-emerald-300 tabular-nums">{liveCount.toLocaleString("en-IN")}</span>
        {" "}
        <span className="text-bone/70">अभी देख रहे हैं</span>
      </span>
    </div>
  );
}
