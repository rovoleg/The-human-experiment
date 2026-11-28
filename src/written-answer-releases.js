import {nextMilestone} from './milestone-releases.js';

export const writtenStreams = {
  collective: {table: 'responses', condition: "is_public=1 AND (public_id IS NULL OR public_id<>'author-answer-1')", field: 'free_answer'},
  hypothetical: {table: 'hypothetical_preferences', condition: 'public_consent=1', field: 'comment'},
};

export function writtenEligibility(stream, alias = '') {
  const {condition, field} = writtenStreams[stream];
  const qualified = condition.replace(/\b(is_public|public_id|public_consent)\b/g, name => alias + name);
  return `${qualified} AND length(trim(${alias}${field}, char(9,10,11,12,13,32,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8232,8233,8239,8287,12288,65279)))>0`;
}

export async function writtenReleaseState(db, stream) {
  const {table} = writtenStreams[stream];
  const latest = () => db.prepare('SELECT threshold,upper_id FROM written_answer_releases WHERE stream=? ORDER BY threshold DESC LIMIT 1').bind(stream).first();
  const ready = await db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='written_answer_releases'").first();
  if (!ready) return {publishedThreshold: 0, upperId: 0};

  let release = await latest();
  const eligible = writtenEligibility(stream);
  const {total} = await db.prepare(`SELECT COUNT(*)+1 AS total FROM ${table} WHERE ${eligible}`).first();
  for (let target = nextMilestone(Number(release?.threshold || 0)); target !== null && target <= total; target = nextMilestone(target)) {
    // The author is supplied separately. The ID of participant #target-1 seals this batch,
    // including when the first results request arrives after several milestones.
    await db.prepare(`INSERT OR IGNORE INTO written_answer_releases(stream,threshold,upper_id,published_at)
      SELECT ?,?,id,strftime('%Y-%m-%dT%H:%M:%fZ','now') FROM ${table}
      WHERE ${eligible} ORDER BY id LIMIT 1 OFFSET ?`).bind(stream,target,target-2).run();
  }
  release = await latest();
  return {publishedThreshold: Number(release?.threshold || 0), upperId: Number(release?.upper_id || 0)};
}
