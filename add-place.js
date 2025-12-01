// api/add-place.js
import { Client } from "@notionhq/client";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(400).json({ error: "POST only" });
  }

  const { name, lat, lng, note } = req.body;

  if (!name || !lat || !lng) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const notion = new Client({ auth: process.env.NOTION_TOKEN });

  try {
    await notion.pages.create({
      parent: { database_id: process.env.NOTION_DATABASE_ID },
      properties: {
        Name: { title: [{ text: { content: name } }] },
        Lat: { number: lat },
        Lng: { number: lng },
        Note: { rich_text: [{ text: { content: note || "" } }] },
        CreatedAt: { date: { start: new Date().toISOString() } }
      }
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Notion API Error", detail: err });
  }
}
