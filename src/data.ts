// Dados compartilhados do site.
export const REPO = 'https://github.com/Gabriel-Bastiani/ai-clipper-download'
export const DISCORD = 'https://discord.gg/NE6Q4MVpvD'
export const EMAIL = 'contatogabrielvalverde@gmail.com'
/** Data dos Termos e da Privacidade: tem que ser igual ao TERMS_VERSION do servidor de contas. */
export const LEGAL_DATE = '2026-12-19'

/** Versão atual, lida do feed público de atualizações na hora do build. */
export async function latest(): Promise<{ version: string; exe: string; date: string }> {
  try {
    const r = await fetch(`${REPO}/releases/latest/download/latest.json`)
    const j = await r.json()
    return { version: j.version, date: j.date, exe: `${REPO}/releases/download/v${j.version}/AI-Clipper-Setup-${j.version}.exe` }
  } catch {
    return { version: '', date: '', exe: `${REPO}/releases/latest` }
  }
}
