import type {
  Artwork,
  CareEvent,
  HostProfile,
  NodeHost,
  Relation,
  Room,
  Seed,
} from "@/lib/domain/types";

export type SurvivalScore = {
  score: number;
  label: "critical" | "unstable" | "resilient";
  pulse: string;
  details: {
    totalArtworks: number;
    withCid: number;
    withPermanentCopy: number;
    fragile: number;
    missing: number;
    knownNodes: number;
    activeHosts: number;
    activeRooms: number;
    forkedRooms: number;
    careEvents: number;
    endangeredArtworks: number;
  };
  endangeredArtworkIds: string[];
};

export function calculateSurvivalIndex(input: {
  artworks: Artwork[];
  nodes: NodeHost[];
  seeds?: Seed[];
  hosts?: HostProfile[];
  rooms?: Room[];
  relations?: Relation[];
  events?: CareEvent[];
}): SurvivalScore {
  const {
    artworks,
    nodes,
    seeds = [],
    hosts = [],
    rooms = [],
    relations = [],
    events = [],
  } = input;
  const totalArtworks = artworks.length || 1;
  const withCid = artworks.filter((artwork) => Boolean(artwork.ipfsCid)).length;
  const withPermanentCopy = artworks.filter((artwork) => Boolean(artwork.arweaveTx)).length;
  const fragile = artworks.filter((artwork) => artwork.status === "fragile").length;
  const missing = artworks.filter((artwork) => artwork.status === "missing").length;
  const knownNodes = nodes.length;
  const activeHosts = hosts.length;
  const activeRooms = rooms.filter((room) => room.status === "active").length;
  const forkedRooms = rooms.filter((room) => room.status === "forked").length;
  const careEvents = events.length;
  const relationCountByArtwork = new Map<string, number>();
  const hostCountByArtwork = new Map<string, number>();

  for (const relation of relations) {
    if (relation.fromType === "artwork") {
      relationCountByArtwork.set(
        relation.fromId,
        (relationCountByArtwork.get(relation.fromId) ?? 0) + 1
      );
    }
    if (relation.toType === "artwork") {
      relationCountByArtwork.set(
        relation.toId,
        (relationCountByArtwork.get(relation.toId) ?? 0) + 1
      );
    }
  }

  for (const host of hosts) {
    for (const artworkId of host.hostedArtworkIds) {
      hostCountByArtwork.set(artworkId, (hostCountByArtwork.get(artworkId) ?? 0) + 1);
    }
  }

  const endangeredArtworkIds = artworks
    .filter((artwork) => {
      const hostCount = hostCountByArtwork.get(artwork.id) ?? 0;
      const relationCount = relationCountByArtwork.get(artwork.id) ?? 0;
      const seed = seeds.find((item) => item.artworkId === artwork.id);
      return (
        artwork.status === "fragile" ||
        artwork.status === "missing" ||
        hostCount < 2 ||
        relationCount === 0 ||
        seed?.status === "orphaned" ||
        seed?.status === "ghost"
      );
    })
    .map((artwork) => artwork.id);

  const endangeredArtworks = endangeredArtworkIds.length;

  const cidFactor = (withCid / totalArtworks) * 35;
  const nodeFactor = Math.min(knownNodes + activeHosts, 12) / 12 * 25;
  const permanentFactor = (withPermanentCopy / totalArtworks) * 20;
  const fragilePenalty = (fragile / totalArtworks) * 12;
  const missingPenalty = (missing / totalArtworks) * 18;
  const roomFactor = Math.min(activeRooms + forkedRooms, 8) / 8 * 8;
  const careFactor = Math.min(careEvents + relations.length, 20) / 20 * 12;
  const dangerPenalty = (endangeredArtworks / totalArtworks) * 16;

  const rawScore =
    cidFactor +
    nodeFactor +
    permanentFactor +
    roomFactor +
    careFactor -
    fragilePenalty -
    missingPenalty -
    dangerPenalty +
    18;
  const score = Math.max(0, Math.min(100, Math.round(rawScore)));

  const label = score >= 70 ? "resilient" : score >= 40 ? "unstable" : "critical";
  const pulse = score >= 70 ? "steady" : score >= 40 ? "flickering" : "faint";

  return {
    score,
    label,
    pulse,
    details: {
      totalArtworks: artworks.length,
      withCid,
      withPermanentCopy,
      fragile,
      missing,
      knownNodes,
      activeHosts,
      activeRooms,
      forkedRooms,
      careEvents,
      endangeredArtworks,
    },
    endangeredArtworkIds,
  };
}
