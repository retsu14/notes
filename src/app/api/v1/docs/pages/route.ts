import { docsControllers, handle } from "@/composition/http";

export const GET = handle(docsControllers.listPages);
export const POST = handle(docsControllers.createPage);
