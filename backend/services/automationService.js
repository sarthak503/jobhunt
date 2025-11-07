import db from "../db/sqlite.js";
import { findCompanyWebsite, scrapeAbout } from "./scrapeService.js";
import { generateEmail } from "./llmService.js";

export async function processContacts() {
  const contacts = await db.getPendingContacts();
  const results = [];

  for (const contact of contacts) {
    console.log(`🔍 Processing: ${contact.company}`);
    const site = await findCompanyWebsite(contact.company);
    const about = site ? await scrapeAbout(site) : "No info found";
    const email = await generateEmail(contact.company, about);

    await db.updateContact(contact.id, site, about, email);
    results.push({ company: contact.company, email });
  }

  return results;
}
