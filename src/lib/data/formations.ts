// Titles live in fr.json / en.json under formations.items.<id>.title —
// this file only holds the non-translatable facts about each course.

export type Formation = {
  id: string;
  videoId: string;
  image: string;
  durationHours: number | null;
  hasCertificate: boolean;
};

export const formations: Formation[] = [
  {
    id: "excel",
    videoId: "saGefucxol4",
    image: "/images/formations/excel.jpg",
    durationHours: 10,
    hasCertificate: true,
  },
  {
    id: "sql",
    videoId: "8EXbMYHL8xw",
    image: "/images/formations/sql.webp",
    durationHours: 10,
    hasCertificate: true,
  },
  {
    id: "power-bi",
    videoId: "rhE7Ab_sBTo",
    image: "/images/formations/power-bi.webp",
    durationHours: 19,
    hasCertificate: true,
  },
  {
    id: "python",
    videoId: "2i3GUkozQ3c",
    image: "/images/formations/python.jpg",
    durationHours: 17,
    hasCertificate: true,
  },
  {
    id: "claude",
    videoId: "Z1Y41sOVWyQ",
    image: "/images/formations/claude.jpg",
    durationHours: 8,
    hasCertificate: false,
  },
  {
    id: "statistiques",
    videoId: "N5jYvSw6PgI",
    image: "/images/formations/statistiques.webp",
    durationHours: 5,
    hasCertificate: true,
  },
  {
    id: "tableau",
    videoId: "2dJf09xQ3hk",
    image: "/images/formations/tableau.jpg",
    durationHours: 10,
    hasCertificate: true,
  },
  {
    id: "r",
    videoId: "XB-yuKoqlho",
    image: "/images/formations/r.jpg",
    durationHours: 12,
    hasCertificate: true,
  },
];

export function youtubeUrl(videoId: string) {
  return `https://youtu.be/${videoId}`;
}
