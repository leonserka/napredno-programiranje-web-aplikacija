export async function getJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error("Dohvat podataka nije uspio.");
  }
  return response.json();
}
