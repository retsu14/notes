import { handle, notesControllers } from "@/composition/http";

export const GET = handle(notesControllers.list);
export const POST = handle(notesControllers.create);
