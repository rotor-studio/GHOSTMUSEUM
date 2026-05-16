export type ReplicationTarget = {
  artworkId: string;
  localPath: string;
};

export type ConnectorResult = {
  ok: boolean;
  message: string;
  reference?: string;
};

export interface DistributedStorageConnector {
  readonly name: string;
  readonly capabilities: string[];
  status(): Promise<ConnectorResult>;
}

export interface IpfsConnector extends DistributedStorageConnector {
  add(target: ReplicationTarget): Promise<ConnectorResult>;
  pin(cid: string): Promise<ConnectorResult>;
}

export interface TorrentConnector extends DistributedStorageConnector {
  exportTorrent(target: ReplicationTarget): Promise<ConnectorResult>;
}

export interface PermanentStorageConnector extends DistributedStorageConnector {
  archive(target: ReplicationTarget): Promise<ConnectorResult>;
}
