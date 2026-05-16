import type { DistributedStorageConnector } from "@/lib/connectors/types";

export const pinningConnector: DistributedStorageConnector = {
  name: "pinning-service",
  capabilities: ["pin", "unpin", "status"],
  async status() {
    return {
      ok: false,
      message: "Pinning connector stub. Add service credentials in .env before enabling remote pin workflows.",
    };
  },
};
