import { getSubjects } from './notes';
/** The shelf: a few subjects, each holding one or more topics. A topic is a folder of notes. A folder that is not named here stands as its own subject. */
type Shelf = { name: string; slug: string; art: string; text?: string; topics: [string, string][] };
const SHELVES: Shelf[] = [
  { name: 'Introduction to Forensic Science', slug: 'introduction-to-forensic-science', art: 'scope', topics: [['Introduction to Forensic Science', 'Foundations'], ['Indian Police', 'Indian Police'], ['Police Science', 'Police Science']] },
  { name: 'Crime Scene Investigation', slug: 'crime-scene-investigation', art: 'plan', topics: [['Crime Scene Investigation', 'Recording the scene'], ['Crime Scene Reconstruction', 'Management and reconstruction'], ['Forensic Photography', 'Forensic Photography']] },
  { name: 'Physical Evidence', slug: 'physical-evidence', art: 'field', topics: [['Physical Evidence', 'Principles and collection'], ['Glass', 'Glass'], ['Lip Prints', 'Lip Prints'], ['Footprints and Tracks', 'Footprints and Tracks']] },
  { name: 'Fingerprints', slug: 'fingerprints', art: 'prints', topics: [['Fingerprints', 'Fingerprints']] },
  { name: 'Questioned Documents', slug: 'questioned-documents', art: 'deed', topics: [['Questioned Documents', 'Questioned Documents']] },
  { name: 'Instrumental Techniques', slug: 'instrumental-techniques', art: 'bench', text: 'The instruments of the forensic laboratory: how each one works, what it can measure, and how its result is read.', topics: [['Separation Techniques', 'Separation Techniques'], ['Spectroscopy', 'Spectroscopy'], ['Electrophoresis', 'Electrophoresis'], ['Mass Spectrometry', 'Mass Spectrometry'], ['Atomic Absorption Spectroscopy', 'Atomic Absorption Spectroscopy']] },
  { name: 'Forensic Medicine', slug: 'forensic-medicine', art: 'medicine', topics: [['Forensic Medicine', 'Death and its changes'], ['Post-mortem Examination', 'Post-mortem Examination'], ['Identification of a Person', 'Identification of a Person'], ['Wounds and Injuries', 'Wounds and Injuries'], ['Asphyxial Deaths', 'Asphyxial Deaths'], ['Sexual Offences', 'Sexual Offences']] },
  { name: 'Forensic Biology', slug: 'forensic-biology', art: 'biology', topics: [['Forensic Biology', 'Blood and body fluids'], ['Hair and Fibre', 'Hair and Fibre'], ['Forensic Botany', 'Forensic Botany'], ['DNA Profiling', 'DNA Profiling']] },
  { name: 'Basic Sciences', slug: 'basic-sciences', art: 'basic', text: 'The chemistry and physics that every forensic method rests on, from the periodic table to the microscope.', topics: [['Photochemistry', 'Photochemistry'], ['Organic Chemistry', 'Organic Chemistry'], ['Inorganic Chemistry', 'Inorganic Chemistry'], ['Motion and Matter', 'Motion and Matter'], ['Optics', 'Optics'], ['Microscopy', 'Microscopy']] },
  { name: 'CCTV and Video Forensics', slug: 'cctv-and-video-forensics', art: 'cctv', topics: [['CCTV and Video Forensics', 'CCTV and Video Forensics']] },
];
export async function getShelves() {
  const all = await getSubjects(), used = new Set<string>();
  const list = SHELVES.map((s) => ({ ...s, topics: s.topics.flatMap(([name, label]) => { const t = all.find((x) => x.name === name); if (t) used.add(name); return t ? [{ ...t, label }] : []; }) })).filter((s) => s.topics.length);
  return [...list, ...all.filter((t) => !used.has(t.name)).map((t) => ({ name: t.name, slug: t.slug, art: t.info.art, text: t.info.text, topics: [{ ...t, label: t.name }] }))].map((s) => ({ ...s, count: s.topics.reduce((n, t) => n + t.notes.length, 0) }));
}
/** The subject that a topic belongs to. */
export const shelfOf = async (name: string) => (await getShelves()).find((s) => s.topics.some((t) => t.name === name))!;
