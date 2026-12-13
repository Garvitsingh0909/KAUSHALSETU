# Kaushal Setu

A student-focused digital platform mapping skills to real-world opportunities, career paths, and micro-ventures. **Powered by G-ONE.**

## Key Features

- **Portal Access & Onboarding**
  - Password-gated student portal entry (`VITE_PORTAL_PASSWORD`, defaulting to `Student@123`) with a dedicated **Website Details** view and Light/Dark theme support.
  - **30-Question Interest Diagnostic** on first login to identify strengths, interests, and tailored pathways (retakable anytime).
- **Skills & Verified Assessments**
  - **Skills Explorer & Skill DNA**: Browse multi-domain skills and track verified mastery.
  - **Skill Assessments**: Interactive skill tests that validate proficiency and unlock higher-fit opportunities.
- **Opportunity Mapping & Venture Planning**
  - **Opportunity Explorer & Compare**: Discover, filter, and side-by-side compare opportunities matched to your current skills.
  - **What Can I Build & Skill-to-Income Map**: Combination engine showing actionable projects and income paths from your existing skillset.
  - **Business Builder**: Interactive planner and simulator for student-led micro-businesses.
- **Guided Execution & Gamification**
  - **G-ONE Insights**: Personalized guidance and next-step recommendations based on your profile and assessments.
  - **My Roadmap & My Projects**: Step-by-step milestone tracking and project logs.
  - **Kaushal Arena**: XP, rank tiers, daily/milestone quests, streak tracking with shields, trophy cabinet, and standings.
- **Privacy-First Local Storage & Backups**
  - All student data is stored locally in browser `localStorage` with zero external database setup required.
  - Export and restore complete workspaces anytime as portable `.json` backup files from the **Profile** page.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 6
- **Styling**: Tailwind CSS v4, Lucide Icons, Motion
- **Routing & Charts**: React Router v7, Recharts

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
git clone <your-repository-url>
cd <repository-folder>
npm install
