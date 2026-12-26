![AI Clipper](images/banner.png)

# AI Clipper

**Corta lives e vídeos em clipes verticais com IA, direto no seu computador.** Você revisa e aprova; ele publica nas suas contas do YouTube, TikTok, Instagram e Facebook. *(English and Español below.)*

**Site:** https://www.aiclipper.com.br · **[⬇ Baixar para Windows](https://github.com/Gabriel-Bastiani/ai-clipper-download/releases/latest)** · **[Discord](https://discord.gg/NE6Q4MVpvD)**

Este repositório guarda o site público do AI Clipper (páginas, Política de Privacidade e Termos de Uso). O programa é instalado pelo [repositório de download](https://github.com/Gabriel-Bastiani/ai-clipper-download); o código-fonte do programa é privado.

![Tela de Revisão do AI Clipper](public/shots/revisao.jpg)

## O que o AI Clipper faz

- Grava lives da Twitch e da Kick na hora, pega a última live, os clipes mais vistos do canal, links e vídeos do computador.
- A IA roda no seu PC: transcreve a fala, lê o chat e os picos de áudio e escolhe os melhores momentos.
- Gera clipes 9:16 com legenda, texto chamativo, título, descrição e hashtags. Detecta e tira música protegida.
- Quatro enquadramentos, com escolha por clipe: jogo inteiro, ampliado ou com a câmera em cima.
- Capa automática, no momento que você escolher ou com uma imagem fixa por conta (YouTube e Facebook).
- Nada é publicado sem a sua aprovação, no app ou pelo Telegram.
- No TikTok, por enquanto o app só publica em privado; para sair público, ele prepara tudo e você posta à mão.
- Métricas dos clipes publicados voltam para o app, e o juiz de IA aprende com elas.
- **Privado de verdade:** vídeos e clipes ficam no seu computador e nunca passam pelo servidor do AI Clipper, que guarda a conta, os seus registros em texto e as conexões feitas sem chaves. O que vai para ele está na Política de Privacidade.
- Português, English e Español.

| Painel | Métricas |
|---|---|
| ![Painel](public/shots/painel.jpg) | ![Métricas](public/shots/metricas.jpg) |

Prints da versão 1.16, com nomes e números de exemplo.

## Políticas

- [Política de Privacidade](https://www.aiclipper.com.br/pt/privacy)
- [Termos de Uso](https://www.aiclipper.com.br/pt/terms)
- [Licença de uso do programa (EULA)](https://github.com/Gabriel-Bastiani/ai-clipper-download/blob/main/LICENSE.txt)
- [Segurança: como relatar um problema](SECURITY.md)
- Contato: contatogabrielvalverde@gmail.com

## O site

Feito com [Astro](https://astro.build) e [Tailwind CSS](https://tailwindcss.com), publicado na [Vercel](https://vercel.com) a cada envio para `main`. O endereço antigo no GitHub Pages redireciona para o site novo.

```powershell
bun install
bun run dev      # site em http://localhost:4321
bun run build    # gera a pasta dist
```

## Licença

© 2026 AI Clipper. Todos os direitos reservados: veja [LICENSE.txt](LICENSE.txt). Componentes de terceiros: [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).

O AI Clipper é um produto independente, sem vínculo, apoio ou patrocínio do TikTok, YouTube, Google, Meta, Twitch, X, Telegram ou Discord. As marcas pertencem aos seus donos.

---

### English

AI Clipper cuts live streams and videos into vertical clips with AI, entirely on your computer. You review and approve; it publishes to your own YouTube, TikTok, Instagram and Facebook accounts. This repository holds the public website: https://www.aiclipper.com.br. **[Download for Windows](https://github.com/Gabriel-Bastiani/ai-clipper-download/releases/latest)**. Policies: [Privacy Policy](https://www.aiclipper.com.br/privacy), [Terms of Service](https://www.aiclipper.com.br/terms), [Security](SECURITY.md). All rights reserved: see [LICENSE.txt](LICENSE.txt).

### Español

AI Clipper corta directos y vídeos en clips verticales con IA, todo en tu ordenador. Tú revisas y apruebas; publica en tus propias cuentas de YouTube, TikTok, Instagram y Facebook. Este repositorio guarda el sitio público: https://www.aiclipper.com.br/es/. **[Descargar para Windows](https://github.com/Gabriel-Bastiani/ai-clipper-download/releases/latest)**. Políticas: [Privacidad](https://www.aiclipper.com.br/es/privacy), [Términos](https://www.aiclipper.com.br/es/terms), [Seguridad](SECURITY.md). Todos los derechos reservados: mira [LICENSE.txt](LICENSE.txt).
