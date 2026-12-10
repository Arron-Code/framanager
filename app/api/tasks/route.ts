import { eq } from "drizzle-orm";
import { getDb } from "../../../db";
import { tasks } from "../../../db/schema";

export async function PATCH(request: Request) {
  try {
    const { id, done } = (await request.json()) as {
      id?: number;
      done?: boolean;
    };
    if (!Number.isInteger(id) || typeof done !== "boolean") {
      return Response.json(
        { error: "id (integer) and done (boolean) are required" },
        { status: 400 }
      );
    }

    const [task] = await getDb()
      .update(tasks)
      .set({ done })
      .where(eq(tasks.id, id as number))
      .returning();
    if (!task) {
      return Response.json({ error: "Task not found" }, { status: 404 });
    }
    return Response.json({ task });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return Response.json({ error: message }, { status: 500 });
  }
}
