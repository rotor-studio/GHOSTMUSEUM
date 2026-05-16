declare module "create-torrent" {
  type Callback = (error: Error | null, torrent?: Buffer) => void;

  export default function createTorrent(
    input: string,
    options: Record<string, unknown>,
    callback: Callback
  ): void;
}
