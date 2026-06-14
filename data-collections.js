// Hierarchical collections data for Eastbrook Collection Discovery.
// Tree of folders + items at the leaves. Anchored on a fully-fleshed-out
// "Coastal Adaptation Photographs" collection; the other lobby cards point
// to the same tree (placeholder) so the flow stays demonstrable.

window.LD_COLLECTIONS_FULL = (() => {
  const P = {
    forest:  ["#1f3a2e", "#406b51", "#a8c2b0"],
    teal:    ["#1f4a4d", "#5a9ba0", "#bfd9da"],
    oxblood: ["#6a1f23", "#a44a4a", "#e6b4ad"],
    amber:   ["#8a4a1f", "#c08b4a", "#e7c79a"],
    plum:    ["#3a2b56", "#8a76b7", "#d6cce7"],
    ink:     ["#1c1814", "#5c544a", "#c4baa8"],
    slate:   ["#3b465e", "#7a8aa6", "#c8d2e0"],
  };

  // helper: produce a small items array with sensible titles
  const items = (titles, type, pal, prefix) =>
    titles.map((t, i) => ({
      id: `${prefix}-i${i + 1}`,
      type,
      title: t,
      palette: pal,
      callNumber: `${prefix} · Box ${Math.floor(i / 4) + 1} · F.${(i % 4) + 1}`,
      year: 2014 + (i % 11),
    }));

  const rotterdam = items(
    [
      "Maeslantkering stress test, 2014",
      "Boompjes promenade, 2017",
      "Hoboken cross-channel, 2018",
      "Rijnhaven dock, 2019",
      "Erasmusbrug at dawn, 2021",
      "Katendrecht walkway, 2022",
      "Noordereiland flood line, 2023",
      "Wilhelminapier, 2024",
    ],
    "Photograph",
    P.forest,
    "ROTT"
  );

  const miami = items(
    [
      "Brickell Bay seawall test, 2016",
      "Miami Beach pump station, 2017",
      "Allapattah, 2018",
      "Little River, 2019",
      "South Beach king tide, 2020",
      "Virginia Key, 2021",
      "Coconut Grove, 2022",
      "Sunset Harbour, 2023",
      "Edgewater, 2023",
      "Liberty City, 2024",
      "Coral Gables, 2024",
      "Wynwood, 2024",
    ],
    "Photograph",
    P.teal,
    "MIA"
  );

  const lagos = items(
    [
      "Eko Atlantic site, 2019",
      "Bar Beach reclamation, 2021",
      "Lekki Peninsula, 2022",
      "Victoria Island, 2024",
    ],
    "Photograph",
    P.amber,
    "LAG"
  );

  const jakarta = items(
    [
      "Pluit pumping station, 2017",
      "Muara Baru, 2019",
      "Kapuk Muara, 2020",
      "Pluit Dam, 2022",
      "Sunda Kelapa, 2023",
      "Pantai Indah Kapuk, 2024",
    ],
    "Photograph",
    P.oxblood,
    "JKT"
  );

  const press = items(
    [
      "FT — Cities and the rising tide (2022)",
      "Le Monde — Rotterdam, ville-laboratoire (2021)",
      "NYT — Living with water (2023)",
      "The Atlantic — Quiet retreat (2025)",
      "El País — Sevilla y el calor (2024)",
      "Süddeutsche — Norddeich Land Unter (2023)",
      "Folha — Recife em foco (2024)",
      "Guardian — Inside Eko Atlantic (2024)",
    ],
    "News article",
    P.ink,
    "PRESS"
  );

  const maps = items(
    [
      "Rotterdam port master plan, 2012",
      "Maeslantkering schematic, 2014",
      "Lagos Marina survey, 2018",
      "Jakarta giant seawall plan, 2019",
      "Miami stormwater overlay, 2020",
      "Pacific NW retreat planning, 2021",
      "New Orleans flood control, 2022",
      "Mekong delta projections, 2023",
    ],
    "Map",
    P.slate,
    "MAP"
  );

  const oral = items(
    [
      "Dr. K. Adesanya — interview, 2022",
      "M. Pereira — Rotterdam planner, 2021",
      "S. Reyes — Miami activist, 2023",
      "Y. Ouattara — Lagos engineer, 2024",
    ],
    "Audio",
    P.plum,
    "ORAL"
  );

  const siteReports = items(
    [
      "Maeslantkering — annual report 2018",
      "Eko Atlantic — environmental impact, 2020",
      "Miami Beach — sea-level rise study, 2021",
      "Jakarta NCICD — phase 2 assessment, 2022",
      "Mekong adaptation — UNDP report, 2023",
    ],
    "Document",
    P.ink,
    "SITE"
  );

  const correspondence = items(
    [
      "M. Adesanya → IPCC AR7 working group, 2024",
      "Wexler endowment — acquisition memo, 2014",
      "Letters from a Rotterdam planner, 2017–2019",
    ],
    "Letter",
    P.amber,
    "CORR"
  );

  // The full hierarchy
  const COASTAL = {
    id: "coastal-adaptation",
    name: "Coastal Adaptation Photographs",
    shortName: "Coastal Adaptation",
    dates: "2000–2024",
    contributor: "Mira K. Adesanya",
    repository: "Wexler Special Collections",
    extent: "3,840 photographs · 220 contact sheets · 88 negatives",
    language: "English, Dutch, Portuguese",
    callNumber: "MS-2078",
    linearFeet: "8.4 lin. ft.",
    type: "ARCHIVAL MATERIAL",
    palette: P.forest,
    itemCount: 4148,
    summary:
      "A two-decade visual record of coastal adaptation across 47 cities — from the Rotterdam Maeslantkering trials to community-led seawall projects on the Gulf Coast. Includes field photographs, contact sheets, oversized maps, press clippings, and oral history sessions with municipal planners, engineers, and residents.",
    scope: [
      "Field photography across 47 coastal cities (2000–2024)",
      "Oversized maps and master-plan blueprints",
      "Press clippings in English, Dutch, French, Portuguese",
      "Audio recordings of practitioner interviews",
      "Project correspondence, working notes, and contact sheets",
    ],
    children: [
      {
        id: "field-studies",
        name: "Field Studies",
        palette: P.forest,
        children: [
          { id: "rotterdam",    name: "Rotterdam",    palette: P.forest,  items: rotterdam },
          { id: "miami",        name: "Miami",        palette: P.teal,    items: miami },
          { id: "lagos",        name: "Lagos",        palette: P.amber,   items: lagos },
          { id: "jakarta",      name: "Jakarta",      palette: P.oxblood, items: jakarta },
          { id: "new-orleans",  name: "New Orleans",  palette: P.plum,    items: items(["French Quarter, 2019", "Lower 9th Ward, 2020", "Lake Pontchartrain, 2021", "Algiers Point, 2022", "Bayou St. John, 2023", "Treme, 2023", "Bywater, 2024", "Mid-City, 2024", "Marigny, 2024"], "Photograph", P.plum, "NOLA") },
        ],
      },
      { id: "press",         name: "Press & Media",    palette: P.ink,   items: press },
      { id: "maps",          name: "Maps & Plans",     palette: P.slate, items: maps },
      { id: "oral",          name: "Oral Histories",   palette: P.amber, items: oral },
      { id: "site-reports",  name: "Site Reports",     palette: P.ink,   items: siteReports },
      { id: "correspondence",name: "Correspondence",   palette: P.amber, items: correspondence },
    ],
  };

  // Three prototype collections — each demonstrates a different navigation layout.
  // Layout assignments are intentional: each archive's structure plays to that layout's strengths.
  const COASTAL_FULL = COASTAL;  // V1 — deep field hierarchy + heavy faceting => persistent dual rails

  // Build two more sibling collections (lighter trees, different palettes) that still
  // use the same fully-built drill-down content for demo purposes.
  const WEXLER = {
    ...COASTAL,
    id: "wexler-maps",
    name: "Wexler Cartographic Collection",
    shortName: "Wexler Cartographic",
    dates: "1740–1968",
    contributor: "Jonas Wei (curator)",
    repository: "Wexler Special Collections",
    extent: "8,910 sheets · 412 atlases · 96 globes",
    language: "English, French, Dutch, Portuguese",
    callNumber: "MAP-1140",
    linearFeet: "22.1 lin. ft.",
    palette: P.slate,
    itemCount: 8910,
    summary:
      "Maritime charts, urban plans, and engineering surveys from the Atlantic basin spanning two centuries of cartography. Includes hand-coloured plates, mariners' atlases, and 20th-century planning overlays donated by the Wexler estate in 1971.",
    scope: [
      "Hand-coloured maritime charts (1740–1820)",
      "Urban plans of European port cities",
      "Engineering surveys and coastal profiles",
      "Atlases and globe gores",
      "Planning overlays and reclamation diagrams",
    ],
  };

  const FACULTY = {
    ...COASTAL,
    id: "faculty-papers",
    name: "Eastbrook Faculty Papers",
    shortName: "Faculty Papers",
    dates: "1912–present",
    contributor: "Various contributors",
    repository: "Eastbrook University Archives",
    extent: "3,201 folders · 142 boxes · 22 oversize",
    language: "English",
    callNumber: "FAC-A001",
    linearFeet: "142.4 lin. ft.",
    palette: P.amber,
    itemCount: 3201,
    summary:
      "Working papers, correspondence, lecture notes, and unpublished drafts from 187 Eastbrook faculty across the sciences and humanities. A living archive: new accessions are added every term from emeritus contributors.",
    scope: [
      "Working papers and unpublished drafts",
      "Inter-departmental correspondence",
      "Lecture notes and seminar transcripts",
      "Reading lists and syllabi (1912–2024)",
      "Photographs, audio of public lectures",
    ],
  };

  // Lobby cards — the three prototype collections
  const LOBBY = [
    {
      id: "coastal-adaptation",
      name: "Coastal Adaptation Photographs",
      dateRange: "2000–2024",
      blurb: "Field photography, maps, oral histories, and press from 47 coastal cities. Deep finding-aid work; persistent hierarchy and filters are both needed at once.",
      itemCount: 4148,
      palette: P.forest,
      coverKind: "mosaic-4",
      prototypeLayout: "v1",
      prototypeLabel: "Three-column",
      prototypeBlurb: "Hierarchy & filters always visible side-by-side.",
    },
    {
      id: "wexler-maps",
      name: "Wexler Cartographic Collection",
      dateRange: "1740–1968",
      blurb: "Maritime charts and urban plans across two centuries. Lean shell; user picks one navigator panel at a time — hierarchy *or* filters — from a slim rail.",
      itemCount: 8910,
      palette: P.slate,
      coverKind: "hero",
      prototypeLayout: "v2",
      prototypeLabel: "Rail + panel",
      prototypeBlurb: "Slim activity rail · one panel at a time.",
    },
    {
      id: "faculty-papers",
      name: "Eastbrook Faculty Papers",
      dateRange: "1912–present",
      blurb: "Working papers, correspondence, drafts from 187 faculty. Balanced single-column nav with [Hierarchy | Filters] tabs — both modes one click apart.",
      itemCount: 3201,
      palette: P.amber,
      coverKind: "mosaic-4",
      prototypeLayout: "v4",
      prototypeLabel: "Tabbed column",
      prototypeBlurb: "One column · tabs switch between modes.",
    },
  ];

  return { LOBBY, COASTAL: COASTAL_FULL, WEXLER, FACULTY, P };
})();
