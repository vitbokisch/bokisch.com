import { inflateRawSync } from 'node:zlib'

import { describe, expect, it } from 'vitest'

import { profile, SITE } from '../src/content/profile.ts'
import { education, openSourceRoles, roles } from '../src/content/work.ts'
import { jsonResume, resumeFiles, vcard } from '../src/resume/files.ts'
import { renderResume } from '../src/resume/render.ts'

const text = (bytes: Uint8Array) => new TextDecoder().decode(bytes)

/** One file out of a .docx, which is a zip. */
function zipPart(bytes: Uint8Array, path: string): string {
  const file = Buffer.from(bytes)
  const name = file.indexOf(path)
  const header = name - 30
  const start = name + file.readUInt16LE(header + 26) + file.readUInt16LE(header + 28)

  return inflateRawSync(file.subarray(start)).toString('utf8')
}

/** The main part of a .docx, as plain text. */
const wordText = (bytes: Uint8Array) =>
  zipPart(bytes, 'word/document.xml')
    .replace(/<[^>]+>/g, '')
    .replaceAll('&amp;', '&')

const everything = [...openSourceRoles, ...roles]
  .map((r) => r.company)
  .concat(
    education.map((e) => e.school),
    profile.name,
    profile.email,
  )

describe('resume downloads', () => {
  it.each(['md', 'txt', 'json'] as const)(
    '%s names every employer, project and school',
    async (ext) => {
      // Plain text sets the name in capitals.
      const body = text(await renderResume(ext)).toLowerCase()
      for (const name of everything) expect(body).toContain(name.toLowerCase())
    },
  )

  it('docx names every employer, project and school', async () => {
    const body = wordText(await renderResume('docx'))
    for (const name of everything) expect(body).toContain(name)
  })

  it('md starts with the name', async () => {
    expect(text(await renderResume('md')).startsWith(`# ${profile.name}\n`)).toBe(true)
  })

  it('pdf fits one page', async () => {
    const pdf = Buffer.from(await renderResume('pdf')).toString('latin1')
    expect(pdf.startsWith('%PDF-')).toBe(true)
    expect(pdf.match(/\/Type \/Page\b/g)).toHaveLength(1)
  })

  it('pdf and docx link to the email address and the site', async () => {
    const pdf = Buffer.from(await renderResume('pdf')).toString('latin1')
    const word = zipPart(await renderResume('docx'), 'word/_rels/document.xml.rels')
    for (const href of [`mailto:${profile.email}`, SITE]) {
      expect(pdf).toContain(href)
      expect(word).toContain(href)
    }
  })

  it('covers every file the page links to', async () => {
    for (const f of resumeFiles) {
      expect((await renderResume(f.ext)).length).toBeGreaterThan(1000)
    }
  })
})

describe('structured data', () => {
  it('JSON Resume leaves the end date out of current roles', () => {
    const { work } = jsonResume()
    expect(work.find((w) => w.name === 'Pyreon')).not.toHaveProperty('endDate')
    expect(work.find((w) => w.name === 'Exaforce')).toMatchObject({
      startDate: '2024',
      endDate: '2025',
    })
  })

  it('the vCard ends every line in CRLF', () => {
    expect(
      vcard()
        .split('\r\n')
        .filter((l) => l.includes('\n')),
    ).toEqual([])
    expect(vcard()).toContain(`EMAIL;TYPE=INTERNET:${profile.email}`)
  })
})
