import { subscribeSchema } from "@/lib/validators";
import { saveEmail } from "@/lib/subscribe";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Invalid JSON body." }, { status: 400 });
  }

  const result = subscribeSchema.safeParse(body);
  if (!result.success) {
    const message = result.error.issues[0]?.message ?? "Invalid input.";
    return Response.json({ message }, { status: 400 });
  }

  const { success, message } = await saveEmail(result.data.email);

  if (!success) {
    return Response.json({ message }, { status: 409 });
  }

  return Response.json({ message }, { status: 201 });
}
