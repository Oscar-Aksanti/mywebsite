// Real screenshots from Oscar's Telegram training groups — provided directly,
// not generic placeholders. Add a new entry here to add a testimonial.

export type Testimonial = {
  id: string;
  image: string;
  /** Natural width/height of the source screenshot, for correct next/image layout. */
  width: number;
  height: number;
};

export const testimonials: Testimonial[] = [
  { id: "temoignage-1", image: "/images/testimonials/temoignage-1.jpeg", width: 591, height: 1280 },
  { id: "temoignage-2", image: "/images/testimonials/temoignage-2.jpeg", width: 534, height: 1080 },
  { id: "temoignage-3", image: "/images/testimonials/temoignage-3.jpeg", width: 498, height: 1080 },
  { id: "temoignage-4", image: "/images/testimonials/temoignage-4.jpeg", width: 498, height: 1080 },
  { id: "temoignage-5", image: "/images/testimonials/temoignage-5.jpeg", width: 498, height: 1080 },
  { id: "temoignage-6", image: "/images/testimonials/temoignage-6.jpg", width: 1290, height: 2650 },
];
