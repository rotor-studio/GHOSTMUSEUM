import type { ConnectorResult, IpfsConnector, ReplicationTarget } from "@/lib/connectors/types";

function pending(message: string, reference?: string): ConnectorResult {
  return { ok: false, message, reference };
}

export const ipfsConnector: IpfsConnector = {
  name: "ipfs",
  capabilities: ["add", "pin", "status"],
  async status() {
    return pending("IPFS connector stub. Configure IPFS_API_URL before integrating a real gateway.");
  },
  async add(target: ReplicationTarget) {
    return pending(`Stub only: add ${target.artworkId} from ${target.localPath}.`);
  },
  async pin(cid: string) {
    return pending(`Stub only: pin ${cid}.`, cid);
  },
};
