"use client";

import { useState, useTransition } from "react";
import { clearArea, dismissLocationPrompt, saveCoarseCell, setAreaByPlace, setLocationEnabled, setNearbyRadius } from "@/actions/location";
import { CELL_PRECISION, coarsenGeohash, encodeGeohash } from "@/lib/geohash";
import { RADIUS_OPTIONS } from "@/lib/nearby";

function readCoarseCell() {
  return new Promise<string>((resolve, reject) => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      reject(new Error("unsupported"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const cell = coarsenGeohash(encodeGeohash(position.coords.latitude, position.coords.longitude, CELL_PRECISION));
        if (!cell) reject(new Error("coarse"));
        else resolve(cell);
      },
      () => reject(new Error("denied")),
      { enableHighAccuracy: false, maximumAge: 300_000, timeout: 10_000 },
    );
  });
}

export function DeviceAreaButton({ returnTo }: { returnTo: "home" | "profile" }) {
  const [pending, start] = useTransition();
  const [problem, setProblem] = useState(false);

  function useDevice() {
    setProblem(false);
    start(async () => {
      try {
        const cell = await readCoarseCell();
        const formData = new FormData();
        formData.set("cell", cell);
        formData.set("return", returnTo);
        await saveCoarseCell(formData);
      } catch {
        setProblem(true);
      }
    });
  }

  return (
    <div>
      <button type="button" onClick={useDevice} disabled={pending} className="h-10 rounded-full bg-[#1C1C1E] px-4 text-[15px] text-white disabled:opacity-60">
        {pending ? "Saving a coarse area…" : "Use this device once"}
      </button>
      {problem ? <p className="mt-2 text-[13px] text-[#6E6E73]">This device didn’t share a location. A city or ZIP works too.</p> : null}
    </div>
  );
}

export function PlaceAreaForm({ returnTo }: { returnTo: "home" | "profile" }) {
  return (
    <form action={setAreaByPlace} className="grid gap-2">
      <input type="hidden" name="return" value={returnTo} />
      <label className="text-[13px] text-[#5C5348]" htmlFor={`place-${returnTo}`}>
        Or set an area by city or ZIP. We keep a coarse cell, not the name.
      </label>
      <div className="flex gap-2">
        <input
          id={`place-${returnTo}`}
          name="place"
          maxLength={80}
          placeholder="City or ZIP"
          className="h-10 min-w-0 flex-1 rounded-[12px] bg-white px-3 text-[15px]"
        />
        <button type="submit" className="h-10 shrink-0 rounded-full bg-white px-3 text-[15px] text-[#1C1C1E]">
          Set area
        </button>
      </div>
    </form>
  );
}

export function LocationOptIn({ placeError = false }: { placeError?: boolean }) {
  return (
    <section className="rounded-[22px] bg-[#E9D8BE] px-4 py-4" aria-label="Location">
      <p className="text-[11px] font-semibold tracking-[0.16em] text-[#7A5B32]">NEAR YOU</p>
      <h2 className="library-quote mt-1 text-[32px] leading-none text-[#1C1C1E]">A quiet area</h2>
      <p className="mt-2 text-[15px] leading-snug text-[#1C1C1E]">
        See people near you who may be going through the same thing. We never show your exact location.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <DeviceAreaButton returnTo="home" />
        <form action={dismissLocationPrompt}>
          <button type="submit" className="text-[15px] text-[#6B4E2E]">Not now</button>
        </form>
      </div>
      <div className="mt-3">
        <PlaceAreaForm returnTo="home" />
      </div>
      {placeError ? <p className="mt-2 text-[13px] text-[#6E6E73]">We don’t know that place yet. Try a city or a ZIP code.</p> : null}
    </section>
  );
}

export function LocationSettings({
  enabled,
  hasArea,
  radius,
  notice,
}: {
  enabled: boolean;
  hasArea: boolean;
  radius: number;
  notice?: string | null;
}) {
  return (
    <section id="settings" className="grid scroll-mt-16 gap-3">
      <div className="rounded-[22px] bg-[#E9D8BE] px-4 py-4">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#7A5B32]">SETTINGS</p>
        <h2 className="library-quote mt-1 text-[32px] leading-none text-[#1C1C1E]">Location</h2>
        <p className="mt-2 text-[15px] leading-snug text-[#1C1C1E]">
          See people near you who may be going through the same thing. We never show your exact location.
        </p>
      </div>
      <div className="grid gap-4 rounded-[22px] bg-white p-4">
        {notice === "place" ? <p className="text-[15px] text-[#6E6E73]">We don’t know that place yet. Try a city or a ZIP code.</p> : null}
        {notice === "area" ? <p className="text-[15px] text-[#6E6E73]">Set a coarse area before turning location on.</p> : null}
        {hasArea ? (
          <p className="text-[15px] leading-snug text-[#1C1C1E]">
            {enabled
              ? "A coarse area is saved. Other people only ever see the word Nearby."
              : "Location is off. Near you is hidden, and your notes stay out of other people’s Near you sections. The coarse area stays saved until you clear it."}
          </p>
        ) : (
          <p className="text-[15px] leading-snug text-[#1C1C1E]">No area is saved.</p>
        )}
        <DeviceAreaButton returnTo="profile" />
        <PlaceAreaForm returnTo="profile" />
        {hasArea ? (
          <form action={setLocationEnabled}>
            <input type="hidden" name="enabled" value={enabled ? "0" : "1"} />
            <button type="submit" className="text-[15px] text-[#007AFF]">
              {enabled ? "Turn location off" : "Turn location on"}
            </button>
          </form>
        ) : null}
        {hasArea ? (
          <form action={setNearbyRadius} className="flex flex-wrap items-center gap-2">
            <label className="text-[13px] text-[#6C6C70]" htmlFor="radius">How far to look</label>
            <select id="radius" name="radius" defaultValue={String(radius)} className="h-10 rounded-[12px] bg-[#F2F2F7] px-2 text-[15px]">
              {RADIUS_OPTIONS.map((miles) => (
                <option key={miles} value={miles}>{miles} miles</option>
              ))}
            </select>
            <button type="submit" className="text-[15px] text-[#007AFF]">Save</button>
          </form>
        ) : null}
        {hasArea ? <p className="text-[13px] leading-snug text-[#8E8E93]">The radius is only used to choose coarse cells. Distances are never shown.</p> : null}
        {hasArea ? (
          <form action={clearArea}>
            <button type="submit" className="text-[15px] text-[#8E8E93]">Clear area</button>
            <p className="mt-1 text-[13px] leading-snug text-[#8E8E93]">Clears the coarse cell and takes your notes out of Near you.</p>
          </form>
        ) : null}
      </div>
    </section>
  );
}
