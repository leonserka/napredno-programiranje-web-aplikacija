export async function getJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    const error = new Error("Dohvat podataka nije uspio.");
    error.status = response.status;
    throw error;
  }
  return response.json();
}
