# 🚗 Estética Automotiva: Premium Auto Care

Este é o repositório oficial do site institucional da **Estética Automotiva**, desenvolvido com o "Padrão Ouro" de performance, SEO e design.

---

## 🛠️ Stack Tecnológica (Gold Standard)

- **Framework:** Next.js 15 (App Router)
- **Estilização:** Tailwind CSS v4 + Design Tokens
- **Backend:** Supabase (Auth & Database)
- **Performance:** IntersectionObserver p/ Animações (Lighthouse 95+)
- **Segurança:** Headers nota A (CSP, HSTS)

---

## 📁 Estrutura do Projeto

```text
/
├── app/               # Rotas e Páginas (Server Components)
├── components/        # Componentes Reutilizáveis
│   ├── ui/            # Elementos base
│   ├── sections/      # Seções da Landing Page
│   └── common/        # Layout global
├── hooks/             # Lógica customizada (useScrollReveal)
├── lib/               # Configurações (supabase.ts)
├── public/assets/     # Mídia otimizada (images, icons, videos)
├── docs/              # Documentação técnica e briefing
├── .gitignore         # Proteção de arquivos sensíveis
└── README.md          # Guia principal
```

---

## 🚀 Como Iniciar

1. **Configuração Inicial:**
   - Preencha o [briefing.md](file:///c:/Users/Gabriel/Desktop/projetos/esteticaautomotiva/briefing.md) para alinhar o design.
   - Instale as dependências: `npm install`.
   - Configure o `.env.local` com as chaves do Supabase.

2. **Padrão de Desenvolvimento:**
   - Siga os [Aprendizados Técnicos](file:///c:/Users/Gabriel/Desktop/projetos/esteticaautomotiva/docs/master_guide.md).
   - Use o componente `<Image />` do Next.js para todas as fotos.

---

## 🔍 SEO e Performance

- Toda imagem deve ter a tag `alt` descritiva.
- Títulos (H1, H2) devem conter palavras-chave do nicho automotivo.
- As métricas do Lighthouse são monitoradas a cada deploy.

---
*Mantido por Gabriel - Inspirado no Ecossistema Connecx.*
"# esteticaautomotiva" 
