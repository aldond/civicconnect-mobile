# CivicConnect Frontend

Frontend repository for **CivicConnect – Smart Citizen Reporting & Engagement Platform**, a university Software Engineering project for citizens and public institutions in Albania.

> Vision: *Connecting Citizens, Institutions, and Communities through Technology.*

This repository contains both client applications. They communicate with the backend **only through the REST API** and never connect to the database directly.

| Folder | What it is | Stack |
|---|---|---|
| `mobile/` | Android and iOS app for citizens (and minimal staff views) | React Native, Expo, TypeScript, Expo Router |
| `admin-dashboard/` | Web dashboard for moderators, institution representatives, and administrators | React, Vite, TypeScript |
| `documentation/` | Project documents (SRS, UML, mockups, test specification, ...) | Markdown / exported files |

## Status

Early setup. Implemented so far: project skeletons that run, route groups for the four roles, Albanian string file, API base URL configuration, CI. All features are **planned** and tracked on the Trello board (cards DEV-05 to DEV-07, EP-02 to EP-09).

All user-facing text is Albanian (`mobile/src/i18n/sq.ts`). Code and documentation are in English.

## Getting started

Prerequisites: Node.js (LTS), npm. For the phone: the Expo Go app, or an Android emulator / iOS simulator.

### Mobile app

```bash
git clone https://github.com/aldond/civicconnect-mobile.git
cd civicconnect-mobile/mobile
npm install
cp .env.example .env      # set EXPO_PUBLIC_API_URL
npm start
```

Use `npm run typecheck` to check types.

Note: features that need native modules (for example maps or push notifications) may require a development build instead of Expo Go. This is tracked as a project risk.

### Admin dashboard

```bash
cd civicconnect-mobile/admin-dashboard
npm install
cp .env.example .env      # set VITE_API_URL
npm run dev               # http://localhost:5173
npm run build
```

## Structure

```
mobile/
  app/                 Expo Router screens: (auth), (citizen), (institution), (moderator)
  src/                 components, services (API client), hooks, store, types, utils, i18n
admin-dashboard/
  src/                 components, pages, layouts, services
documentation/
```

## Git workflow

See [CONTRIBUTING.md](CONTRIBUTING.md). In short: never commit to `main`, branch from `develop` as `feature/<name>`, open a pull request, get a review.

## Related

- Backend repository: https://github.com/aldond/civicconnect-backend
- Project board: https://trello.com/b/jJpDclbF/civicconnect-software-engineering-project

## Security

Never commit `.env` files or real credentials. Values prefixed `EXPO_PUBLIC_` or `VITE_` end up in the client bundle, so they must never be secrets.
