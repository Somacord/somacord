import Link from "next/link";
import { copy } from "@/lib/copy";

export function TextPage({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-4 px-4 py-10">
      <Link href="/" className="font-semibold text-blue-strong">{copy.brand.name}</Link>
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-sm text-muted">{copy.legal.draft}</p>
      <ul className="flex list-disc flex-col gap-3 pl-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </main>
  );
}
