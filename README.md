# Mounassabati — Listes de souhaits et réservation de cadeaux

Application web Full Stack qui simplifie les cadeaux d'événements (mariage, naissance, anniversaire…). L'organisateur crée sa liste en collant des liens de produits, partage un lien d'invitation, et chaque invité réserve le cadeau de son choix, sans doublon.

## Fonctionnalités

- **Événements** : création, modification, image de couverture, message de partage
- **Import automatique de produits** : il suffit de coller le lien d'un article, son nom, son image et son prix sont récupérés (Puppeteer, Microlink)
- **Invitations** par lien unique : l'invité rejoint l'événement et consulte la liste
- **Réservation de cadeaux** : un cadeau ne peut être réservé qu'une fois, même si plusieurs invités essaient au même moment
- **Notifications** dans l'application
- **Authentification** par e-mail et code OTP, ou avec **Google** (OAuth 2.0)
- **Mot de passe oublié** avec code envoyé par e-mail
- **Espace administrateur** : statistiques, gestion des utilisateurs, événements, cadeaux et réservations

## Technologies

| Domaine | Outils |
| --- | --- |
| Frontend | Next.js (App Router), React, Tailwind CSS, Heroicons, Axios |
| Backend | Node.js, Express |
| Base de données | PostgreSQL, Prisma ORM |
| Authentification | JWT, Passport (Google OAuth 2.0), bcrypt, codes OTP |
| Images | Cloudinary, Multer |
| E-mails | Nodemailer (SMTP) |
| Scraping | Puppeteer, Microlink |

## Lancer le projet

Prérequis : Node.js 20 ou plus récent et une base PostgreSQL.

### Backend

```bash
cd backend
npm install
```

Crée un fichier `backend/.env` :

```env
DATABASE_URL=postgresql://user:password@localhost:5432/mounassabati
PORT=5000
JWT_SECRET=
FRONTEND_URL=http://localhost:3000

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
SMTP_FROM=
```

Applique les migrations, puis démarre le serveur :

```bash
npx prisma migrate dev
npm run dev
```

L'API tourne sur http://localhost:5000

### Frontend (nouveau terminal)

```bash
cd frontend
npm install
```

Crée un fichier `frontend/.env.local` :

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
INTERNAL_API_URL=http://localhost:5000/api
```

```bash
npm run dev
```

L'application s'ouvre sur http://localhost:3000

## API

| Préfixe | Rôle |
| --- | --- |
| `/api/auth` | Connexion, OTP, Google, profil, mot de passe oublié |
| `/api/events` | Événements de l'utilisateur |
| `/api/gifts` | Cadeaux d'un événement, import depuis un lien |
| `/api/invitations` | Rejoindre un événement par son lien |
| `/api/reservations` | Réserver ou annuler un cadeau |
| `/api/notifications` | Notifications |
| `/api/admin` | Statistiques et modération |

## Structure

```
backend/
├── server.js
├── prisma/            Schéma et migrations (User, Event, Gift, Invitation, Reservation, Notification…)
└── src/
    ├── app.js
    ├── config/        Cloudinary, Passport
    ├── controllers/
    ├── routes/
    ├── middleware/    Authentification et rôle administrateur
    └── lib/           Prisma, envoi d'e-mails
frontend/
├── app/
│   ├── (dashboard)/   Tableau de bord, événements, cadeaux, réservations, profil, admin
│   ├── invite/[token] Page d'invitation
│   └── login, register
├── components/
└── hooks/
```
