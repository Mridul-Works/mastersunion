// "Masters" masterclass videos, as on mastersunion.org #masters (video sources
// from the v1 branch's data/home/showcase-core.ts). Thumbnails are copied into
// public/assets/masters/; the videos play from YouTube or the Masters' Union CDN.

export type MasterVideo = {
  title: string;
  tag: string;
  thumb: string;
  kind: "youtube" | "cdn";
  /** YouTube video id, or a full file URL when kind is "cdn". */
  src: string;
};

export const MASTER_VIDEOS: MasterVideo[] = [
  { title: "Strategic HR Management", tag: "Masterclass", thumb: "/assets/masters/strategic-hr.webp", kind: "youtube", src: "cIwcTjcZV7U" },
  { title: "Master the Art of Decision Making", tag: "Masterclass", thumb: "/assets/masters/decision-making.webp", kind: "youtube", src: "rwD1iM4K8gU" },
  { title: "Business Transformation", tag: "Masterclass", thumb: "/assets/masters/business-transformation.webp", kind: "youtube", src: "uQdW8SJuIVY" },
  { title: "Family Business Management", tag: "Master session", thumb: "/assets/masters/family-business.webp", kind: "cdn", src: "https://files.mastersunion.link/uploads/17062025/v1/rajivgupta.mp4" },
  { title: "Mergers and Acquisitions", tag: "Masterclass", thumb: "/assets/masters/mergers-acquisitions.webp", kind: "youtube", src: "ZNbVM5gFiR8" },
  { title: "Social Entrepreneurship", tag: "Masterclass", thumb: "/assets/masters/social-entrepreneurship.webp", kind: "youtube", src: "mvlcxnG-E1g" },
  { title: "Tech in Finance", tag: "Masterclass", thumb: "/assets/masters/tech-in-finance.webp", kind: "youtube", src: "dnHLyNoTkV4" },
  { title: "The Art of Communication", tag: "Masterclass", thumb: "/assets/masters/art-of-communication.webp", kind: "youtube", src: "y-kLTcu8RG0" },
  { title: "Master the Science of Modern Sales", tag: "Masterclass", thumb: "/assets/masters/modern-sales.webp", kind: "youtube", src: "5fof2r7ptTE" },
  { title: "Statistics for Business", tag: "Masterclass", thumb: "/assets/masters/statistics-for-business.webp", kind: "youtube", src: "LfPCEMcm9Ac" },
];
