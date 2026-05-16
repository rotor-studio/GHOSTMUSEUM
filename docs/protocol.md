# Protocol

## Host protocol draft
1. A host clones the repository or receives a signed bundle.
2. The host validates `museum-data/`.
3. The host chooses which storage layers to enable.
4. The host serves the local interface or static export knowingly.
5. The host may report availability back through a future explicit protocol.

## Non-goals
- No silent peer discovery.
- No hidden background replication.
- No automatic upload to IPFS, Arweave or torrent networks.

## Future protocol questions
- How should artwork signatures be stored?
- How should node liveness be reported without leaking unnecessary metadata?
- How should replica verification work across multiple storage backends?
