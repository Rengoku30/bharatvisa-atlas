# Contributing to BharatVisa Atlas

Thank you for helping keep **BharatVisa Atlas** accurate and useful for Indian students, travelers, and skilled professionals! Visa rules, fees, and licensing exams evolve regularly, so community contributions are especially valuable.

---

## Ways to Contribute

1. **Update Visa Rules, Fees, or Official Links** — Fix outdated embassy fees, processing times, or official portal URLs in `src/data/countriesBase.ts` or `src/data/deepDive/*.ts`.
2. **Add a New Deep-Dive Country Dossier** — Expand any of the ~195 base countries with full Student intake timelines and Job-by-Profession pathways.
3. **Add a New Profession Track** — Add realistic Indian migration pathways (e.g., licensing exams, visa subclasses, timelines, and INR estimates) to an existing deep-dive country.
4. **UI, Accessibility & Performance Improvements** — Improve 3D globe ergonomics, mobile UX, or add new planner tools.

---

## Local Development Setup

### Prerequisites
- **Node.js 20+** (LTS recommended) and **npm**

### Quick Start
```bash
# 1. Fork the repository and clone your fork
git clone https://github.com/<your-username>/bharatvisa-atlas.git
cd bharatvisa-atlas

# 2. Install dependencies
npm install

# 3. Start the local dev server (http://localhost:5173)
npm run dev
```

*(Windows users can also double-click `setup.bat` once, then `start.bat` to launch.)*

---

## Where Visa Data Lives

| File | What It Contains |
| --- | --- |
| `src/types/visa.ts` | TypeScript interfaces (`CountryVisaProfile`, `StudentTrack`, `JobProfessionTrack`, `ProfessionId`) |
| `src/data/countriesBase.ts` | Compact dataset for all ~195 countries (ISO codes, coordinates, visa ease, fees, official portals, VACs) |
| `src/data/deepDive/northAmerica.ts` | Deep-dive dossiers for USA & Canada |
| `src/data/deepDive/europe.ts` | Deep-dive dossiers for UK, Germany, Ireland, France, Netherlands, Italy, Sweden, Switzerland, Spain, Poland |
| `src/data/deepDive/asiaPacific.ts` | Deep-dive dossiers for Australia, New Zealand, Singapore, Japan, South Korea, Malaysia, Thailand, Vietnam, Indonesia |
| `src/data/deepDive/middleEastAndCorridors.ts` | Deep-dive dossiers for UAE, Saudi Arabia, Qatar, Oman, Bahrain, Kuwait, Russia, Mauritius, Maldives |
| `src/data/__tests__/dataIntegrity.test.ts` | Automated Vitest checks for ISO uniqueness, valid `https://` portals, and schema integrity |

### Data Quality Rules
- **Official Links First**: Every country's first portal entry (`tier: 'official'`) must be an official government or embassy `https://` URL — never a paid lookalike agency.
- **No Unverified Claims**: When updating fees, blocked account amounts, or salary thresholds, cite the official government announcement in your PR description.
- **Never Commit Secrets**: Keep any `.env` files, personal API keys, or local credentials strictly local (`.gitignore` excludes `.env*` and `.vercel/`).

---

## Pull Request Process

1. Create a descriptive branch from `main`:
   ```bash
   git checkout -b data/update-germany-blocked-account
   # or: git checkout -b feat/add-denmark-deep-dive
   # or: git checkout -b fix/mobile-drawer-scroll
   ```
2. Make your changes and verify everything passes locally:
   ```bash
   npm test
   npm run build
   ```
3. Commit with a clear, concise message (Conventional Commits style preferred: `feat:`, `fix:`, `data:`, `docs:`).
4. Push to your fork and open a Pull Request using the PR template.
   - For **data updates**, include the official government source URL.
   - For **UI changes**, attach a Desktop and/or Mobile screenshot.

Thank you for contributing!
