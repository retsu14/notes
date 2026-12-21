import { handle, notesControllers } from "@/composition/http";

export const GET = handle(notesControllers.get);
export const PATCH = handle(notesControllers.update);
export const DELETE = handle(notesControllers.remove);
