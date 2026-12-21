import { docsControllers, handlePublic } from "@/composition/http";

export const POST = handlePublic(docsControllers.public.feedback);
