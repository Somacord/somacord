import { TextPage } from "@/components/text-page";
import { copy } from "@/lib/copy";

export default function RulesPage() {
  return <TextPage title={copy.legal.rulesTitle} items={copy.legal.rules} />;
}
