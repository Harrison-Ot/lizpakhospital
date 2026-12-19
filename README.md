# Lizpak Hospital website

A responsive informational website and client presentation for Lizpak Hospital in Suneka, Kisii County, Kenya. It introduces the hospital, provides visit-planning information, presents a proposed care-category guide, and gives visitors a way to prepare a general enquiry.

> **Presentation status:** `src/content/hospital.ts` currently sets `presentationSettings.isDemo` to `true`. Contact details, leadership profiles, imagery, and service availability include sample or illustrative content. Proposed services are not claims that Lizpak provides them. Have hospital management verify and approve public content before launch.

## Contents

- [Features](#features)
- [Architecture](#architecture)
- [Routes](#routes)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Editing site content](#editing-site-content)
- [Assets and video slots](#assets-and-video-slots)
- [Configuration and deployment](#configuration-and-deployment)
- [Current scope and launch review](#current-scope-and-launch-review)

## Features

- Home page with an introduction, location context, service previews, video slots, and visit calls to action.
- About page with editable draft story, purpose and values, sample leadership profiles, and illustrative photography.
- Twelve proposed care categories with a reusable detail-page template and questions visitors can ask.
- Patient information page with general visit-planning pointers.
- Contact page with location context, a Suneka map, contact details, and an enquiry composer.
- Privacy notice draft, custom not-found page, page metadata, sitemap, and `robots.txt`.
- Responsive shared navigation and footer, locally hosted images, and custom font setup.

## Architecture

This is a **Next.js 16 App Router** application using React 19 and TypeScript. It is a content-focused website: there is no database, CMS, authentication, API route, or server-side enquiry delivery integration in the current project.

```mermaid
flowchart TD
  Browser[Visitor browser] --> Routes[Next.js App Router]
  Routes --> Layout[src/app/layout.tsx<br/>metadata, fonts, shared shell]
  Layout --> Pages[Route page components]
  Pages --> Components[src/components<br/>shared UI and interactive pieces]
  Pages --> Content[src/content/hospital.ts<br/>typed hospital and service content]
  Pages --> Public[public/images and public/videos<br/>static media]
  Components --> Content
  Contact[ContactComposer client component] --> Mailto[Visitor email application via mailto]
```

### Rendering and data flow

- Route files under `src/app` define pages using the App Router. Most page components are server-rendered React components and import shared typed content directly.
- `src/app/layout.tsx` provides the document metadata, font variables, global stylesheet, skip link, header, and footer around each route.
- `src/content/hospital.ts` is the central editable content module. It exports the hospital profile, navigation, proposed service records, presentation videos, demo contact values, and a launch checklist.
- `src/components` contains reusable presentation components. `SiteHeader` and `ContactComposer` are client components because they use interactive state and browser APIs; other components can render on the server.
- Public assets are served directly from `public/`, using root-relative paths such as `/images/hallway.jpg`.
- The dynamic service route resolves `[slug]` against the central proposed service list, generates its route params and metadata, and calls `notFound()` for unknown slugs.

### Contact behavior and privacy boundary

The enquiry composer does not post to a server. While demo mode is enabled or a recipient email is missing, it tells the visitor that enquiries cannot be sent. Once configured, it opens a prefilled `mailto:` draft in the visitor's email app; the visitor reviews and sends it there. Do not describe this as an online form submission or a message received by the hospital. The composer warns visitors not to include private health information.

## Routes

| URL | Purpose |
| --- | --- |
| `/` | Main presentation homepage |
| `/home` | Legacy route that redirects to `/` |
| `/about` | Hospital introduction, draft story, values, and sample leadership |
| `/services` | Proposed care-category catalogue |
| `/services/[slug]` | Detail guide for a proposed category |
| `/patient-information` | General visit-planning information |
| `/contact` | Contact details, Suneka map, and enquiry composer |
| `/privacy` | Draft privacy notice for management review |
| `/sitemap.xml` | Sitemap generated from the public page list |
| `/robots.txt` | Robots rules referencing the sitemap |

## Project structure

```text
.
├── public/
│   ├── images/                  # Local presentation imagery
│   └── videos/                  # Optional approved MP4 video slots
├── src/
│   ├── app/
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── home/page.tsx         # Redirects legacy /home to /
│   │   ├── patient-information/page.tsx
│   │   ├── privacy/page.tsx
│   │   ├── services/page.tsx
│   │   ├── services/[slug]/page.tsx
│   │   ├── layout.tsx            # Global shell and metadata
│   │   ├── page.tsx              # Homepage
│   │   ├── globals.css           # Global styles and design tokens
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── not-found.tsx
│   ├── components/               # Shared UI and client interactions
│   └── content/hospital.ts       # Typed, editable site content
├── next.config.ts
├── package.json
└── tsconfig.json
```

The `@/*` TypeScript path alias maps to `src/*`.

## Getting started

### Requirements

- Node.js compatible with the installed Next.js 16 release.
- npm (the repository includes `package-lock.json`).

### Install and run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The development server supports hot reload while files are edited.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve a previously created production build |
| `npm run lint` | Run ESLint |

## Editing site content

Edit [`src/content/hospital.ts`](src/content/hospital.ts) to update shared hospital information, navigation, about copy, contact fields, hours, service entries, presentation videos, and launch checklist. Types for service records and verification status are defined in the same file. A service has a stable `slug`, descriptions, suggested visit questions, optional image, and verification status.

### Before publishing

1. Verify the official public name, address, map pin, phone, email, opening hours, and social links with Lizpak.
2. Review the about-page story, mission, vision, values, and leadership names, roles, biographies, and portraits. Remove sample profiles or replace them with approved details.
3. Confirm every proposed service, description, availability statement, and image with hospital management. Keep unconfirmed categories clearly identified.
4. Replace sample contact information and set `presentationSettings.isDemo` to `false` only when the intended public content and email recipient are ready. With a real recipient configured, enquiries open in the visitor's mail application.
5. Review the privacy notice against actual hosting and data practices, and obtain approval for identifiable photography and video.

The same content module exports a `launchChecklist` with additional content review tasks.

## Assets and video slots

- Put approved local images in `public/images/` and reference them as `/images/<filename>`.
- The homepage has two optional video slots. Add approved MP4 files using the exact names below:
  - `public/videos/lizpak-hospital-tour.mp4`
  - `public/videos/lizpak-team-welcome.mp4`
- `VideoStories` checks whether each configured file exists. If it does, the site renders a native video player; otherwise it shows a poster-backed placeholder.
- Get appropriate permission before publishing identifiable staff or patient imagery.

See [`public/videos/README.md`](public/videos/README.md) for the video-slot notes.

## Configuration and deployment

This project is configured for a static export hosted on Cloudflare Pages. The Pages build creates the deployable site in `out/`.

### Cloudflare Pages settings

Connect the Git repository to Cloudflare Pages and use these settings:

| Setting | Value |
| --- | --- |
| Framework preset | Next.js (Static HTML Export) or None |
| Build command | `npm run build` |
| Build output directory | `out` |
| Root directory | `/` |
| Node.js version | `22` or later |
| Deploy command | Leave unset (Pages deploys the output directory) |

Set `NEXT_PUBLIC_SITE_URL` in the Pages production environment to the canonical public origin, such as `https://www.example.org`. It is embedded at build time and used for metadata, sitemap URLs, and the robots sitemap reference. If unset, those locations use `https://lizpak.example` as a placeholder.

Cloudflare Pages builds from the repository with:

```bash
npm ci
npm run build
```

The generated `out/` directory contains the site to deploy. In Cloudflare, create a **Pages** project connected to this repository. Do not use a Workers build/deploy command such as `npx wrangler deploy` or the Worker preset: those commands run OpenNext and expect a server bundle under `.next`, while this project deliberately outputs static files under `out`. If the project was created as a Worker, create a Pages project instead and use the settings above.

`public/_redirects` preserves the legacy `/home` redirect, and `public/_headers` sets basic security response headers. Since this is a static export, server-only Next.js features are unavailable. Next.js image optimization is disabled; images are served as static files. Tailwind CSS 4 is configured through Turbopack. Google fonts are configured through `next/font/google`, so production builds need network access to fetch font files unless they are otherwise available to the build environment.

## Current scope and launch review

- This repository implements an informational and presentation website, not clinical services, emergency response, appointment booking, patient records, payment, or a patient portal.
- The service catalogue is proposed content and must not be read as confirmation that those services are available.
- Contact enquiry preparation uses the visitor's email application; no message is stored or sent by a site backend.
- Contact information, exact hospital directions, map pin, service availability, hours, leadership details, image approvals, and final privacy wording need owner review.
- `src/app/sitemap.ts` currently lists the main public pages; service detail URLs are not added to that sitemap.

## Technology

- [Next.js](https://nextjs.org/) 16.5.1 with App Router
- [React](https://react.dev/) 19.3.1
- [TypeScript](https://www.typescriptlang.org/) 5
- [Tailwind CSS](https://tailwindcss.com/) 4, with additional site styling in `src/app/globals.css`
- ESLint with the Next.js configuration
