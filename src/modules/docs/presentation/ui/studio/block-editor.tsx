"use client";

import { BlockNoteSchema, defaultBlockSpecs, filterSuggestionItems, insertOrUpdateBlockForSlashMenu } from "@blocknote/core";
import { SuggestionMenuController, getDefaultReactSlashMenuItems, createReactBlockSpec, useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css";
import { useEffect, useState } from "react";
import type { Block } from "../../../domain/blocks";

const KINDS = ["note", "tip", "warning"] as const;

/** "Good to know" box. Stored as a normal block ({type:"callout", props:{kind}}) and rendered by the public renderer. */
const createCallout = createReactBlockSpec(
  {
    type: "callout",
    propSchema: { kind: { default: "note", values: KINDS } },
    content: "inline",
  },
  {
    render: ({ block, editor, contentRef }) => (
      <div className="bn-callout" data-kind={block.props.kind}>
        <select
          contentEditable={false}
          aria-label="Callout type"
          value={block.props.kind}
          onChange={(e) => editor.updateBlock(block, { type: "callout", props: { kind: e.target.value as (typeof KINDS)[number] } })}
        >
          {KINDS.map((k) => <option key={k} value={k}>{k}</option>)}
        </select>
        <div className="bn-callout-text" ref={contentRef} />
      </div>
    ),
  },
);

const schema = BlockNoteSchema.create({ blockSpecs: { ...defaultBlockSpecs, callout: createCallout() } });

export default function BlockEditor({ initial, onChange }: { initial: Block[]; onChange: (blocks: Block[]) => void }) {
  const editor = useCreateBlockNote({
    schema,
    initialContent: initial.length ? (initial as never) : undefined,
  });
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const read = () => setTheme(document.documentElement.dataset.docsTheme === "dark" ? "dark" : "light");
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-docs-theme"] });
    return () => mo.disconnect();
  }, []);

  return (
    <BlockNoteView editor={editor} theme={theme} slashMenu={false} onChange={() => onChange(editor.document as unknown as Block[])}>
      <SuggestionMenuController
        triggerCharacter="/"
        getItems={async (query) =>
          filterSuggestionItems(
            [
              ...getDefaultReactSlashMenuItems(editor),
              {
                title: "Callout",
                subtext: "A highlighted note, tip or warning",
                aliases: ["note", "tip", "warning", "good to know"],
                group: "Basic blocks",
                onItemClick: () => insertOrUpdateBlockForSlashMenu(editor, { type: "callout" }),
              },
            ],
            query,
          )
        }
      />
    </BlockNoteView>
  );
}
