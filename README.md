# Samplyfi Assignments

## Overview
Two React apps that fetch and display 10 user profiles from JSONPlaceholder with avatars from DiceBear.

- Assignment 1: React basics + Bootstrap.
- Assignment 2: Ant Design + responsive grid + edit modal.

## Tech
- React (Create React App)
- Data: https://jsonplaceholder.typicode.com/users
- Avatars: `https://api.dicebear.com/6.x/avataaars/svg?seed={username}&mood=happy`
- A1: Bootstrap 4 (CDN), SpinKit
- A2: Ant Design, Ant Icons, SpinKit

## Structure
- `Assignment 1/` (CRA)
  - `src/App.js`, `src/UserCard.js`, `src/App.css`
- `Assignment 2/` (CRA)
  - `src/App.js`, `src/App.css`

## Assignment 1
- Fetch users on mount (useEffect).
- Show loader + error states.
- Horizontal Bootstrap cards:
  - Big name, then: Email, Phone, Company, Website, Address.
  - Subtle spacing, stronger shadow.
  - Avatar (200x200), background grey.
- Avatar: DiceBear avataaars (happy mood) seeded by username.

## Assignment 2
- Ant Design UI: `Row/Col`, `Card`, `Tooltip`, `Modal`, `Form`, `Input`.
- Responsive grid: `xs=24 sm=12 md=8 lg=6`.
- Card shows only: Name, Email, Phone, Website.
- Actions:
  - Like: red outlined heart (off) -> red solid heart (on).
  - Edit: modal with fields (Name, Email, Phone, Website) updating parent state.
  - Delete: removes card.
- Avatar 200x200, text/icons black.

## Run
- Assignment 1:
  - `cd "D:\Career\Projects\Samplyfi\Assignment 1"`
  - `npm install`
  - `npm start`
- Assignment 2:
  - `cd "D:\Career\Projects\Samplyfi\Assignment 2"`
  - `npm install`
  - `npm start`

## Deploy (Vercel)
```bash
npm install -g vercel
npm run build
cd build
vercel --prod
```
```
