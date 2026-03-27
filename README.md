# 🎓 Shree Sigandooreswari Educational Trust - Portal

Welcome to the premium frontend repository for the **Shree Sigandooreswari Educational Trust**. This project has been freshly architected to deliver a high-end, immersive web experience matching top-tier university standards.

## 🚀 Tech Stack

This portal is built for extreme performance, smooth interaction, and visual excellence:
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations & Routing Interactions**: Framer Motion
- **Language**: TypeScript

## 🛠️ How to Run Locally

To get the development server running on your machine:

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 🎯 Codeathon Hit-List

You are taking over an ultra-premium UI shell. Your mission is to connect the dots and make it fully functional. Please complete the following 3 tasks:

### 1. Fix Routing to Zero Dead Ends
Ensure that every button, call-to-action (CTA), and link correctly points to an existing page. There should be absolutely no broken links or 404 dead ends across the Home, About, Academics, and Contact pages.

### 2. Make the Admissions Form Functional
The `ContactPage` (`src/app/contact/page.tsx`) features a magnetic, glassmorphic admissions form. You must wire this form up to capture user inputs (Name, Email, Phone, Course, Message) and temporarily save them to the browser's `localStorage`. Build a small success state (a toast or animated message) upon clicking "Submit Application".

### 3. Map the UI Components to the JSON Database
We have scaffolded an initial database file at `src/data/universityData.json`. Replace the hardcoded data arrays in:
- `AcademicsPage` (`src/app/academics/page.tsx`) -> Map the course flip cards to the `courses` array.
- `InteractiveTimeline` (`src/components/InteractiveTimeline.tsx`) -> Map the timeline nodes to the `timeline` array.

Good luck!
