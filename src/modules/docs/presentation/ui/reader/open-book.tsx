import { useId } from "react";
import styles from "./open-book.module.css";

export function OpenBook() {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;

  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.book}>
        <svg viewBox="0 0 440 260" fill="none" focusable="false">
          <defs>
            <linearGradient id={`${id}-cover`} x2="0" y2="1">
              <stop stopColor="#ad86dc" />
              <stop offset="1" stopColor="#603090" />
            </linearGradient>
            <linearGradient id={`${id}-edges`}>
              <stop stopColor="#9073b5" />
              <stop offset=".24" stopColor="#d6c5ed" />
              <stop offset=".69" stopColor="#f1ebff" />
              <stop offset="1" stopColor="#bda3de" />
            </linearGradient>
            <linearGradient id={`${id}-paper`}>
              <stop stopColor="#bfabdf" />
              <stop offset=".12" stopColor="#e6dbf6" />
              <stop offset=".4" stopColor="#fff" />
              <stop offset=".86" stopColor="#faf8ff" />
              <stop offset="1" stopColor="#eee7fc" />
            </linearGradient>
            <linearGradient id={`${id}-ribbon`} x2="0" y2="1">
              <stop stopColor="#ac79eb" />
              <stop offset=".34" stopColor="#603090" />
              <stop offset=".7" stopColor="#854bc4" />
              <stop offset="1" stopColor="#602f99" />
            </linearGradient>
            <path id={`${id}-star`} d="M0-14Q1-1 11 0Q1 1 0 14Q-1 1-11 0Q-1-1 0-14" />
            <g id={`${id}-half`}>
              <path fill="#422163" d="M220 91L352 73L393 179Q396 186 389 187Q295 183 235 215Q229 220 220 220Z" />
              <path fill={paint("cover")} d="M220 89Q266 64 351 70L393 178Q394 182 390 182Q293 179 233 211Q227 215 220 215Z" />
              <path fill={paint("edges")} d="M220 85L344 63L382 157V176Q292 170 220 207Z" />
              <g stroke="#977bb8" strokeOpacity=".52">
                <path d="M227 200Q297 161 381 169M244 196Q310 165 381 174M277 177Q320 161 381 164" />
              </g>
              <path fill="#ded1f2" stroke="#c5afe2" d="M220 85Q261 50 345 61L383 159Q296 148 220 198Z" />
              <path fill="#f6f0ff" stroke="#c5afe2" d="M220 85Q259 47 341 54L378 153Q289 140 220 196Z" />
              <path fill={paint("paper")} stroke="#d4c3ed" d="M220 85Q259 39 338 46L373 146Q284 136 220 194Z" />
              <path stroke="#fff" strokeWidth="2" d="M224 189Q285 136 372 145" />
            </g>
          </defs>

          <g fill="#9466c4">
            <use href={`#${id}-star`} transform="translate(66 60)" />
            <use href={`#${id}-star`} transform="translate(386 83) scale(.75)" />
            <use href={`#${id}-star`} transform="translate(363 198) scale(.58)" />
            <circle cx="84" cy="44" r="2" />
            <circle cx="401" cy="106" r="2.5" />
            <circle cx="31" cy="140" r="2" />
          </g>
          <g transform="rotate(-8 220 130)" strokeLinejoin="round" strokeLinecap="round">
            <use href={`#${id}-half`} />
            <use href={`#${id}-half`} transform="translate(440) scale(-1 1)" />
            <path fill={paint("ribbon")} d="M117 145L137 147C127 169 139 197 120 220L113 208L100 214C119 188 105 169 117 145Z" />
            <path stroke="#bf9bf3" d="M118 147C108 167 120 190 104 211" />

            {/* A geometric construction and a plot on the facing page. */}
            <g stroke="#9368be" strokeWidth="1.6">
              <path d="M107 112L146 66L178 118Z" fill="#ede2fb" />
              <path d="M146 66L140 115M141 108L148 109L147 116" strokeDasharray="3 3" />
              <path d="M120 113Q120 106 115 103" />
              <path d="M264 119Q297 101 342 103M296 73L306 126" />
              <path d="M263 90C287 144 319 118 328 62" stroke="#7545ab" strokeWidth="2.5" />
            </g>
            <g stroke="#c2abdf" strokeWidth="2.5">
              <path d="M100 124Q149 123 193 149M98 132Q133 131 165 144" />
              <path d="M256 146Q298 121 348 124M258 155Q283 139 314 135" />
            </g>
            <path
              className={styles.leaf}
              fill={paint("paper")}
              stroke="#c6b1e5"
              d="M220 85C230 51 252 33 279 23L296 127C261 138 236 155 220 194Z"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
