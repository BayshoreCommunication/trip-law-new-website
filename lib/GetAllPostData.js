export default async function GetAllPostData(page = 1, limit = 9) {
  try {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });
    const url = `https://backend-triplawtest.vercel.app/site/blog?${params.toString()}`;

    const response = await fetch(url, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      throw new Error(`Blog API responded with status ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching blog data:", error);
    return { data: [], pagination: null };
  }
}
