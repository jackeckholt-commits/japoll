// Use the same saved ratings as the final maps so archived totals agree.
async function loadArchive() {
  const response = await fetch("data/races.json", { cache: "no-store" });
  if (!response.ok) throw new Error("Could not load final predictions");
  const data = await response.json();
  for (const key of ["senate", "house", "governor"]) {
    const map = data.maps[key];
    const totals = map.projectedTotals || {
      dem: map.races.filter(race => race.active && race.party === "dem").length,
      rep: map.races.filter(race => race.active && race.party === "rep").length
    };
    document.querySelector(`[data-archive-dem="${key}"]`).textContent = totals.dem;
    document.querySelector(`[data-archive-rep="${key}"]`).textContent = totals.rep;
  }
  document.querySelector("[data-archive-date]").textContent = `Final ratings saved ${new Date(data.updatedAt).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}.`;
}

loadArchive().catch(() => {
  document.querySelector("[data-archive-date]").textContent = "Select a race above to view its final map.";
});
