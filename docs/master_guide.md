# 🧠 Master Guide: Perfeição Técnica (Estética Automotiva)

Este guia consolida os aprendizados do projeto Connecx adaptados para este site.

---

## ⚡ 1. Performance (Lighthouse 95+)

### Imagens e Mídia
- **Obrigatório:** Usar `next/image`.
- **Formato:** O `next.config.ts` deve habilitar `AVIF` e `WebP`.
- **Placeholder:** Usar `blur` para melhorar o LCP (Largest Contentful Paint).

### Animações (GPU Accelerated)
- Não use bibliotecas pesadas de animação.
- Use o hook customizado `useScrollReveal.ts` com a API `IntersectionObserver`.
- Use propriedades que não forçam o reflow: `transform` (scale, translate) e `opacity`.

---

## 🔍 2. SEO Automotivo

### JSON-LD (Schema.org)
Implemente o Schema de `AutoBodyShop` ou `AutoRepair` para que o Google entenda o nicho local.

### Estrutura de Títulos
- `<h1>`: Estética Automotiva em [Nome da Cidade] | [Diferencial]
- `<h2>`: Serviços de Detalhamento Automotivo
- `<h3>`: Vitrificação, Polimento, Higienização...

---

## 🔐 3. Segurança

- **CSP:** Bloquear scripts de terceiros não autorizados.
- **X-Frame-Options:** `DENY` para evitar clickjacking.
- **Supabase RLS:** Garantir que apenas o admin possa editar os preços ou o portfólio.

---

## 📁 4. Organização de Assets

- `public/assets/images/cars/`: Fotos dos veículos.
- `public/assets/images/team/`: Fotos da equipe/estúdio.
- `public/assets/icons/`: Ícones minimalistas (Lucide React preferencialmente).

---
*Este documento é o cérebro técnico do projeto.*
