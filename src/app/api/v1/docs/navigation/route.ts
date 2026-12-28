import { docsControllers, handlePublic } from "@/composition/http";

export const GET = handlePublic(docsControllers.public.navigation);
