import axios from "axios";
import * as cheerio from "cheerio";

// Find company website via DuckDuckGo (no paid API)
export async function findCompanyWebsite(company) {
  try {
    const query = `https://duckduckgo.com/html/?q=${encodeURIComponent(company + " official site")}`;
    const { data } = await axios.get(query);
    const match = data.match(/<a[^>]+href="(https:\/\/[^"]+)"/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

// Scrape 'About Us' info
export async function scrapeAbout(website) {
  if (!website) return "";

  const possibleUrls = [website + "/about", website + "/company", website];
  for (const url of possibleUrls) {
    try {
      const { data } = await axios.get(url, { timeout: 8000 });
      const $ = cheerio.load(data);
      const about =
        $('meta[name="description"]').attr("content") ||
        $("p").first().text();
      if (about) return about.trim().slice(0, 500);
    } catch {
      continue;
    }
  }
  return "";
}
