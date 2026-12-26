export const TOPICS: [string, string, RegExp][] = [
  ['cyber', 'Cyber and digital', /cyber|digital|phone|mobile|video|cctv|hard drive|bitlocker|passware|dvr|x-ways|\bS21\b|data recovery|hash|online|hack|ransom|malware|infotainment|belkasoft|semantics|imei/i],
  ['dna', 'DNA and biology', /\bDNA\b|blood|haemoglobin|hemoglobin|paternity|ivf|serolog|plasma|platelet|semen/i],
  ['medicine', 'Forensic medicine', /death|autopsy|post-?mortem|mortis|murder|body\b|bodies|suicide|inquest|decompos|putrefac|adipocere|rigor|livor|algor|skelet|patholog/i],
  ['toxicology', 'Toxicology', /toxic|poison|drug|liquor|hooch|narcot|alcohol|chemical|carbon monoxide/i],
  ['fingerprints', 'Fingerprints', /fingerprint|latent print/i],
  ['ballistics', 'Ballistics', /ballistic|firearm|bullet|gun\b|cartridge|shooting|blast|explosive/i],
  ['documents', 'Documents', /document|handwriting|signature|forg|paper leak|counterfeit/i],
  ['law', 'Courts and law', /court|\bHC\b|judge|bail|trial|convict|acquit|\blaw\b|legal|section \d|supreme|magistrate|declaration|inquest/i],
  ['labs', 'Laboratories', /\blabs?\b|laborator|\bFSL\b|\bCFSL\b|\bNFSU\b/i],
  ['police', 'Police', /police|cops|arrest|\bCBI\b|investigat/i],
  ['finance', 'Fraud and finance', /audit|fraud|sebi|\bNBFC\b|crore|lakh/i],
];
export const topicsOf = (s: string) => TOPICS.filter(([, , re]) => re.test(s)).map(([id]) => id);
export const label = (id: string) => TOPICS.find(([t]) => t === id)?.[1] ?? id;
