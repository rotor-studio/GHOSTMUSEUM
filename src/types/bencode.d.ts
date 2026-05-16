declare module "bencode" {
  const bencode: {
    encode(value: unknown): Buffer;
    decode(buffer: Uint8Array | Buffer | string): unknown;
  };

  export default bencode;
}
