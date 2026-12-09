import { TextPage } from "@/components/text-page";
import { copy } from "@/lib/copy";

export default function PrivacyPage() {
  return <TextPage title={copy.legal.privacyTitle} items={copy.legal.privacy} />;
}
