import { profile, SITE, socials } from '../content/profile.ts'
import { education, languages, openSourceRoles, roles, skills } from '../content/work.ts'

/** Every resume download, as /resume lists them and the Vite plugin writes them. */
export const RESUME_BASE = '/resume/vit-bokisch-resume'

export const resumeFiles = [
  { ext: 'pdf', label: 'PDF', hint: 'To print or attach', type: 'application/pdf' },
  {
    ext: 'docx',
    label: 'Word',
    hint: 'To edit or annotate',
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  },
  {
    ext: 'md',
    label: 'Markdown',
    hint: 'For notes and wikis',
    type: 'text/markdown; charset=utf-8',
  },
  {
    ext: 'txt',
    label: 'Plain text',
    hint: 'For application forms',
    type: 'text/plain; charset=utf-8',
  },
  {
    ext: 'json',
    label: 'JSON Resume',
    hint: 'For tools and scripts',
    type: 'application/json; charset=utf-8',
  },
] as const

export type ResumeExt = (typeof resumeFiles)[number]['ext']

export const VCARD_PATH = '/vit-bokisch.vcf'

/** The jsonresume.org schema, so other tools can read the data. */
export function jsonResume() {
  const work = [...openSourceRoles, ...roles].map((r) => ({
    name: r.company,
    position: r.title,
    ...(r.href ? { url: r.href } : {}),
    startDate: String(r.start),
    ...(r.end === null ? {} : { endDate: String(r.end) }),
    description: r.about,
    summary: r.headline,
    highlights: r.points,
  }))

  return {
    $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
    basics: {
      name: profile.name,
      label: profile.role,
      email: profile.email,
      url: SITE,
      summary: profile.summary,
      location: { city: 'Prague', countryCode: 'CZ' },
      profiles: socials.map((s) => ({ network: s.label, username: 'vitbokisch', url: s.href })),
    },
    work,
    education: education.map((e) => {
      const [startDate, endDate = startDate] = e.years.split('–')
      return { institution: e.school, area: e.field, startDate, endDate }
    }),
    skills: skills.map((s) => ({ name: s.label, keywords: s.items })),
    languages: languages.map((l) => ({ language: l.name, fluency: l.level })),
  }
}

/** vCard 3.0: the version every phone and mail client reads. Lines end in CRLF. */
export function vcard(): string {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N;CHARSET=UTF-8:Bokisch;Vít;;;',
    `FN;CHARSET=UTF-8:${profile.name}`,
    `TITLE:${profile.role.replace(',', '\\,')}`,
    `EMAIL;TYPE=INTERNET:${profile.email}`,
    `URL:${SITE}`,
    'ADR;TYPE=WORK:;;;Prague;;;Czechia',
    ...socials.map((s) => `X-SOCIALPROFILE;TYPE=${s.id}:${s.href}`),
    'END:VCARD',
    '',
  ].join('\r\n')
}
