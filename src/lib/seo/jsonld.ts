import { links } from "@/lib/data/links";
import { formations, youtubeUrl } from "@/lib/data/formations";
import frDict from "@/lib/i18n/fr.json";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://oscaraksanti.com";

type FormationId = keyof typeof frDict.formations.items;

/**
 * Structured data for the homepage: who Oscar is, what he founded, and what
 * he teaches. This is what lets Google understand the page well enough to
 * build a rich result for "Oscar Aksanti" searches (name, photo, courses).
 */
export function buildJsonLd() {
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Oscar Aksanti",
    url: SITE_URL,
    image: `${SITE_URL}/images/oscar-hero.png`,
    jobTitle: "Data Analyst",
    description: frDict.meta.description,
    email: `mailto:${links.email}`,
    sameAs: [links.linkedin, links.youtubeChannel, links.github, links.telegram],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "ISPT-Bukavu",
    },
    knowsAbout: [
      "Data Analysis",
      "Excel",
      "SQL",
      "Power BI",
      "Python",
      "R",
      "Tableau",
      "Artificial Intelligence",
    ],
    worksFor: { "@id": `${SITE_URL}/#organization` },
  };

  const organization = {
    "@type": "EducationalOrganization",
    "@id": `${SITE_URL}/#organization`,
    name: "DataLendo",
    url: SITE_URL,
    founder: { "@id": `${SITE_URL}/#person` },
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Oscar Aksanti",
    inLanguage: "fr",
    publisher: { "@id": `${SITE_URL}/#person` },
  };

  const courses = formations.map((formation) => {
    const title = frDict.formations.items[formation.id as FormationId].title;
    return {
      "@type": "Course",
      "@id": `${SITE_URL}/#course-${formation.id}`,
      name: title,
      description: `Formation gratuite : ${title}${
        formation.durationHours ? ` (${formation.durationHours}h)` : ""
      }.`,
      provider: { "@id": `${SITE_URL}/#person` },
      url: youtubeUrl(formation.videoId),
      image: `${SITE_URL}${formation.image}`,
      isAccessibleForFree: true,
      inLanguage: "fr",
    };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [person, organization, website, ...courses],
  };
}
