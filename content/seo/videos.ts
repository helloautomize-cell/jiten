/* Dr. Chowdhry's YouTube videos linked on the site. uploadDate and duration are copied from YouTube;
   a video without them is linked on the page but left out of the schema. */
export type SiteVideo = { id: string; title: string; description: string; uploadDate?: string; duration?: string };

export const videos: SiteVideo[] = [
  { id: "uUZ8KxRA9cQ", title: "Laser treatment for piles, explained", description: "Dr. Jiten Chowdhry explains laser treatment for piles.", uploadDate: "2019-01-09T04:37:30-08:00", duration: "PT1M45S" },
  { id: "jRI3muCVhCA", title: "Fissure and piles: a talk", description: "Dr. Jiten Chowdhry talks about fissure and piles." },
  { id: "Vk-rajSbupY", title: "Sphincter saving surgery for fistula", description: "Dr. Jiten Chowdhry on sphincter saving surgery for fistula.", uploadDate: "2019-01-09T04:28:44-08:00", duration: "PT4M10S" },
  { id: "6hEjisxmY1w", title: "Pilonidal sinus: the Bascom approach", description: "Dr. Jiten Chowdhry on the Bascom approach for pilonidal sinus.", uploadDate: "2019-01-21T05:45:11-08:00", duration: "PT5M28S" },
];
