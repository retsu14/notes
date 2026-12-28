import { docsControllers, handle } from "@/composition/http";

export const GET = handle(docsControllers.getRevision);
