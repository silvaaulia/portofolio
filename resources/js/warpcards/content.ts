/** Every word on the cards. Each value list has four entries: the start and the three steps it rolls through */
export const SHUTTER = {
  label: "Fitness Analysis",
  chip: "01",
  values: ["Member", "Metrics", "Fitness", "Level"],
  unit: "LARAVEL / MYSQL",
  ruler: ["DATA", "INPUT", "MODEL", "TEST", "RESULT", "SCORE", "LEVEL", "REPORT"],
};

export const APERTURE = {
  label: "KPI Management",
  chip: "02",
  values: ["Tasks", "Targets", "Review", "Report"],
  gauge: "WORKFLOW",
};

export const ISO = {
  label: "Lorong Temu",
  chip: "03",
  values: ["Menu", "Dish", "Price", "Order"],
  unit: "DIGITAL MENU",
  bars: ["MENU", "FOOD", "DRINK", "PRICE", "ORDER", "VISIT", "TABLE", "WEB"],
};

export const WHITE_BALANCE = {
  label: "DevTools",
  chip: "04",
  from: 1,
  range: 23,
  unit: "TOOLS",
  light: ["FORMAT", "CONVERT", "VALIDATE"],
  ends: ["01", "24"],
};

export const FOCUS = {
  label: "Warehouse App",
  chip: "05",
  from: 4,
  range: 3,
  unit: "STEPS",
  caption: "MOBILE FLOW",
  scale: ["BATCH", "PICK", "SCAN", "CHECK", "DONE", "GO"],
};

/** What the stage shows, for screen readers */
export const description =
  "Selected IT projects shown as an animated carousel: Fitness Analysis Expert System, KPI Management System, Lorong Temu, DevTools, and Warehouse Operations App.";
