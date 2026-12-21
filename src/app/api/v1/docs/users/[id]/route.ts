import { docsControllers, handle } from "@/composition/http";

export const PATCH = handle(docsControllers.changeRole);
