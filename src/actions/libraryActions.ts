"use server";

import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function saveIdea(idea: { title: string; description: string; audience: string; stack: string; features?: string[] }) {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    return { success: false, error: "You must be signed in to save ideas." };
  }

  const id = crypto.randomUUID();
  try {
    const stmt = db.prepare(`
      INSERT INTO idea (id, userId, title, description, audience, difficulty, milestones, tags)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    stmt.run(
      id,
      session.user.id,
      idea.title,
      idea.description,
      idea.audience,
      "Intermediate",
      JSON.stringify(idea.features || []),
      idea.stack
    );

    return { success: true };
  } catch (error: any) {
    console.error("Save idea error:", error);
    return { success: false, error: error.message };
  }
}

export async function getSavedIdeas() {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    return { success: false, error: "Unauthorized", data: [] };
  }

  try {
    const stmt = db.prepare(`SELECT * FROM idea WHERE userId = ? ORDER BY createdAt DESC`);
    const ideas = stmt.all(session.user.id);
    return { success: true, data: ideas };
  } catch (error: any) {
    console.error("Get saved ideas error:", error);
    return { success: false, error: error.message, data: [] };
  }
}

export async function deleteIdea(id: string) {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    return { success: false, error: "Unauthorized" };
  }

  try {
    const stmt = db.prepare(`DELETE FROM idea WHERE id = ? AND userId = ?`);
    stmt.run(id, session.user.id);
    return { success: true };
  } catch (error: any) {
    console.error("Delete idea error:", error);
    return { success: false, error: error.message };
  }
}
