// Projectinhoud in het Nederlands en het Engels. Bron: content.md.
// Verzin hier niets bij: ontbrekende info staat in content.md onder "Wat nog ontbreekt".
export type Lang = 'nl' | 'en';
export type Category = 'web' | 'game' | 'hardware' | 'design';

export interface Project {
  slug: string;
  title: Record<Lang, string>;
  status: Record<Lang, string>;
  team: Record<Lang, string>;
  category: Category;
  summary: Record<Lang, string>;
  did: Record<Lang, string[]>;
  stack: string[];
  link?: { href: string; label: Record<Lang, string> };
  image?: string; // pad in /public/projects, volgt nog
}

export const projects: Project[] = [
  {
    slug: 'feest-op-tafel',
    title: { nl: 'Feest op Tafel', en: 'Feest op Tafel' },
    status: { nl: 'lopend', en: 'ongoing' },
    team: { nl: 'Teamproject', en: 'Team project' },
    category: 'web',
    summary: {
      nl: 'Een echte site voor een echte klant: een dessertzaak met catering en workshops. Dat is iets anders dan een schoolopdracht.',
      en: 'A real site for a real client: a dessert business with catering and workshops. That is different from a school assignment.',
    },
    did: {
      nl: ['Paginastructuur en lay-out', 'Front-end in HTML en CSS', 'Responsive tot op gsm', 'Feedback van klant en team verwerkt'],
      en: ['Page structure and layout', 'Front-end in HTML and CSS', 'Responsive down to phone size', 'Worked in feedback from the client and the team'],
    },
    stack: ['HTML', 'CSS', 'PHP', 'Laravel'],
    link: { href: 'https://krea.feestoptafel.be', label: { nl: 'Bekijk de live site', en: 'Visit the live site' } },
  },
  {
    slug: 'bnb-reserveringssysteem',
    title: { nl: 'B&B-reserveringssysteem', en: 'B&B booking system' },
    status: { nl: 'af', en: 'finished' },
    team: { nl: 'Teamproject', en: 'Team project' },
    category: 'design',
    summary: {
      nl: 'Datamodel en schermen voor een reserveringssysteem, uitgetekend vóór de eerste regel code.',
      en: 'Data model and screens for a booking system, designed before the first line of code.',
    },
    did: {
      nl: ['Deel van het datamodel: entiteiten en relaties', 'Wireframes en user flows in Figma', 'Datamodel en schermen op elkaar afgestemd'],
      en: ['Part of the data model: entities and relationships', 'Wireframes and user flows in Figma', 'Aligned the data model with the screens'],
    },
    stack: ['ERD', 'Figma'],
  },
  {
    slug: 'pixelpanzer',
    title: { nl: 'PixelPanzer', en: 'PixelPanzer' },
    status: { nl: 'af', en: 'finished' },
    team: { nl: 'Groepsproject', en: 'Group project' },
    category: 'game',
    summary: {
      nl: 'Een pixel-art tankgame in C#. De meeste tijd ging naar de code zelf, en nog veel tijd naar alles samenvoegen in GitHub.',
      en: 'A pixel-art tank game in C#. Most of the time went into the code itself, and a lot into merging everything in GitHub.',
    },
    did: {
      nl: ['Besturing en spellogica', 'Input en events', 'Code samengevoegd in Git', 'Getest en gebalanceerd'],
      en: ['Controls and game logic', 'Input and events', 'Merged code in Git', 'Testing and balancing'],
    },
    stack: ['C#', 'Git'],
    link: { href: 'https://github.com/finnvangronsveld/PixelPanzer', label: { nl: 'Bekijk de code op GitHub', en: 'View the code on GitHub' } },
  },
  {
    slug: 'parkeersysteem',
    title: { nl: 'Slim parkeersysteem', en: 'Smart parking system' },
    status: { nl: 'af', en: 'finished' },
    team: { nl: 'Teamproject', en: 'Team project' },
    category: 'hardware',
    summary: {
      nl: 'Een wagen scant een QR-code, de slagboom gaat open en een lcd toont een welkomstbericht.',
      en: 'A car scans a QR code, the barrier opens and an LCD shows a welcome message.',
    },
    did: {
      nl: ['QR-scanning met camera', 'Servo voor de slagboom', 'Lcd-berichten', 'Alles gekoppeld in Python'],
      en: ['QR scanning with a camera', 'Servo for the barrier', 'LCD messages', 'Connected everything in Python'],
    },
    stack: ['Python', 'GPIO', 'Servo', 'LCD'],
  },
];

export const skills = ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'Python', 'C#', 'Java', 'SQL', 'Git', 'Figma'];

export const experience: { what: Record<Lang, string>; where: string; when: Record<Lang, string> }[] = [
  { what: { nl: 'Toegepaste Informatica, Application Development', en: 'Applied Computer Science, Application Development' }, where: 'Thomas More Geel', when: { nl: '2024 tot nu', en: '2024 to now' } },
  { what: { nl: 'Technische dienst, studentenjob', en: 'Technical department, student job' }, where: 'Vip-computers', when: { nl: 'januari 2024 tot nu', en: 'January 2024 to now' } },
  { what: { nl: 'Studentenjob', en: 'Student job' }, where: 'Center Parcs Erperheide', when: { nl: 'april 2022 tot januari 2025', en: 'April 2022 to January 2025' } },
];

export const links = {
  mail: 'wesleysteijvers26@gmail.com',
  linkedin: 'https://www.linkedin.com/in/wesley-steijvers-wolfs-5aa576338',
  github: 'https://github.com/WesleySW5',
  cv: '/cv-wesley-steijvers-wolfs.pdf', // volgt nog
};
