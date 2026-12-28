import { docsControllers, handle, handlePublic } from "@/composition/http";

export const GET = handlePublic(docsControllers.public.settings);
export const PUT = handle(docsControllers.updateSettings);
