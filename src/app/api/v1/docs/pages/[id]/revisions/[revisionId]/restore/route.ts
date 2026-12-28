import { docsControllers, handle } from "@/composition/http";

export const POST = handle(docsControllers.restoreRevision);
