/** Every pose is data for the same rig, so Tozy always keeps the same proportions.
 *  Limbs and trunk are round-capped strokes on a 480 × 520 stage. */
export type Eyes = 'open' | 'happy' | 'up' | 'down' | 'side' | 'wide';
export type Legs = 'stand' | 'sit' | 'fly' | 'stride' | 'jump';
export type Prop = 'openBook' | 'closedBook' | 'star' | 'telescope' | 'pencil' | 'thought' | 'none';
export interface Pose {
  label: string;
  armL: string; armR: string;
  trunk: string;
  legs: Legs;
  eyes: Eyes;
  tilt?: number; headTilt?: number;
  /** degrees each wing is raised from its rest position */
  wing?: number;
  wingScale?: number;
  mouth?: 'smile' | 'small';
  prop?: Prop;
  /** draw arms in front of the prop */
  armsOver?: boolean;
}

const T = {
  curlR: 'M240 204 C240 256 246 284 276 282 C298 280 304 262 298 248',
  curlL: 'M240 204 C240 256 234 284 204 282 C182 280 176 262 182 248',
  upR: 'M240 204 C240 266 276 300 322 288 C354 278 358 250 350 230',
  upL: 'M240 204 C240 266 204 300 158 288 C126 278 122 250 130 230',
  chin: 'M240 204 C240 240 238 262 216 268',
};

export const poses = {
  welcoming: { label: 'Welcoming visitors', armL: 'M176 338 C150 336 126 322 110 300', armR: 'M304 338 C330 336 354 322 370 300', trunk: T.curlR, legs: 'stand', eyes: 'open', wing: -4, wingScale: 1.08 },
  waving: { label: 'Waving', armL: 'M176 338 C160 352 150 366 148 382', armR: 'M304 336 C340 330 362 304 370 268', trunk: T.curlL, legs: 'stand', eyes: 'happy', headTilt: -5, wing: -4 },
  flying: { label: 'Flying', armL: 'M178 330 C150 326 128 330 108 346', armR: 'M302 330 C330 322 352 306 368 286', trunk: T.upR, legs: 'fly', eyes: 'open', tilt: 9, headTilt: -5, wing: 14, wingScale: 1.22 },
  reading: { label: 'Sitting and reading', armL: 'M174 340 C140 350 132 372 148 392', armR: 'M306 340 C340 350 348 372 332 392', trunk: T.chin, legs: 'sit', eyes: 'down', wing: -10, mouth: 'small', prop: 'openBook', armsOver: true },
  holding: { label: 'Holding a book', armL: 'M176 344 C166 366 184 384 210 384', armR: 'M304 344 C314 366 300 384 274 384', trunk: T.curlR, legs: 'stand', eyes: 'open', headTilt: 4, wing: -6, mouth: 'smile', prop: 'closedBook', armsOver: true },
  celebrating: { label: 'Celebrating an achievement', armL: 'M178 336 C146 326 124 300 116 266', armR: 'M302 336 C334 326 360 304 376 270', trunk: T.upL, legs: 'jump', eyes: 'happy', wing: 12, wingScale: 1.12, prop: 'star' },
  thinking: { label: 'Thinking', armL: 'M176 340 C158 352 150 368 152 388', armR: 'M306 350 C336 336 330 300 296 284', trunk: T.curlL, legs: 'stand', eyes: 'up', headTilt: 7, wing: -6, mouth: 'small', prop: 'thought' },
  exploring: { label: 'Exploring', armL: 'M176 340 C158 352 146 362 134 378', armR: 'M304 338 C342 330 362 290 352 232', trunk: T.curlL, legs: 'stride', eyes: 'side', tilt: 3, headTilt: 3, wing: -4, mouth: 'smile', prop: 'telescope', armsOver: true },
  studying: { label: 'Studying', armL: 'M176 348 C160 366 172 392 196 398', armR: 'M304 348 C322 362 326 376 318 392', trunk: T.chin, legs: 'sit', eyes: 'down', headTilt: -4, wing: -8, mouth: 'smile', prop: 'pencil', armsOver: true },
  pointing: { label: 'Pointing the way', armL: 'M176 344 C164 358 160 374 168 390', armR: 'M304 338 C338 336 368 330 398 320', trunk: T.curlL, legs: 'stand', eyes: 'side', headTilt: 3, wing: -6, mouth: 'smile' },
} satisfies Record<string, Pose>;
export type PoseName = keyof typeof poses;
