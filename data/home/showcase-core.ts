export type LogoGroup = {
  label: string;
  logos: string[];
};

export type ShowcaseSection = {
  id: string;
  eyebrow: string;
  title: string;
  titleItalic: string;
  lede: string;
  bg: string;
  cta?: { label: string; to: string };
  download?: { label: string; href: string; widgetId?: string };
  stats: { value: string; label: string }[];
};

export type ScholarVideo = {
  thumb: string;
  src: string;
  kind: "youtube" | "cdn";
  title: string;
  meta: string;
};

export type InternationalLocation = {
  id: string;
  name: string;
  region: string;
  status: "established" | "new";
  lat: number;
  lng: number;
  label: string;
  nudge?: [number, number];
  offers?: { count: number; mode: string };
};

export const podcastStillImage =
  "/__l5e/assets-v1/47841b77-4d35-4eb5-9af4-c3bf058c72ba/career-outcomes-founders.webp";
export const studioStillImage =
  "/__l5e/assets-v1/7d0e6423-61b6-4d80-a31e-963f2745a9b2/entrepreneurship-students.webp";
export const studentLifeImage =
  "/__l5e/assets-v1/dad964f3-a0d6-4ce1-a7ba-efa74a3a7564/learning-beyond-classroom.webp";
export const hiveSchoolLogo = "/__l5e/assets-v1/014d6a19-675c-4be5-84bf-42444bb4f257/HiveSchool.png";
export const nexeraHealthLogo =
  "/__l5e/assets-v1/c43807dd-c6fe-403e-82ba-451c012ce799/NexeraHealth.webp";
export const memoTagLogo = "/__l5e/assets-v1/98ad696f-6679-402a-b72d-3d499c1da684/MemoTag.webp";
export const bullspreeLogo = "/__l5e/assets-v1/babb1d30-39ac-4007-8d33-cb379a267022/Bullspree.png";
export const eightNetworkPhotoUrl = "/assets/eight-widget-reframed-Cwe3daOp.jpg";
export const seedsAiPhoto = "/__l5e/assets-v1/dd9eb7e7-7cd0-4239-85b8-b5b6ca34e0f8/seedsai.webp";
export const woodysPhoto = "/__l5e/assets-v1/06fb417d-5d57-478e-a342-10778b2ea35f/woodys.webp";
export const placementReportUrl =
  "/__l5e/assets-v1/ec5255be-707a-499a-8ea8-65c9631f6359/pg-tbm-placement-2026.pdf";

export const logoGroupsTech: LogoGroup[] = [
  {
    label: "Consulting",
    logos: [
      "/__l5e/assets-v1/35962857-de5e-456e-a6b4-b46ca6cc7430/McKinsey.png",
      "/__l5e/assets-v1/8238ebcc-4fa6-4b2a-b172-ed4ce355fa18/Bain.png",
      "/__l5e/assets-v1/5f3fe35e-dd18-41ac-989a-41e4d26acc39/BCG.png",
      "/__l5e/assets-v1/a5e5471b-34af-4d74-b1c8-1c9a7c8e3dee/Accenture.png",
      "/__l5e/assets-v1/01b8c581-0592-4e64-86ff-e4a04b4dfa57/Deloitte.png",
      "/__l5e/assets-v1/642c2fec-92b4-4e7d-bb03-ffbcb6d9ad2b/EY.png",
      "/__l5e/assets-v1/cc1ab4d3-ddfe-4434-8043-6647a0d03269/PWC.png",
      "/__l5e/assets-v1/fcf99bb1-ea31-40b8-82f7-ee568b6db099/Kearney.png",
      "/__l5e/assets-v1/25313515-ec35-4fcb-aaeb-dd8201657555/OliverWyman.png",
    ],
  },
  {
    label: "Large Tech",
    logos: [
      "/__l5e/assets-v1/572edf8e-80e3-4ca1-bde3-5e4fd984c23c/Google.png",
      "/__l5e/assets-v1/ca9e0f8f-adb7-4fa7-ad1a-2bb3e2532d31/Meta.png",
      "/__l5e/assets-v1/9fabfba5-9afb-4ca6-ad9b-79c984c5ca03/Microsoft.png",
      "/__l5e/assets-v1/6d9c9465-fb16-4e48-9ef0-9356ae9a5a15/Youtube.png",
      "/__l5e/assets-v1/aa06a274-783c-4d47-a7b2-946c1c508b90/Servicenow.png",
    ],
  },
  {
    label: "Consumer Tech",
    logos: [
      "/__l5e/assets-v1/a11faff4-6813-4e21-b3d2-6858384b9f73/Flipkart.png",
      "/__l5e/assets-v1/438f972a-e584-4b88-b6ac-4e835bca07a5/Zomato.png",
      "/__l5e/assets-v1/06928505-cf2a-4504-b6ec-e740098f70b6/Zepto.png",
      "/__l5e/assets-v1/37ed71f4-e409-4652-9fa8-fec74f28f01b/Unacademy.png",
      "/__l5e/assets-v1/5b7cdd1c-11ff-413c-920c-b35fcf521bee/PhysicsWallah.png",
      "/__l5e/assets-v1/4c3017ac-62c3-4cd8-9f9f-206172cc1d0a/MamaEarth.png",
    ],
  },
  {
    label: "BFSI",
    logos: [
      "/__l5e/assets-v1/a45ff08a-00fc-49a8-96a9-1d4193e449cd/ICICI.png",
      "/__l5e/assets-v1/88e455fa-c7f3-4182-b6e7-8f8f9e578d74/HSBC.png",
      "/__l5e/assets-v1/e0bffec4-ae0a-47f5-a3d2-7cae96032772/CITI.png",
      "/__l5e/assets-v1/f8bd3151-5dd0-45de-a66d-fc4523134471/AmericanExpress.png",
      "/__l5e/assets-v1/e440d217-5270-4740-87bd-44b453aa940f/Razorpay.png",
      "/__l5e/assets-v1/c02c1e87-1282-492e-b929-f42b5467ba0d/PineLabs.png",
      "/__l5e/assets-v1/1ac3c2bb-3d43-4d12-afab-d7bec7751240/Cred.png",
    ],
  },
  {
    label: "Venture Capital",
    logos: [
      "/__l5e/assets-v1/9c4fe6e7-e584-4ee7-b9a1-9cdde772b951/GoodCapital.png",
      "/__l5e/assets-v1/ef395b6b-887c-478d-8b1f-4e8f34f8e3e3/Waterbridge.png",
      "/__l5e/assets-v1/13f838a4-e2b1-436b-8127-4968390f69fb/Antler.png",
      "/__l5e/assets-v1/6fd4d5ee-4d88-4661-92c3-208fa0b26c89/StrideVentures.png",
      "/__l5e/assets-v1/18e0cda1-e41c-4964-af92-6d36db8655a8/IPV.png",
    ],
  },
  {
    label: "Emerging Tech",
    logos: [
      "/__l5e/assets-v1/7ef101a8-4cbb-4440-8c8c-84694eea2109/Kapture.png",
      "/__l5e/assets-v1/8807e986-1d34-4e93-84e7-c4841b9e1cf5/Twyn.png",
      "/__l5e/assets-v1/44ab11e8-2cfc-4899-b52b-41c82701d766/Webengage.png",
      "/__l5e/assets-v1/7ccdec04-5031-4c12-92f1-a321a5b561a9/Zycus.png",
      "/__l5e/assets-v1/c461c1e2-c89a-4c54-93e8-9a3eb3640295/Mindtickle.png",
    ],
  },
];

export const logoGroupsConsumer: LogoGroup[] = [
  {
    label: "Food & Beverage",
    logos: [
      "/__l5e/assets-v1/df704c1b-544b-43aa-90df-d8313de72329/BlueBrew.webp",
      "/__l5e/assets-v1/311e964d-355f-4f28-965b-efb084975734/EatAtlas.png",
      "/__l5e/assets-v1/22823457-09ab-4d95-8e0d-2d3e56d1b8e0/FlourishFoods.png",
      "/__l5e/assets-v1/d4e6839f-cb86-433e-9f28-41fcbaf6bf60/Moms.png",
      "/__l5e/assets-v1/43534813-174d-4ab9-a04c-0dd7d9f56c9e/WoodysPizzeria.png",
      "/__l5e/assets-v1/6c9073e3-da6f-4278-b159-55df03ade4bb/BeyondVeda.png",
      "/__l5e/assets-v1/b998cf6b-91ff-47e0-baec-c7873af0355a/Saaha.png",
      "/__l5e/assets-v1/d8357b83-dd21-4faa-87f5-8a1dad9088bd/JustMyRoots.png",
      "/__l5e/assets-v1/15cab4f3-94c4-4897-9af4-6421e7a046a6/Banaroma.webp",
      "/__l5e/assets-v1/f8d5af25-26b3-4a08-b290-8ef712b8ff9b/Vinyasa.png",
    ],
  },
  {
    label: "Consumer Brands",
    logos: [
      "/__l5e/assets-v1/8791f408-0949-4a19-9ffd-0637e813fae0/Bambaii.png",
      "/__l5e/assets-v1/b6c54f19-c3dd-447b-b23d-42bb891410d0/Kaze.png",
      "/__l5e/assets-v1/1d90912b-708e-4feb-bf36-19664d70f3f8/Lexis.png",
      "/__l5e/assets-v1/b95df5b8-ff4f-4262-8d28-acc61e3d4d83/Monarque.png",
      "/__l5e/assets-v1/ef3156ad-f3c7-44da-ad86-bf35b494499b/Nivara.png",
      "/__l5e/assets-v1/2a642638-b120-4419-865c-76db75ee4e8a/FNOR.png",
      "/__l5e/assets-v1/444b81ea-244b-45ad-b2c7-2348c2e9bc0a/TrueBrandsIndia.png",
      "/__l5e/assets-v1/f86854df-240f-47b6-ae13-e0829d4af0c6/Guardex.png",
      "/__l5e/assets-v1/45577478-53ed-4aee-9a29-13890ef0f970/Shrnm.png",
      "/__l5e/assets-v1/99e29b40-44c3-4a01-8478-a302ac3fb965/Yango.png",
    ],
  },
  {
    label: "Tech & Platforms",
    logos: [
      "/__l5e/assets-v1/a48dc96e-ced3-45ec-82db-5b70d7eb48c4/Offlyn.png",
      "/__l5e/assets-v1/14c154f7-a67d-4fef-88b2-eb28306d506c/Playsuper.png",
      "/__l5e/assets-v1/1ed55115-9c04-4118-b797-3e48b7207508/SeedsAI.png",
      "/__l5e/assets-v1/1e5451dc-bbeb-4982-b720-f916d02f7fe0/Hiveschool.png",
      "/__l5e/assets-v1/e70f6ca1-ceff-4abd-b435-9019057ee0c9/SpawnRight.png",
      "/__l5e/assets-v1/b910b715-3304-4686-abf3-c4d24124ada8/Bullspree.png",
      "/__l5e/assets-v1/4189f855-7269-4f70-a59f-0db8ef109f3e/Eventsa.png",
      "/__l5e/assets-v1/5465a776-ead9-46a2-bc95-d8850fbe236b/WittyAdverts.png",
      "/__l5e/assets-v1/c0e4e344-de38-4e3e-a3a6-5a8ebe160069/Pixel.png",
      "/__l5e/assets-v1/bd9c1b52-51a8-49dd-b2a4-71889721f0cc/Startt.png",
      "/__l5e/assets-v1/16ae4231-b927-4f2f-b576-5383d1dd05da/EIGHT.png",
    ],
  },
];

export const logoGroupsAcademic: LogoGroup[] = [
  {
    label: "Academic",
    logos: [
      "/__l5e/assets-v1/a4f910c5-296f-4eff-bc17-90324ff09096/wbs.png",
      "/__l5e/assets-v1/f03ad04c-32a4-43ab-9c5b-0c096dc99d5b/escp.png",
      "/__l5e/assets-v1/7fac5d94-235e-4af9-b44a-8f19a94bf75c/sda-bocconi.webp",
      "/__l5e/assets-v1/055a9d2e-6c61-4f21-937b-a2ce26a9716b/nbs.webp",
      "/__l5e/assets-v1/52e62928-ffe0-4683-b1fb-cdfd2e4bedf7/babson.png",
      "/__l5e/assets-v1/e1741663-e0ed-4839-a8f7-0ce41ec390f5/ivey.webp",
      "/__l5e/assets-v1/7bbba1de-50dd-48ca-be75-02b51b4cad4b/foster.png",
      "/__l5e/assets-v1/f1667d80-141a-4ff4-8d7a-a7a1460e4105/illinois-tech.png",
      "/__l5e/assets-v1/bb3f02e1-ac4b-4040-b2ed-7704a9d58d52/uc.png",
      "/__l5e/assets-v1/8d99444f-5006-4f0c-9ffe-07e280a10e3f/smu.png",
      "/__l5e/assets-v1/1fd97b74-7ece-4ba7-bdda-202051b1bf5b/griffith.png",
    ],
  },
  {
    label: "Corporate",
    logos: [
      "/__l5e/assets-v1/30dd8f86-35a7-4a81-8970-571d34106276/porsche.png",
      "/__l5e/assets-v1/91b7945e-be7e-46a1-a7f0-5d7b2ad5e5b8/philips.png",
      "/__l5e/assets-v1/a138f3f3-f8e8-4e83-a794-5a1cb8ea514b/heineken.png",
      "/__l5e/assets-v1/6c9ef64f-f5b5-4347-824f-a7e18b009f04/rabobank.png",
      "/__l5e/assets-v1/d489346e-500a-4b12-994e-ec7c8f582fd1/rakuten.png",
      "/__l5e/assets-v1/3ae1c013-188c-4ed0-8424-a43571b37665/agoda.png",
      "/__l5e/assets-v1/c06039dd-dea3-4ca3-8551-cd2ec9192d38/nissan.png",
      "/__l5e/assets-v1/44d2103f-40d7-4523-939a-4c234511daa9/station-f.png",
      "/__l5e/assets-v1/93ae76b9-949c-489e-9752-bb1963bda816/united-nations.png",
      "/__l5e/assets-v1/932cea5d-5302-44a0-9d24-592a6466f519/godrej.webp",
      "/__l5e/assets-v1/1ea8f0fb-ca9a-4b7f-a027-a6b2ff2dbe1b/itc.png",
      "/__l5e/assets-v1/9dee580e-763d-4a5a-a893-e0b9083c9050/infosys.png",
      "/__l5e/assets-v1/3d9aef53-93ec-4ee3-8f30-39cf702dfe5d/zepto.png",
      "/__l5e/assets-v1/23e6e57f-0410-4028-b76a-db2a84d46d00/cred.webp",
      "/__l5e/assets-v1/5b66b59c-7476-41a3-b1af-45df0b0929e5/amul.png",
      "/__l5e/assets-v1/94db579b-6895-4fe0-a0ea-f0e8049a0d57/nse.png",
      "/__l5e/assets-v1/d0603400-50e6-4db6-8b31-09f5131bc3d0/lenskart.png",
    ],
  },
];

export const facultySection: ShowcaseSection = {
  id: `faculty`,
  eyebrow: `Faculty`,
  title: `Taught by people who `,
  titleItalic: `actually did it.`,
  lede: `Forty per cent of teaching comes from people currently running businesses. Thirty per cent from full-time faculty with doctorates. Thirty per cent from visiting professors at Harvard, Wharton, Cornell and Columbia.`,
  bg: `section-shell--white`,
  stats: [
    { value: `500+`, label: `Faculty` },
    { value: `60+`, label: `PhDs` },
    { value: `12`, label: `Visiting-faculty schools` },
  ],
};
export const careerSection: ShowcaseSection = {
  id: `career`,
  eyebrow: `Career Outcomes`,
  title: `Placed where `,
  titleItalic: `decisions are made.`,
  lede: `Students graduate into consulting, product, finance and venture roles at the firms shaping the next decade — from McKinsey and Bain to Meta, Flipkart and Bloomberg. Every batch is supported by a dedicated placements team, live recruiter access and year-round industry projects. The placement statistics below are for PG TBM’s graduating cohort of 2026 only, from the latest placement report.`,
  bg: `section-shell--sand`,
  download: {
    label: `Download placement report`,
    href: `/placement-report.pdf`,
    widgetId: `b1ac6592-0aa7-4f27-afb2-50f9839b5cec`,
  },
  stats: [],
};
export const entrepreneurshipSection: ShowcaseSection = {
  id: `entrepreneurship`,
  eyebrow: `Entrepreneurship`,
  title: `Companies started `,
  titleItalic: `before graduation.`,
  lede: `₹5.7 crore in grants given out. ₹593 crore in company value built back. Thirty-plus companies, and some of them failed — the founders got sharper and usually got hired.`,
  bg: `section-shell--white`,
  cta: { label: `MU Ventures`, to: `https://ventures.mastersunion.org/` },
  download: {
    label: `Download entrepreneurship report`,
    href: `https://files.mastersunion.link/Report/Entrepreneurship_Report.pdf`,
  },
  stats: [],
};
export const partnershipsSection: ShowcaseSection = {
  id: `partnerships`,
  eyebrow: `Academic Partnerships`,
  title: `Terms abroad `,
  titleItalic: `that actually count.`,
  lede: `Credit-bearing immersions at Imperial, SMU and CUHK, with certificates issued by the host institution — not a tour with photographs. Alongside academics, we partner deeply with India's most iconic companies to bring real boardrooms, factories and trading floors into the classroom.`,
  bg: `section-shell--sand`,
  cta: { label: `Immersion programmes`, to: `/immersions` },
  stats: [
    { value: `13`, label: `Partner schools` },
    { value: `9`, label: `Countries` },
    { value: `4 wks`, label: `Avg. immersion` },
  ],
};

export const scholarVideos: ScholarVideo[] = [
  {
    thumb: `https://images.mastersunion.link/uploads/16062025/v1/Frame1321317813.webp`,
    src: `cIwcTjcZV7U`,
    kind: `youtube`,
    title: `Strategic HR Management`,
    meta: `Masterclass`,
  },
  {
    thumb: `https://images.mastersunion.link/uploads/16062025/v1/oneImg.webp`,
    src: `rwD1iM4K8gU`,
    kind: `youtube`,
    title: `Master the Art of Decision Making`,
    meta: `Masterclass`,
  },
  {
    thumb: `https://images.mastersunion.link/uploads/12082025/v1/v3.webp`,
    src: `uQdW8SJuIVY`,
    kind: `youtube`,
    title: `Business Transformation`,
    meta: `Masterclass`,
  },
  {
    thumb: `https://images.mastersunion.link/uploads/17062025/v1/rajivgupta.webp`,
    src: `https://files.mastersunion.link/uploads/17062025/v1/rajivgupta.mp4`,
    kind: `cdn`,
    title: `Family Business Management`,
    meta: `Master session`,
  },
  {
    thumb: `https://images.mastersunion.link/uploads/12082025/v1/v1.webp`,
    src: `ZNbVM5gFiR8`,
    kind: `youtube`,
    title: `Mergers and Acquisitions`,
    meta: `Masterclass`,
  },
  {
    thumb: `https://images.mastersunion.link/uploads/12082025/v1/v2.webp`,
    src: `mvlcxnG-E1g`,
    kind: `youtube`,
    title: `Social Entrepreneurship`,
    meta: `Masterclass`,
  },
  {
    thumb: `https://images.mastersunion.link/uploads/19092025/v1/MonicaMasterclass.webp`,
    src: `dnHLyNoTkV4`,
    kind: `youtube`,
    title: `Tech in Finance`,
    meta: `Masterclass`,
  },
  {
    thumb: `https://images.mastersunion.link/uploads/19092025/v1/NidhiMasterclass.webp`,
    src: `y-kLTcu8RG0`,
    kind: `youtube`,
    title: `The Art of Communication`,
    meta: `Masterclass`,
  },
  {
    thumb: `https://images.mastersunion.link/uploads/19092025/v1/SaurabhMasterclass.webp`,
    src: `5fof2r7ptTE`,
    kind: `youtube`,
    title: `Master the Science of Modern Sales`,
    meta: `Masterclass`,
  },
  {
    thumb: `https://images.mastersunion.link/uploads/19092025/v1/NandiniMasterclass.webp`,
    src: `LfPCEMcm9Ac`,
    kind: `youtube`,
    title: `Statistics for Business`,
    meta: `Masterclass`,
  },
];

export const campusPoint = { name: "Gurugram campus", lat: 28.46, lng: 77.03 };

export const placementMapConfig = {
  width: 1000,
  height: 479,
  latTop: 80,
  unitsPerDegreeLat: 3.4722222222222223,
  dotSpacing: 7,
};

export function projectToMap(lat: number, lng: number) {
  return {
    x: ((lng + 180) / 360) * placementMapConfig.width,
    y: (placementMapConfig.latTop - lat) * placementMapConfig.unitsPerDegreeLat,
  };
}

export const internationalLocations: InternationalLocation[] = [
  {
    id: `canada`,
    name: `Canada`,
    region: `North America`,
    status: `established`,
    lat: 43.65,
    lng: -79.38,
    label: `left`,
  },
  {
    id: `new-york`,
    name: `New York`,
    region: `United States`,
    status: `established`,
    lat: 40.71,
    lng: -74.01,
    label: `right`,
  },
  {
    id: `dublin`,
    name: `Dublin`,
    region: `Ireland`,
    status: `established`,
    lat: 53.35,
    lng: -6.26,
    label: `bottomLeft`,
  },
  {
    id: `united-kingdom`,
    name: `United Kingdom`,
    region: `Europe`,
    status: `new`,
    lat: 51.51,
    lng: -0.13,
    label: `top`,
    offers: { count: 1, mode: `Onsite` },
  },
  {
    id: `poland`,
    name: `Poland`,
    region: `Europe`,
    status: `new`,
    lat: 52.23,
    lng: 21.01,
    label: `right`,
    offers: { count: 1, mode: `Onsite` },
  },
  {
    id: `riyadh`,
    name: `Riyadh, KSA`,
    region: `Saudi Arabia`,
    status: `established`,
    lat: 24.71,
    lng: 46.68,
    label: `left`,
  },
  {
    id: `dubai`,
    name: `Dubai`,
    region: `United Arab Emirates`,
    status: `established`,
    lat: 25.2,
    lng: 55.27,
    label: `right`,
    nudge: [7, -7],
    offers: { count: 6, mode: `Onsite` },
  },
  {
    id: `abu-dhabi`,
    name: `Abu Dhabi`,
    region: `United Arab Emirates`,
    status: `established`,
    lat: 24.45,
    lng: 54.38,
    label: `bottom`,
    nudge: [-1, 5],
    offers: { count: 3, mode: `Onsite` },
  },
  {
    id: `japan`,
    name: `Japan`,
    region: `East Asia`,
    status: `new`,
    lat: 35.68,
    lng: 139.69,
    label: `right`,
    offers: { count: 1, mode: `Remote` },
  },
  {
    id: `philippines`,
    name: `Philippines`,
    region: `Southeast Asia`,
    status: `new`,
    lat: 14.6,
    lng: 120.98,
    label: `right`,
  },
  {
    id: `malaysia`,
    name: `Malaysia`,
    region: `Southeast Asia`,
    status: `new`,
    lat: 3.14,
    lng: 101.69,
    label: `left`,
  },
  {
    id: `indonesia`,
    name: `Indonesia`,
    region: `Southeast Asia`,
    status: `new`,
    lat: -6.2,
    lng: 106.85,
    label: `bottom`,
  },
];

export const dottedMapPath = `M213.5 3.5h0M241.5 3.5h7M269.5 3.5h7M311.5 3.5h133M535.5 3.5h21M773.5 3.5h14M175 9.6h0M259 9.6h7M315 9.6h133M546 9.6h0M749 9.6h0M784 9.6h7M178.5 15.6h21M227.5 15.6h7M248.5 15.6h28M339.5 15.6h105M661.5 15.6h7M752.5 15.6h56M885.5 15.6h14M161 21.7h14M224 21.7h0M238 21.7h7M259 21.7h0M350 21.7h91M651 21.7h7M749 21.7h56M896 21.7h0M157.5 27.7h35M206.5 27.7h0M227.5 27.7h0M255.5 27.7h28M346.5 27.7h84M647.5 27.7h0M696.5 27.7h0M717.5 27.7h133M892.5 27.7h7M913.5 27.7h0M56 33.8h28M182 33.8h35M238 33.8h7M266 33.8h35M350 33.8h70M567 33.8h14M665 33.8h0M693 33.8h245M3.5 39.9h0M38.5 39.9h140M199.5 39.9h7M241.5 39.9h0M255.5 39.9h14M297.5 39.9h14M353.5 39.9h63M542.5 39.9h63M626.5 39.9h0M647.5 39.9h35M696.5 39.9h294M7 45.9h14M49 45.9h217M301 45.9h28M364 45.9h35M539 45.9h70M630 45.9h56M707 45.9h287M17.5 52h0M38.5 52h224M283.5 52h0M297.5 52h14M360.5 52h21M437.5 52h21M535.5 52h21M570.5 52h21M612.5 52h371M28 58.1h0M49 58.1h196M301 58.1h14M364 58.1h21M525 58.1h28M567 58.1h427M45.5 64.1h189M290.5 64.1h7M367.5 64.1h14M514.5 64.1h28M563.5 64.1h371M948.5 64.1h28M56 70.2h14M119 70.2h112M287 70.2h14M322 70.2h0M518 70.2h28M581 70.2h343M952 70.2h0M66.5 76.2h0M122.5 76.2h119M290.5 76.2h35M486.5 76.2h0M535.5 76.2h7M570.5 76.2h315M941.5 76.2h7M56 82.3h0M126 82.3h126M280 82.3h0M294 82.3h28M490 82.3h0M525 82.3h0M539 82.3h0M560 82.3h322M938 82.3h14M136.5 88.4h133M283.5 88.4h56M479.5 88.4h0M493.5 88.4h0M549.5 88.4h329M934.5 88.4h14M133 94.4h0M147 94.4h119M287 94.4h56M476 94.4h0M490 94.4h14M518 94.4h378M938 94.4h0M980 94.4h0M150.5 100.5h182M493.5 100.5h392M154 106.6h154M343 106.6h7M497 106.6h399M157.5 112.6h161M353.5 112.6h0M493.5 112.6h392M161 118.7h161M504 118.7h77M595 118.7h0M609 118.7h21M651 118.7h231M157.5 124.7h147M318.5 124.7h0M500.5 124.7h28M549.5 124.7h28M612.5 124.7h14M647.5 124.7h224M899.5 124.7h0M161 130.8h140M476 130.8h28M525 130.8h0M539 130.8h0M553 130.8h21M616 130.8h14M651 130.8h210M889 130.8h7M157.5 136.9h133M479.5 136.9h21M542.5 136.9h14M584.5 136.9h49M647.5 136.9h182M843.5 136.9h14M892.5 136.9h0M161 142.9h126M476 142.9h21M546 142.9h0M560 142.9h0M581 142.9h49M651 142.9h175M854 142.9h0M889 142.9h0M164.5 149h119M486.5 149h7M563.5 149h0M577.5 149h56M654.5 149h182M857.5 149h0M885.5 149h0M168 155.1h119M497 155.1h28M567 155.1h0M602 155.1h224M854 155.1h0M875 155.1h14M178.5 161.1h98M479.5 161.1h49M598.5 161.1h231M871.5 161.1h0M182 167.2h91M476 167.2h63M560 167.2h7M602 167.2h231M178.5 173.2h0M192.5 173.2h56M262.5 173.2h7M479.5 173.2h357M196 179.3h35M273 179.3h0M469 179.3h161M644 179.3h189M199.5 185.4h28M276.5 185.4h0M465.5 185.4h126M605.5 185.4h28M661.5 185.4h168M189 191.4h0M203 191.4h21M462 191.4h133M609 191.4h28M686 191.4h140M206.5 197.5h21M458.5 197.5h140M612.5 197.5h49M696.5 197.5h126M836.5 197.5h0M210 203.5h14M455 203.5h203M700 203.5h35M756 203.5h42M213.5 209.6h14M248.5 209.6h7M297.5 209.6h7M458.5 209.6h140M619.5 209.6h35M703.5 209.6h28M766.5 209.6h21M224 215.7h28M301 215.7h0M462 215.7h140M616 215.7h35M707 215.7h21M763 215.7h28M234.5 221.7h14M458.5 221.7h147M619.5 221.7h21M710.5 221.7h14M773.5 221.7h21M836.5 221.7h0M245 227.8h21M455 227.8h154M623 227.8h7M707 227.8h14M777 227.8h21M262.5 233.9h0M458.5 233.9h161M710.5 233.9h7M780.5 233.9h21M836.5 233.9h0M266 239.9h0M294 239.9h0M308 239.9h0M322 239.9h0M462 239.9h154M637 239.9h0M714 239.9h7M791 239.9h7M840 239.9h7M269.5 246h0M290.5 246h35M465.5 246h175M717.5 246h7M773.5 246h0M843.5 246h7M273 252h0M287 252h49M469 252h168M777 252h0M847 252h0M290.5 258.1h56M479.5 258.1h14M514.5 258.1h119M780.5 258.1h0M822.5 258.1h0M287 264.2h70M532 264.2h98M770 264.2h0M784 264.2h0M819 264.2h7M283.5 270.2h70M528.5 270.2h98M773.5 270.2h14M815.5 270.2h7M280 276.3h77M532 276.3h84M777 276.3h7M805 276.3h21M276.5 282.4h91M528.5 282.4h84M780.5 282.4h7M808.5 282.4h14M864.5 282.4h7M280 288.4h105M532 288.4h77M784 288.4h7M812 288.4h7M833 288.4h0M861 288.4h7M882 288.4h7M924 288.4h0M276.5 294.5h119M535.5 294.5h70M787.5 294.5h0M885.5 294.5h14M280 300.5h119M539 300.5h63M798 300.5h0M889 300.5h21M283.5 306.6h119M542.5 306.6h63M815.5 306.6h0M829.5 306.6h0M843.5 306.6h0M885.5 306.6h7M906.5 306.6h0M287 312.7h112M539 312.7h70M290.5 318.7h105M542.5 318.7h63M21 324.8h0M294 324.8h91M539 324.8h70M637 324.8h0M861 324.8h14M896 324.8h0M297.5 330.8h91M535.5 330.8h77M633.5 330.8h0M850.5 330.8h21M899.5 330.8h0M301 336.9h84M539 336.9h63M623 336.9h14M840 336.9h42M896 336.9h7M311.5 343h77M535.5 343h63M626.5 343h7M843.5 343h56M969.5 343h0M308 349h77M539 349h56M623 349h7M833 349h77M311.5 355.1h70M542.5 355.1h56M626.5 355.1h0M822.5 355.1h91M308 361.2h63M546 361.2h49M623 361.2h7M819 361.2h98M304.5 367.2h56M542.5 367.2h42M815.5 367.2h105M308 373.3h56M546 373.3h42M819 373.3h105M304.5 379.3h56M549.5 379.3h35M822.5 379.3h98M301 385.4h49M553 385.4h28M826 385.4h98M304.5 391.5h49M556.5 391.5h21M822.5 391.5h21M878.5 391.5h42M301 397.5h49M826 397.5h0M882 397.5h35M980 397.5h0M304.5 403.6h35M892.5 403.6h21M983.5 403.6h0M301 409.7h35M896 409.7h14M987 409.7h7M297.5 415.7h28M990.5 415.7h0M301 421.8h14M903 421.8h7M980 421.8h7M297.5 427.8h21M906.5 427.8h0M976.5 427.8h0M294 433.9h21M966 433.9h7M297.5 440h14M301 446h7M297.5 452.1h7M301 458.2h7M336 458.2h0M297.5 464.2h0M311.5 464.2h0`;


export const headlineStats: { value: string; label: string; note?: string }[] = [
  { value: `₹2.21 Cr`, label: `Highest CTC`, note: `Up from ₹1.28 Cr in 2025` },
  { value: `₹95.4 LPA`, label: `International onsite average CTC` },
  { value: `₹58.34 LPA`, label: `Top 25% average CTC` },
  { value: `4`, label: `Offers exceeding ₹1 Cr` },
  { value: `24`, label: `International offers`, note: `11 onsite and 13 remote` },
  { value: `70`, label: `Campus recruitment drives` },
  { value: `116`, label: `Recruiting organisations` },
  { value: `80`, label: `New recruiting brands`, note: `Compared to 2025` },
  { value: `6`, label: `New international economic corridors unlocked` },
];

export const placementCtcStats: { label: string; value: number }[] = [
  { label: `Bottom 25% average`, value: 20.6 },
  { label: `Median`, value: 26 },
  { label: `Middle 80% average`, value: 28.23 },
  { label: `Domestic average`, value: 29.57 },
  { label: `Average`, value: 33.24 },
  { label: `Top 25% average`, value: 58.34 },
];
