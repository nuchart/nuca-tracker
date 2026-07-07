const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getDashboard(date = null) {
  let url = `${API_URL}?action=dashboard`;

  if (date) {
    url += `&date=${encodeURIComponent(date)}`;
  }

  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch dashboard data.");
  }

  return response.json();
}