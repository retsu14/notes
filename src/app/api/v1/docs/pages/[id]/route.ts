import { docsControllers, handle } from "@/composition/http";

export const GET = handle(docsControllers.getPage);
export const PATCH = handle(docsControllers.updatePage);
export const DELETE = handle(docsControllers.deletePage);
