import "server-only";

import { resolveSite } from "@/lib/tenant";
import type { ResolvedSite } from "@/types/school";

/** Replace this mock boundary with the future CMS/API client; UI stays unchanged. */
export async function getSiteContent(
  host: string | null,
  tenant?: string | null,
): Promise<ResolvedSite> {
  return resolveSite(host, tenant);
}
