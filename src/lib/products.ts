/**
 * What Hallcraft offers today and what is still planned. The Products and
 * Company Verification pages both read from here. Only list something as live
 * once it works on the deployed site.
 */
export const liveProducts = [
  {
    name: "Floor plan studio",
    audience: "For planners and venues",
    copy: "Draw a room at its real dimensions and place staging, tables, bars and walkways. Overlaps, blocked entrances and narrow walkways are flagged as you move things, so an attractive layout is also a workable one.",
    points: ["Real dimensions", "Live room checks", "Undo and redo"],
  },
  {
    name: "Layout generator",
    audience: "For the first draft",
    copy: "Describe the event, the guest count and the room size. Hallcraft drafts three measured layouts to compare, and every object in the one you pick stays editable.",
    points: ["Three options per brief", "Fully editable", "Event templates included"],
  },
  {
    name: "Item library",
    audience: "For the people who build the room",
    copy: "A measured catalogue of tables, chairs, staging, screens and bars, each with a real footprint: the difference between a mood board and a plan.",
    points: ["Measured footprints", "Custom items", "Reusable across events"],
  },
  {
    name: "Seating and capacity",
    audience: "For the front of house",
    copy: "Seats belong to tables. Add, resize or remove a table and the seat count updates against your guest count, with a flag when guests are left without a seat.",
    points: ["Seats per table", "Live capacity", "Unseated guest alerts"],
  },
  {
    name: "Plan exports",
    audience: "For everyone else",
    copy: "Send one exact plan instead of a sketch and a description. The venue, caterer and production team all read the same measurements.",
    points: ["PNG image", "Printable PDF", "Plan data file"],
  },
];

export const plannedFeatures = [
  "Shared plan links that open on any device",
  "Named guest lists with seat assignments",
  "Team accounts with edit, comment and view permissions",
  "Importing venue drawings and photos",
  "Guest movement and budget estimates",
];
