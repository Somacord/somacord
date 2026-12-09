"use client";

import { useState, useTransition } from "react";
import { copy } from "@/lib/copy";
import { searchVenues, shareActivity } from "../actions";

type Venue = { id: string; name: string; neighborhood: string | null };

const times = [
  { minutes: 0, label: copy.share.now },
  { minutes: 30, label: copy.share.in30 },
  { minutes: 60, label: copy.share.in60 },
];

const field = "min-h-12 w-full rounded-xl border border-slate/40 bg-surface px-4";
const primary = "min-h-14 w-full rounded-xl bg-blue-strong text-lg font-semibold text-white disabled:opacity-60";
const chip = (on: boolean) =>
  `min-h-11 rounded-xl border px-4 ${on ? "border-blue-strong bg-blue-strong text-white" : "border-slate/40 bg-surface"}`;

export function ShareForm({ maxTitle }: { maxTitle: number }) {
  const [title, setTitle] = useState("");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Venue[] | null>(null);
  const [venue, setVenue] = useState<Venue | null>(null);
  const [minutes, setMinutes] = useState(0);
  const [previewing, setPreviewing] = useState(false);
  const [failed, setFailed] = useState(false);
  const [pending, start] = useTransition();

  const find = () => start(async () => setResults(await searchVenues(query)));
  const share = () =>
    start(async () => {
      // Success redirects to the new activity; only failures return here.
      const result = await shareActivity({ title, venueId: venue!.id, inMinutes: minutes });
      if (result && !result.ok) setFailed(true);
    });

  if (previewing && venue) {
    return (
      <div className="flex flex-col gap-4">
        <p className="text-muted">{copy.share.previewTitle}</p>
        <div className="rounded-2xl bg-surface p-5">
          <p className="text-lg font-semibold">{title}</p>
          <p className="text-muted">{times.find((t) => t.minutes === minutes)?.label}</p>
          <p className="text-muted">{[venue.name, venue.neighborhood].filter(Boolean).join(" · ")}</p>
        </div>
        {failed && <p role="alert" className="text-error">{copy.share.failed}</p>}
        <button type="button" onClick={share} disabled={pending} className={primary}>{copy.share.primaryAction}</button>
        <button type="button" onClick={() => setPreviewing(false)} className="min-h-11 font-semibold">{copy.share.edit}</button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="title" className="font-semibold">{copy.share.prompt}</label>
        <input id="title" value={title} maxLength={maxTitle} placeholder={copy.share.placeholder} onChange={(e) => setTitle(e.target.value)} className={field} />
        <div className="flex flex-wrap gap-2">
          {copy.share.suggestions.map((s) => (
            <button key={s} type="button" onClick={() => setTitle(s)} className={chip(title === s)}>{s}</button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="venue" className="font-semibold">{copy.share.placeLabel}</label>
        <form action={find} className="flex gap-2">
          <input id="venue" value={query} placeholder={copy.share.venueSearch} onChange={(e) => setQuery(e.target.value)} className={field} />
          <button type="submit" disabled={pending} className={chip(false)}>{copy.share.find}</button>
        </form>
        {results?.length === 0 && <p className="text-muted">{copy.states.noVenueResults}</p>}
        {results?.map((v) => (
          <button key={v.id} type="button" aria-pressed={venue?.id === v.id} onClick={() => setVenue(v)} className={`${chip(venue?.id === v.id)} py-2 text-left`}>
            {[v.name, v.neighborhood].filter(Boolean).join(" · ")}
          </button>
        ))}
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 font-semibold">{copy.share.timeLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {times.map((t) => (
            <button key={t.minutes} type="button" aria-pressed={minutes === t.minutes} onClick={() => setMinutes(t.minutes)} className={chip(minutes === t.minutes)}>{t.label}</button>
          ))}
        </div>
      </fieldset>

      <button type="button" disabled={!title.trim() || !venue} onClick={() => { setFailed(false); setPreviewing(true); }} className={primary}>
        {copy.share.preview}
      </button>
    </div>
  );
}
