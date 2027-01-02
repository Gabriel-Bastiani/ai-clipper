// Dados compartilhados do site.
export const REPO = 'https://github.com/Gabriel-Bastiani/ai-clipper-download'
export const DISCORD = 'https://discord.gg/NE6Q4MVpvD'
export const EMAIL = 'contatogabrielvalverde@gmail.com'
/** Data dos Termos e da Privacidade: tem que ser igual ao TERMS_VERSION do servidor de contas.
 *  PROVISÓRIA nesta versão: o texto mudou, então no dia do lançamento troque pela data do dia, aqui e nos lugares listados no PR. */
export const LEGAL_DATE = '2027-01-01'
/** Dias de aviso antes de um recurso gratuito virar pago. Aparece nos Termos (item 9) e na pergunta "É grátis?", nos 3 idiomas. */
export const PAID_NOTICE_DAYS = 30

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

/** Aviso de cadastros pausados na página de download. Desligado: o cadastro fica aberto na 2.0.0. Só ligar junto com a chave signup_open do servidor de contas. */
export const SIGNUP_PAUSED: boolean = false
/** A conta só é exigida da 2.0.0 em diante: antes disso, o aviso de cadastros não aparece. */
export function needsAccount(version: string) {
  return Number(version.split('.')[0]) >= 2
}

/** Lugar da conta e da Comunidade no topo, no menu do celular e no rodapé. Vazio = não aparece.
 *  Quando existirem, coloque o caminho sem idioma ('/conta', '/comunidade') ou um endereço completo (https://...). */
export const LOGIN_URL: string = ''
export const COMMUNITY_URL: string = ''
