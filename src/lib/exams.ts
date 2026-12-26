import raw from '../data/exams.json';

type Exam = Omit<(typeof raw)[number], 'dates' | 'links'> & { dates: { label: string; date: string }[]; links: { name: string; url: string }[] };
/** The admin panel leaves out empty lists, so put them back. */
export const exams: Exam[] = (raw as any[]).map((e) => ({ ...e, dates: e.dates ?? [], links: e.links ?? [] }));
