export default async function GetAllPostData(page = 1, limit = 9) {
  try {
    const url = `https://backend-triplawtest.vercel.app/site/blog?page=${page}&limit=${limit}`;

    const response = await fetch(url, {
      next: { revalidate: 3600 },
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
