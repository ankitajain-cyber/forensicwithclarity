export const INSTRUMENTS = [
  { id: 'document-bench', line: 'Find what was changed in a note', name: 'Document bench', text: 'A promissory note from the floor of Flat 14. Change the light and find out what was done to it.', topics: ['documents'] },
  { id: 'hot-stage', line: 'Match fragments to a window', name: 'Glass on the hot stage', text: 'Fragments from a cuff, warmed in oil until they vanish. Do they agree with the broken window?', topics: ['labs'] },
  { id: 'comparison-microscope', line: 'Find the pistol that fired it', name: 'Comparison microscope', text: 'One bullet, three pistols. Turn the bullets until the lines run on, then defend your opinion.', topics: ['ballistics'] },
];
export const BENCHES = [
  { id: 'fingerprint', line: 'Name the pattern, count ridges', name: 'Fingerprint bench', text: 'Classify the pattern, locate the delta and core, then count the ridges.', topics: ['fingerprints'] },
  { id: 'blood-stain', line: 'Trace the stains to their origin', name: 'Bloodstain bench', text: 'Measure a stain to get its angle, then trace five stains to their area of origin.', topics: ['dna'] },
  { id: 'dna-match', line: 'Compare profiles by marker', name: 'DNA bench', text: 'Compare profiles marker by marker. No suspect need match.', topics: ['dna'] },
  { id: 'scene-mistakes', line: 'Seven errors in one room', name: 'Spot the mistakes', text: 'Seven errors of procedure in one room. Identify them.', topics: ['police'] },
  { id: 'digital-evidence', line: 'Expose a renamed file', name: 'Digital bench', text: 'Alter a hash, expose a renamed file and read the data inside a photograph.', topics: ['cyber'] },
  { id: 'time-since-death', line: 'Read the body, give the hour', name: 'Time since death', text: 'Read temperature, staining and stiffness, then estimate how long ago the person died.', topics: ['medicine'] },
];
/** Everything a visitor can play, in the order of the board. `full` is a whole case that ends in court. */
export const CASE = { id: 'locked-shop', name: 'The locked shop', line: 'Choose the tests, then defend your report', text: 'A shopkeeper is dead and the police have their man. Five items, 12 hours, and you decide what to test.', topics: ['labs', 'documents', 'dna', 'medicine'] };
export const BOARD = [
  { id: 'crime-scene', name: 'Work a crime scene', line: 'Search a flat, seal the evidence, answer in court', full: true },
  ...INSTRUMENTS.map((b) => ({ ...b, full: true })),
  ...BENCHES.map((b) => ({ ...b, full: false })),
];
