"use client";

import Link from "next/link";
import { useContext, useMemo, useState } from "react";
import { DEFAULT_SETTINGS } from "../../../domain/site-settings";
import { NightOwl } from "./night-owl";
import { NotebookTree } from "./docs-frame";
import { challengePages, question } from "./challenge";
import styles from "./library.module.css";

export function Discovery({ introduction }: { introduction: string }) {
  const tree = useContext(NotebookTree);
  const pages = useMemo(() => challengePages(tree), [tree]);
  const [round, setRound] = useState(0);
  const [pick, setPick] = useState("");
  const clue = question(pages, round);
  const solved = clue && pick === clue.answer.id;
  const tagline = introduction !== DEFAULT_SETTINGS.tagline && introduction;
  return (
    <>
    <header className={styles.cover} id="challenge">
      <NightOwl solved={!!solved} />
      <div className={styles.challenge}>
        {clue ? <>
          <h1>Guess the lesson</h1>
          <p className={styles.clue} aria-live="polite">{clue.answer.summary}</p>
          <div className={styles.choices} role="group" aria-label="Which lesson matches the clue?">
            {clue.choices.map(node => (
              <button key={node.id} aria-pressed={pick === node.id} disabled={!!solved && pick !== node.id}
                onClick={() => setPick(node.id)} data-correct={solved && node.id === pick}>
                {node.title}
              </button>
            ))}
          </div>
          <div className={styles.response}>
            <span role="status">{solved ? <>Correct! <Link href={`/docs/${clue.answer.path}`}>Read the lesson</Link></> :
              pick ? "Try another answer." : "Choose the matching title."}</span>
            <button onClick={() => { setPick(""); setRound(n => n + 1); }}>Next clue <span aria-hidden="true">↻</span></button>
          </div>
        </> : <><h1>Explore the library</h1><p>{tagline || "Lessons, examples and notes from class."}</p></>}
      </div>
    </header>
    {clue && tagline && <p className={styles.introduction}>{tagline}</p>}
    </>
  );
}
