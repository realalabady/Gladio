# Gladio

Arabic (RTL) storefront for smartphones, iPhone and Android. React 19, TypeScript, Vite, Firebase.

## Run

```bash
npm install
cp .env.example .env   # fill in the Firebase web config
npm run dev
```

The store lives at `stores/gladio` in the `estore2` Firestore database and the
`estore-8f76b-storage2` bucket of the shared Firebase project. Read [SHARED-DB.md](SHARED-DB.md)
before touching data, rules or functions. Visual rules are in [BRAND.md](BRAND.md).

## Deploy

Set every variable from `.env.example` in the host's environment (Vercel or Firebase Hosting).
Without `VITE_STORE_ID=gladio` no product appears. Never deploy `functions` from this repo.
