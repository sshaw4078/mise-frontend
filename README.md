# Mise

**Mise** (from *mise en place*, "everything in its place") is a recipe collection app. Browse and search community recipes, add your own with exact ingredient amounts, and save your favorites.

**Live site:** https://mise-recipess.netlify.app · **Backend repo:** https://github.com/sshaw4078/mise-backend

![Browse page](docs/browse.png)

## Overview

**Problem:** Recipes end up scattered across bookmarks, screenshots and cookbooks, and there's no easy way to find one by the ingredients you have.

**Goals:**
- One home for recipes, searchable by name, tag or ingredient
- Exact ingredient amounts stored as data, not loose text
- A clean, accessible interface that works on phones

## Features

- **Accounts:** register, log in and log out; the navbar greets you by name
- **Browse and search:** filter public recipes by name, ingredient or tag without reloading the page
- **Recipe pages:** ingredients, numbered steps, times and tags
- **Create and edit:** a form with add/remove ingredient rows, ingredient autocomplete, tags and public/private
- **Favorites:** save recipes with one click; My Recipes has tabs for your recipes and your favorites
- **Different views for guests and users:** protected pages redirect guests to log in, and only a recipe's author sees Edit and Delete

| Recipe page | Recipe form |
| --- | --- |
| ![Recipe page](docs/recipe.png) | ![Recipe form](docs/recipe-form.png) |

## Tech stack

React 19 · React Router 7 · Vite · CSS (custom properties, grid) · ESLint · deployed on Netlify

## Architecture

```
src/
  main.jsx               Renders the app inside AuthProvider and BrowserRouter
  App.jsx                All routes; protected ones are wrapped in ProtectedRoute
  api/client.js          apiFetch: one helper for every API call (token, JSON, errors)
  auth/
    AuthContext.jsx      Token and current user, plus register, login and logout
    ProtectedRoute.jsx   Sends guests to the login page
    Login.jsx, Register.jsx
  layout/
    Layout.jsx           Skip link, navbar and page content
    Navbar.jsx           Links that change when you log in
  pages/                 BrowsePage, RecipeDetailPage, RecipeFormPage, MyRecipesPage, NotFoundPage
  components/            RecipeCard, TagList, IngredientRow, FavoriteButton
  index.css              Theme colors and layout
```

**How data flows:** pages call `apiFetch`, which adds the login token and talks to the [Mise API](https://github.com/sshaw4078/mise-backend). `AuthContext` stores the token in `sessionStorage` and asks `GET /users/me` who is logged in, so any component can use `useAuth()` to read the current user.

**Accessibility:** labeled inputs, semantic headings and lists, visible focus outlines, `aria-pressed` on the favorite button, a skip-to-content link, and color contrast that passes WCAG checks. Lighthouse accessibility scores are recorded in [DECISIONS.md](DECISIONS.md), along with the reasoning behind other design choices.

## Getting started

Requires Node.js 22+ and the [Mise API](https://github.com/sshaw4078/mise-backend) running locally.

```bash
git clone https://github.com/sshaw4078/mise-frontend.git
cd mise-frontend
npm install
cp example.env .env          # VITE_API=http://localhost:3000
npm run dev                  # http://localhost:5173
```

Log in with the demo account `demo` / `password123`.

## Credits

Started from the [FullstackAcademy capstone-frontend](https://github.com/FullstackAcademy/capstone-frontend) template, which provided the React Router layout and the login and register pages.# Mise

**Mise** (from *mise en place*, "everything in its place") is a recipe collection app. Browse and search community recipes, add your own with exact ingredient amounts, and save your favorites.

**Live site:** https://mise-recipess.netlify.app · **Backend repo:** https://github.com/sshaw4078/mise-backend

![Browse page](docs/browse.png)

## Overview

**Problem:** Recipes end up scattered across bookmarks, screenshots and cookbooks, and there's no easy way to find one by the ingredients you have.

**Goals:**
- One home for recipes, searchable by name, tag or ingredient
- Exact ingredient amounts stored as data, not loose text
- A clean, accessible interface that works on phones

## Features

- **Accounts:** register, log in and log out; the navbar greets you by name
- **Browse and search:** filter public recipes by name, ingredient or tag without reloading the page
- **Recipe pages:** ingredients, numbered steps, times and tags
- **Create and edit:** a form with add/remove ingredient rows, ingredient autocomplete, tags and public/private
- **Favorites:** save recipes with one click; My Recipes has tabs for your recipes and your favorites
- **Different views for guests and users:** protected pages redirect guests to log in, and only a recipe's author sees Edit and Delete

| Recipe page | Recipe form |
| --- | --- |
| ![Recipe page](docs/recipe.png) | ![Recipe form](docs/recipe-form.png) |

## Tech stack

React 19 · React Router 7 · Vite · CSS (custom properties, grid) · ESLint · deployed on Netlify

## Architecture

```
src/
  main.jsx               Renders the app inside AuthProvider and BrowserRouter
  App.jsx                All routes; protected ones are wrapped in ProtectedRoute
  api/client.js          apiFetch: one helper for every API call (token, JSON, errors)
  auth/
    AuthContext.jsx      Token and current user, plus register, login and logout
    ProtectedRoute.jsx   Sends guests to the login page
    Login.jsx, Register.jsx
  layout/
    Layout.jsx           Skip link, navbar and page content
    Navbar.jsx           Links that change when you log in
  pages/                 BrowsePage, RecipeDetailPage, RecipeFormPage, MyRecipesPage, NotFoundPage
  components/            RecipeCard, TagList, IngredientRow, FavoriteButton
  index.css              Theme colors and layout
```

**How data flows:** pages call `apiFetch`, which adds the login token and talks to the [Mise API](https://github.com/sshaw4078/mise-backend). `AuthContext` stores the token in `sessionStorage` and asks `GET /users/me` who is logged in, so any component can use `useAuth()` to read the current user.

**Accessibility:** labeled inputs, semantic headings and lists, visible focus outlines, `aria-pressed` on the favorite button, a skip-to-content link, and color contrast that passes WCAG checks. Lighthouse accessibility scores are recorded in [DECISIONS.md](DECISIONS.md), along with the reasoning behind other design choices.

## Getting started

Requires Node.js 22+ and the [Mise API](https://github.com/sshaw4078/mise-backend) running locally.

```bash
git clone https://github.com/sshaw4078/mise-frontend.git
cd mise-frontend
npm install
cp example.env .env          # VITE_API=http://localhost:3000
npm run dev                  # http://localhost:5173
```

Log in with the demo account `demo` / `password123`.

## Credits

Started from the [FullstackAcademy capstone-frontend](https://github.com/FullstackAcademy/capstone-frontend) template, which provided the React Router layout and the login and register pages.# Mise

**Mise** (from *mise en place*, "everything in its place") is a recipe collection app. Browse and search community recipes, add your own with exact ingredient amounts, and save your favorites.

**Live site:** https://mise-recipess.netlify.app · **Backend repo:** https://github.com/sshaw4078/mise-backend

![Browse page](docs/browse.png)

## Overview

**Problem:** Recipes end up scattered across bookmarks, screenshots and cookbooks, and there's no easy way to find one by the ingredients you have.

**Goals:**
- One home for recipes, searchable by name, tag or ingredient
- Exact ingredient amounts stored as data, not loose text
- A clean, accessible interface that works on phones

## Features

- **Accounts:** register, log in and log out; the navbar greets you by name
- **Browse and search:** filter public recipes by name, ingredient or tag without reloading the page
- **Recipe pages:** ingredients, numbered steps, times and tags
- **Create and edit:** a form with add/remove ingredient rows, ingredient autocomplete, tags and public/private
- **Favorites:** save recipes with one click; My Recipes has tabs for your recipes and your favorites
- **Different views for guests and users:** protected pages redirect guests to log in, and only a recipe's author sees Edit and Delete

| Recipe page | Recipe form |
| --- | --- |
| ![Recipe page](docs/recipe.png) | ![Recipe form](docs/recipe-form.png) |

## Tech stack

React 19 · React Router 7 · Vite · CSS (custom properties, grid) · ESLint · deployed on Netlify

## Architecture

```
src/
  main.jsx               Renders the app inside AuthProvider and BrowserRouter
  App.jsx                All routes; protected ones are wrapped in ProtectedRoute
  api/client.js          apiFetch: one helper for every API call (token, JSON, errors)
  auth/
    AuthContext.jsx      Token and current user, plus register, login and logout
    ProtectedRoute.jsx   Sends guests to the login page
    Login.jsx, Register.jsx
  layout/
    Layout.jsx           Skip link, navbar and page content
    Navbar.jsx           Links that change when you log in
  pages/                 BrowsePage, RecipeDetailPage, RecipeFormPage, MyRecipesPage, NotFoundPage
  components/            RecipeCard, TagList, IngredientRow, FavoriteButton
  index.css              Theme colors and layout
```

**How data flows:** pages call `apiFetch`, which adds the login token and talks to the [Mise API](https://github.com/sshaw4078/mise-backend). `AuthContext` stores the token in `sessionStorage` and asks `GET /users/me` who is logged in, so any component can use `useAuth()` to read the current user.

**Accessibility:** labeled inputs, semantic headings and lists, visible focus outlines, `aria-pressed` on the favorite button, a skip-to-content link, and color contrast that passes WCAG checks. Lighthouse accessibility scores are recorded in [DECISIONS.md](DECISIONS.md), along with the reasoning behind other design choices.

## Getting started

Requires Node.js 22+ and the [Mise API](https://github.com/sshaw4078/mise-backend) running locally.

```bash
git clone https://github.com/sshaw4078/mise-frontend.git
cd mise-frontend
npm install
cp example.env .env          # VITE_API=http://localhost:3000
npm run dev                  # http://localhost:5173
```

Log in with the demo account `demo` / `password123`.

## Credits

Started from the [FullstackAcademy capstone-frontend](https://github.com/FullstackAcademy/capstone-frontend) template, which provided the React Router layout and the login and register pages.