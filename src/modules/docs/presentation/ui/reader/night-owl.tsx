import styles from "./library.module.css";
import motion from "./owl.module.css";

export function NightOwl({ solved = false, className = styles.sky }: { solved?: boolean; className?: string }) {
  return <svg className={className} viewBox="0 0 580 400" fill="none" aria-hidden="true" data-solved={solved}>
    <defs>
      <linearGradient id="dusk" x1="0" x2="0" y1="0" y2="1">
        <stop stopColor="#b993ea" stopOpacity="0"/><stop offset="1" stopColor="#f7b396"/>
      </linearGradient>
      <linearGradient id="plume" x1="0" y1="0" x2=".8" y2="1">
        <stop stopColor="#b996ff"/><stop offset="1" stopColor="#67339c"/>
      </linearGradient>
      <path id="spark" d="M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10" fill="#ffdfa0"/>
      <path id="pine" d="M0 0l-12 32h6l-14 25h10l-15 28h50L10 57h10L6 32h6Z"/>
    </defs>
    <path d="M0 116H580V400H0z" fill="url(#dusk)"/>
    <circle cx="419" cy="125" r="105" fill="#ffc892" opacity=".09"/>
    <circle cx="419" cy="125" r="87" fill="#ffdd8d"/>
    <path d="M342 165c40-12 76 6 105-4s73-18 119 0H342Zm16-45H227q33-18 68-9t63 9" fill="#ffe8c4" opacity=".55"/>
    <g fill="#fff2d1">{Array.from({ length: 42 }, (_, i) => <circle key={i} cx={25+(i*133)%546} cy={10+(i*79)%212} r={i%3===0?1.8:1} />)}</g>
    <g className={`${styles.stars} ${motion.stars}`}><use href="#spark" x="184" y="68"/><use href="#spark" x="516" y="97"/><use href="#spark" x="93" y="192"/><use href="#spark" x="318" y="36"/></g>
    <path d="m0 308 128-96 85 51 130-71 81 34 125-75 31 14v235H0Z" fill="#7957ab"/>
    <path d="m0 277 117-32 74 35 97-43 109 34 112-62 71 21v170H0Z" fill="#503378"/>
    <g fill="#35245e">{[0,1,2,3,4,5,6,7,8,9].map(i=><use href="#pine" key={i} transform={`translate(${465+i*14} ${262-i*8+(i%3)*12}) scale(1.35)`}/>)}</g>
    <path d="M0 335Q93 291 198 337T419 316Q490 282 580 271V400H0Z" fill="#27194b"/>
    <g fill="#211744"><use href="#pine" transform="translate(512 215) scale(1.6)"/><use href="#pine" transform="translate(557 149) scale(2.4)"/><use href="#pine" transform="translate(102 250) scale(1.5)"/></g>
    <g stroke="#211744" strokeWidth="4" strokeLinejoin="round">
      <path d="M136 394 180 358H437L480 394Z" fill="#9762e8"/>
      <path d="M137 394h345v30H137" fill="#6a46a8"/>
      <path d="m176 329 226-15 23 41-247 22q-24-10-2-48Z" fill="#ffb66f"/>
      <path d="m190 337 213-15 10 25-224 19q-15-10 1-29Z" fill="#fff0cc"/>
      <path d="m212 359 160-13m-91 1 107-10" stroke="#ce9268" strokeWidth="2"/>
      <path d="M197 288h197q25 7 8 39H197Z" fill="#9375ec"/>
      <path d="M202 298h181q14 7 0 19H202Z" fill="#f7d7b6"/>
      <path d="M212 304v43l14-11 12 10v-42" fill="#eb6776"/>
    </g>
    <g className={styles.owl} stroke="#28174a" strokeWidth="4" strokeLinejoin="round">
      <path d="M210 191q-37 65 33 98h94q64-38 36-100" fill="#8051ba"/>
      <ellipse cx="290" cy="249" rx="59" ry="45" fill="#ffe9bb"/>
      <path d="M221 187q-59 39-35 100 47-8 61-80m112-23q60 30 44 93-51-4-65-75" fill="url(#plume)"/>
      <g className={motion.head}>
        <path d="M217 135q-16-26-13-59 40 8 63 30 24-7 51 0 29-20 62-30 3 32-11 59c47 112-190 117-152 0Z" fill="url(#plume)"/>
        <path d="M228 133q-11-12-14-33l33 17m109 16q12-13 14-33l-31 17" fill="#512875" stroke="none"/>
        <circle cx="255" cy="168" r="43" fill="#fff0cb"/><circle cx="329" cy="168" r="43" fill="#fff0cb"/>
        <g className={styles.eyes} fill="#241543">
          <g className={motion.gaze}>
            <g className={motion.pupils}>
              {[245,319].map(x=><g key={x}><circle cx={x} cy="168" r="18"/><circle cx={x-6} cy="161" r="6" fill="white" stroke="none"/></g>)}
            </g>
          </g>
        </g>
        <path d="m279 197 13-8 14 8-14 15Z" fill="#ffad49"/>
      </g>
      <path d="m267 248 7 6 6-6m21 0 7 6 6-6m-31 17 7 6 7-6" stroke="#df9f64" strokeLinecap="round"/>
      <path d="M235 294q14-29 35 0m41 0q14-29 35 0" fill="#ffb051" strokeLinecap="round"/>
    </g>
  </svg>;
}
