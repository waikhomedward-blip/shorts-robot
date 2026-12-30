// Last look before saving: a broken or half-empty list never replaces a good one.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
const [before, dir] = process.argv.slice(2);
const read = (f) => JSON.parse(readFileSync(f, 'utf8'));
const stop = (why) => (console.error(`Not saved: ${why}`), process.exit(1));
const state = read(`${dir}/state.json`);
const old = read(before).approved.length;
const index = read(`${dir}/list/index.json`);
if (state.approved.length < old * 0.8) stop(`the list went from ${old} to ${state.approved.length}`);
if (index.total !== state.approved.length) stop('the list and what the robot remembers differ');
for (const kinds of [/^(people|others)-/, /^channels-/]) {
  const names = readdirSync(`${dir}/list`).filter((f) => kinds.test(f));
  if (!names.length && !index.channels) continue;
  const inFiles = names.reduce((n, f) => n + read(`${dir}/list/${f}`).shorts.length, 0);
  if (inFiles !== index.total) stop(`${inFiles} in the files, ${index.total} expected`);
}
for (const k of ['liked', 'saved', 'history', 'disliked', 'following', 'seen']) if (state[k]?.length) stop(`"${k}" should be empty here`);
if (Object.keys(state.likes ?? {}).length || Object.keys(state.taste ?? {}).length) stop('nobody’s taste belongs here');
if ([...state.approved, ...(state.held ?? [])].some((s) => s.description)) stop('descriptions aren’t kept');
if (/AIza[\w-]{30}/.test(readFileSync(`${dir}/state.json`, 'utf8'))) stop('that looks like a key');
if (existsSync(`${dir}/long-state.json`) && (read(`${dir}/long-state.json`).held ?? []).some((v) => v.description)) stop('descriptions aren’t kept');
if (existsSync(`${dir}/long.json`)) {
  const { videos } = read(`${dir}/long.json`);
  if (!Array.isArray(videos) || videos.some((v) => !v.id || !v.channelId || v.description || !(v.secs > 180))) stop('something’s wrong with the long videos');
}
console.log(`Fine to save: ${index.total} (was ${old}).`);
