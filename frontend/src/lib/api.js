export async function postForm(url, body) {
  const response = await fetch(url, { method: "POST", body });
  const data = await response.json().catch(() => ({ message: "Unexpected server response." }));
  if (!response.ok) throw new Error(data.message || "Unable to submit the form.");
  return data;
}
