import { db } from './index.ts';
import { userProfiles, userSkills, businessScenarios, projects, roadmapActions } from './schema.ts';
import { eq } from 'drizzle-orm';

export async function getProfile() {
  try {
    const rows = await db.select().from(userProfiles).limit(1);
    return rows[0] || null;
  } catch (error) {
    console.error("Database query failed [getProfile]:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}

export async function upsertProfile(data: {
  name: string;
  grade?: string;
  school?: string;
  role?: string;
  bio?: string;
  location?: string;
  interests?: string;
}) {
  try {
    const existing = await getProfile().catch(() => null);
    if (existing) {
      const updated = await db
        .update(userProfiles)
        .set({
          ...data,
          updatedAt: new Date(),
        })
        .where(eq(userProfiles.id, existing.id))
        .returning();
      return updated[0];
    } else {
      const inserted = await db
        .insert(userProfiles)
        .values({
          name: data.name,
          grade: data.grade || 'Class 10',
          school: data.school || 'Sunbeam Mau',
          role: data.role || 'Student',
          bio: data.bio || '',
          location: data.location || 'Mau, Uttar Pradesh',
          interests: data.interests || '',
        })
        .returning();
      return inserted[0];
    }
  } catch (error) {
    console.error("Database mutation failed [upsertProfile]:", error);
    throw new Error("Database mutation failed. Please try again later.", { cause: error });
  }
}

export async function getAllUserSkills() {
  try {
    return await db.select().from(userSkills);
  } catch (error) {
    console.error("Database query failed [getAllUserSkills]:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}

export async function getAllBusinessScenarios() {
  try {
    return await db.select().from(businessScenarios);
  } catch (error) {
    console.error("Database query failed [getAllBusinessScenarios]:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}

export async function getAllProjects() {
  try {
    return await db.select().from(projects);
  } catch (error) {
    console.error("Database query failed [getAllProjects]:", error);
    throw new Error("Database query failed. Please try again later.", { cause: error });
  }
}
