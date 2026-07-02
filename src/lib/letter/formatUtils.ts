import type { JenisLampiran, Language } from "@/types";
import { LAMPIRAN_LABEL } from "@/constants/personal";

export function formatLampiran(items: JenisLampiran[], lang: Language): string {
  return items.map((item) => LAMPIRAN_LABEL[item][lang]).join(", ");
}
