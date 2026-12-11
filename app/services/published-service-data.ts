import records from "./published-service-data.json";

export type ServiceBrief = {
  title: string;
  description: string;
  deliverable: string;
  example: string;
  existing: boolean;
  group: string;
  intro: string;
  owner: string;
  photo: string;
  alt: string;
  start: string;
  workflow: { title: string; description: string }[];
  questions: { question: string; answer: string }[];
};

export const serviceBriefs: Partial<Record<string, ServiceBrief>> = records;
export const publishedServiceSlugs = Object.keys(records);

export function publishedServiceMetadata(brief: ServiceBrief, slug: string) {
  return {
    title: brief.title,
    description: brief.description,
    alternates: { canonical: `/services/${slug}` },
    openGraph: { images: [{ url: brief.photo, alt: brief.alt }] },
  };
}
