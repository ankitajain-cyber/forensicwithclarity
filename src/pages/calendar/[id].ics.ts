import type { APIRoute } from 'astro';
import { exams } from '../../lib/exams';

const all = exams.flatMap((e) => e.dates.map((d) => ({ ...d, exam: e })));
export const getStaticPaths = () => [...(all.length ? [{ params: { id: 'all' }, props: { list: all } }] : []), ...all.map((d) => ({ params: { id: `${d.exam.id}-${d.date}` }, props: { list: [d] } }))];
const day = (d: string, add = 0) => new Date(Date.parse(d) + add * 864e5).toISOString().slice(0, 10).replaceAll('-', '');
const esc = (s: string) => s.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');
const fold = (l: string) => l.replace(/(.{60})(?=.)/gu, '$1\r\n ');
export const GET: APIRoute = ({ props }) => new Response(['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Forensic with Clarity//Exam dates//EN', 'X-WR-CALNAME:Forensic exam dates',
  ...(props.list as typeof all).flatMap((d) => ['BEGIN:VEVENT', `UID:${d.exam.id}-${d.date}@forensicwithclarity`, `DTSTAMP:${day(d.exam.lastChecked)}T000000Z`, `DTSTART;VALUE=DATE:${day(d.date)}`, `DTEND;VALUE=DATE:${day(d.date, 1)}`, `SUMMARY:${esc(d.label)}`, `DESCRIPTION:${esc(`Confirm on the official site: ${d.exam.officialUrl}. ${d.exam.checkNote}`)}`,
    ...[7, 1].flatMap((n) => ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(d.label)}`, `TRIGGER:-P${n}D`, 'END:VALARM']), 'END:VEVENT']), 'END:VCALENDAR', ''].map(fold).join('\r\n'), { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
