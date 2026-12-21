/** Nominal typing: `type NoteId = Brand<string, "NoteId">` cannot be mixed up with another id. */
export type Brand<T, TName extends string> = T & { readonly __brand: TName };
