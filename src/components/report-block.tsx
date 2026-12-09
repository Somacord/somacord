import { blockPerson, reportPerson } from "@/app/(app)/people-actions";
import { copy } from "@/lib/copy";
import { input, secondaryButton } from "@/components/ui";

export function ReportBlock({ targetId, open, name }: { targetId: string; open?: boolean; name?: string }) {
  return (
    <details open={open} className="rounded-2xl border border-border bg-surface px-5 py-1">
      <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold">{name ? `${copy.safety.reportOrBlock}: ${name}` : copy.safety.reportOrBlock}</summary>
      <div className="flex flex-col gap-3 pb-4">
        <p className="text-sm text-muted">{copy.safety.explain}</p>
        <p className="text-sm font-semibold">{copy.safety.emergency}</p>
        <form action={reportPerson.bind(null, targetId)} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-sm font-semibold">
            {copy.safety.reason}
            <select name="reason" className={input}>
              {copy.safety.reasons.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
          <textarea name="details" maxLength={1000} placeholder={copy.safety.details} className={`${input} py-3`} />
          <button type="submit" className={secondaryButton}>{copy.safety.report}</button>
        </form>
        <form action={blockPerson.bind(null, targetId)}>
          <button type="submit" className="min-h-11 text-sm font-semibold text-error">{copy.safety.block}</button>
        </form>
      </div>
    </details>
  );
}
