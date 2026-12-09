"use client";

import { useState, useTransition } from "react";
import { copy } from "@/lib/copy";
import { card, input as field, pill as chip, primaryButton as primary } from "@/components/ui";
import { searchVenues, shareActivity } from "../actions";

type Venue = { id: string; name: string; neighborhood: string | null };

const times = [
  { minutes: 0, label: copy.share.now },
  { minutes: 30, label: copy.share.in30 },
  { minutes: 60, label: copy.share.in60 },
];

export function ShareForm({ maxNote }: { maxNote: number }) {
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Venue[] | null>(null);
  const [venue, setVenue] = useState<Venue | null>(null);
  const [minutes, setMinutes] = useState(0);
  const [group, setGroup] = useState(false);
  const [previewing, setPreviewing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const find = () => start(async () => setResults(await searchVenues(query)));
  const share = () =>
    start(async () => {
      // Success redirects to the new activity; only failures return here.
      const result = await shareActivity({ title, note, venueId: venue!.id, inMinutes: minutes, group });
      if (result && !result.ok) setError(result.quiet ? copy.share.quietHours : copy.share.failed);
    });

  if (previewing && venue) {
    return (
      <div className="flex flex-col gap-4">
        <p className="text-muted">{copy.share.previewTitle}</p>
        <div className={card}>
          <p className="text-lg font-semibold">{title}</p>
          {note && <p className="break-words">{note}</p>}
          <p className="text-muted">{times.find((t) => t.minutes === minutes)?.label}</p>
          <p className="text-muted">{group ? copy.share.group : copy.share.single}</p>
          <p className="text-muted">{[venue.name, venue.neighborhood].filter(Boolean).join(" · ")}</p>
        </div>
        {error && <p role="alert" className="text-error">{error}</p>}
        <button type="button" onClick={share} disabled={pending} className={primary}>{copy.share.primaryAction}</button>
        <button type="button" onClick={() => setPreviewing(false)} className="min-h-11 font-semibold">{copy.share.edit}</button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="rounded-xl border border-l-4 border-border border-l-blue bg-surface px-4 py-3 text-sm text-muted">{copy.share.publicOnly}</p>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 font-semibold">{copy.share.prompt}</legend>
        <div className="grid grid-cols-2 gap-2">
          {copy.share.tags.map((tag) => (
            <button key={tag} type="button" aria-pressed={title === tag} onClick={() => setTitle(tag)} className={`min-h-14 rounded-2xl border-2 px-3 text-left text-sm font-semibold ${title === tag ? "border-blue-strong bg-white" : "border-border bg-surface"}`}>{tag}</button>
          ))}
        </div>
        <label htmlFor="activity-note" className="mt-2 text-muted">{copy.share.noteLabel}</label>
        <input id="activity-note" value={note} maxLength={maxNote} onChange={(e) => setNote(e.target.value)} className={field} />
      </fieldset>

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
        <legend className="mb-2 font-semibold">{copy.share.sizeLabel}</legend>
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={!group} onClick={() => setGroup(false)} className={chip(!group)}>{copy.share.single}</button>
          <button type="button" aria-pressed={group} onClick={() => setGroup(true)} className={chip(group)}>{copy.share.group}</button>
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 font-semibold">{copy.share.timeLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {times.map((t) => (
            <button key={t.minutes} type="button" aria-pressed={minutes === t.minutes} onClick={() => setMinutes(t.minutes)} className={chip(minutes === t.minutes)}>{t.label}</button>
          ))}
        </div>
      </fieldset>

      <button type="button" disabled={!title || !venue} onClick={() => { setError(null); setPreviewing(true); }} className={primary}>
        {copy.share.preview}
      </button>
    </div>
  );
}
