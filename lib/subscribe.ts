const localEmails = new Set<string>();

async function getKv() {
  if (!process.env.KV_REST_API_URL) return null;
  try {
    const mod = await import("@vercel/kv");
    return mod.kv;
  } catch {
    return null;
  }
}

export async function saveEmail(
  email: string,
): Promise<{ success: boolean; message: string }> {
  const normalized = email.toLowerCase().trim();
  const kv = await getKv();

  if (kv) {
    // setnx returns 1 if key was set, 0 if it already existed
    const wasSet = await kv.setnx(`subscriber:${normalized}`, Date.now());
    if (!wasSet) {
      return { success: false, message: "This email is already on the list." };
    }
    return { success: true, message: "You're on the list!" };
  }

  // In-memory fallback for local dev
  if (localEmails.has(normalized)) {
    return { success: false, message: "This email is already on the list." };
  }
  localEmails.add(normalized);
  return { success: true, message: "You're on the list!" };
}
