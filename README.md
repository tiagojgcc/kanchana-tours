# Kanchana Tours

Site de uma página do Kan (Kanchana Nawarathna), motorista e guia privado no Sri Lanka.

**Link (depois de publicar):** https://tiagojgcc.github.io/kanchana-tours/
Também abre noutra língua com `?lang=pt`, `?lang=es`, `?lang=fr` ou `?lang=si`.

Não tem servidor, base de dados nem custos. São ficheiros estáticos servidos pelo GitHub Pages.

## Publicar (uma vez)
1. *Settings → General → Danger Zone → Change visibility → Public* (o GitHub Pages gratuito só funciona em repositórios públicos).
2. *Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save*.
3. Esperar 1–2 minutos e abrir o link.

## Atualizar (3–4 vezes por ano)
| O quê | Onde |
|---|---|
| Número de avaliações e nota (5.0 · 56 / 11) | `assets/i18n.js` → `rating.ta` e `rating.g` em cada língua, e `index.html` |
| Avaliações em destaque | `assets/app.js` → lista `REVIEWS` (copiar o texto original, sem alterar) |
| Data "Updated December 2026" | `assets/i18n.js` → `rev.note` |
| Textos | `assets/i18n.js` (uma secção por língua) |
| Fotos | pasta `images/` (WebP, até ~1400 px, sem dados GPS) |

## Confirmar com o Kan antes de publicar
- [ ] Concorda com os textos, em especial com o do motorista de família quando está ocupado (FAQ).
- [ ] Autoriza a história e as fotos do almoço em casa da família (mencionada como sendo em Kandy).
- [ ] Línguas que fala (o site diz: inglês e cingalês).
- [ ] Rever a tradução em **cingalês** (`si` em `assets/i18n.js`), que foi feita sem revisão nativa.
- [ ] As fotos com clientes vêm do Instagram público dele; deve confirmar que os clientes não se importam.
- [ ] Ficha antiga no Tripadvisor que diz "This experience is no longer available": convém removê-la.

## Ficheiros
- `index.html`: estrutura da página
- `assets/style.css`: design
- `assets/i18n.js`: textos nas 5 línguas
- `assets/app.js`: avaliações, planeador de rota (gera a mensagem de WhatsApp) e efeitos
- `qr-kanchana-tours.png` / `.svg`: QR code para imprimir (carrinha, cartões)

## Créditos
- Contorno do mapa: Natural Earth (domínio público).
- Tipo de letra: Playfair Display (SIL Open Font License, ver `assets/fonts/`).
- Fotos: Kanchana Tours e clientes.
