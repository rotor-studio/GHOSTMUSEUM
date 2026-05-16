import type {
  ConnectorResult,
  PermanentStorageConnector,
  ReplicationTarget,
} from "@/lib/connectors/types";

function pending(message: string): ConnectorResult {
  return { ok: false, message };
}

export const permanentLayerConnector: PermanentStorageConnector = {
  name: "permanent-layer",
  capabilities: ["archive", "status"],
  async status() {
    return pending("Permanent layer stub. Connect Arweave or another archival backend after wallet handling is defined.");
  },
  async archive(target: ReplicationTarget) {
    return pending(`Stub only: archive ${target.artworkId} from ${target.localPath}.`);
  },
};
