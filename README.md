# BharatVisa Atlas

An interactive **3D rotating globe** web application showing global visa pathways for **Indian passport holders** across **~195 countries**, complete with **30 deep-dive Student & Work-by-Profession dossiers**, official vs. third-party portal transparency, backwards intake/move planners, and INR cost estimators.

### Live Demo
**[https://rengoku30.github.io/bharatvisa-atlas/](https://rengoku30.github.io/bharatvisa-atlas/)**

---

## Screenshots

### Interactive 3D Globe (Indian Passport Access)
![BharatVisa Atlas — Interactive 3D Globe](docs/screenshots/desktop-globe.png)

### Profession & Quick-Lens Filtering (*For Indian Doctors*)
![BharatVisa Atlas — Best Countries for Indian Doctors](docs/screenshots/doctors-filter.png)

### Deep-Dive Country Dossier (*Germany — Doctor Approbation Track & Backwards Timeline*)
![BharatVisa Atlas — Germany Doctor Dossier](docs/screenshots/germany-dossier.png)

---

## Key Features

- **Interactive 3D Rotating Globe**: Built with `globe.gl` + bundled offline `world-atlas` TopoJSON, featuring India-origin animated flight arcs, distinct color highlights for selected countries & active filters, and graceful WebGL fallback.
- **~195 World Destinations**: Visa-Free, Visa on Arrival (VOA), eVisa/eTA, and Embassy Visa access for Indian passport holders, with max stay, processing times, fees in INR, and required documents.
- **30 Deep-Dive Destination Dossiers**: USA, Canada, UK, Germany, Ireland, France, Netherlands, Italy, Sweden, Switzerland, Spain, Poland, Australia, New Zealand, Singapore, Japan, South Korea, Malaysia, Thailand, Vietnam, Indonesia, UAE, Saudi Arabia, Qatar, Oman, Bahrain, Kuwait, Russia, Mauritius, and Maldives.
- **Work Visas by Top Indian Professions**: Dedicated tracks for **Software Engineers/Tech**, **Doctors (MBBS/MD)**, **Nurses**, **Core Engineers**, **Finance/CA**, **Researchers/PhD**, and **Hospitality & Skilled Trades** — including licensing exams (`USMLE`, `PLAB`, `AMC`, `Approbation`, `DHA`, `NCLEX`, `DataFlow`), visa subclasses, salary bands, and average end-to-end timelines.
- **Student Visa & Backwards Target-Date Planner**: Pick a target arrival/intake month to calculate recommended start and end dates for exams, university applications, blocked accounts/GIC, and biometrics.
- **Official vs. Authorized VAC vs. Third-Party Portals + Scam Shield**: Clearly separates official government sites, authorized partners (VFS Global, BLS, TLScontact), and optional third-party facilitators with India-specific scam-avoidance alerts.
- **Side-by-Side Country Comparator**: Compare up to 3 countries on Tourist, Student, or any Work Profession track.
- **INR Cost Estimator & Persistent Printable Checklists**: Estimate upfront fees + proof of funds in `₹ INR` (Single vs. Applicant + Spouse) and track checklist progress automatically in `localStorage` with clean PDF/Print export.
- **Responsive Desktop & Mobile UX**: Full desktop command bar + bottom filter dock, and mobile bottom sheet + bottom navigation bar.

---

## Quick Start

### Option A — Standard CLI
```bash
git clone https://github.com/Rengoku30/bharatvisa-atlas.git
cd bharatvisa-atlas
npm install
npm run dev
```
Open `http://localhost:5173`.

### Option B — Windows One-Click Launchers
1. Double-click **`setup.bat`** once to install dependencies and verify the build.
2. Double-click **`start.bat`** anytime to start the dev server and open the app.

### Tests & Production Build
```bash
npm test       # Runs Vitest dataset & ISO integrity suite
npm run build  # TypeScript check + Vite production bundle
```

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4
- **3D Visualization**: `globe.gl`, `three`, `topojson-client`, `world-atlas`
- **Icons & Testing**: `lucide-react`, `vitest`
- **Deployment**: GitHub Pages (via GitHub Actions)

---

## Contributing

Contributions — especially visa rule updates, fee corrections, new deep-dive countries, and profession tracks — are very welcome!

Please read **[CONTRIBUTING.md](CONTRIBUTING.md)** for setup instructions, data quality guidelines, and our Pull Request checklist.

---

## Disclaimer

Visa policies, embassy fees, exchange rates, and licensing rules change frequently. Always verify final requirements directly on the official government or embassy portal linked inside each country dossier.

## License

[MIT](LICENSE)
