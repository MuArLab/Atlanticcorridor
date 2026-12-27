# ATLANTIC CORRIDOR

Site vitrine — [atlanticcorridor.ma](https://atlanticcorridor.ma)

## Stack

- Next.js (App Router) + TypeScript strict
- Tailwind CSS
- React Hook Form + Zod
- Resend (contact API — Phase 4)
- Framer Motion + Lucide

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Configuration

Copy `.env.example` to `.env.local` and fill Resend variables when ready.

## Content

All French copy lives in `/content` (`site.ts`, `services.ts`, `projects.ts`).

## Langues

Le site existe en français (`/`), anglais (`/en`) et espagnol (`/es`).

- Le français s'écrit dans les pages : `t("Texte français")`.
- Les traductions sont dans `content/translations.ts`, et dans `content/translations-ui.ts` pour le menu et le formulaire, rangées par texte français.
- Modifier un texte français : le changer dans la page **et** dans la clé du fichier de traductions, avec ses versions `en` et `es`. Une traduction manquante fait échouer `npm run build`.
