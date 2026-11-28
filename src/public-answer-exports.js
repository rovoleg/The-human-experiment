// Export only public participant responses submitted after the explicit download notice.
// No technical identifiers, dates, signatures, gender, contact fields or deletion tokens.
import {writtenEligibility} from './written-answer-releases.js';
import {csvCell} from './milestone-releases.js';
const PART_SIZE=200;
const STREAMS={
 collective:{table:'responses',fields:['language','free_answer','q2','q3','q4','q2_other','q3_other','q4_other']},
 hypothetical:{table:'hypothetical_preferences',fields:['language','comment','answers_json']}
};
const config=stream=>Object.hasOwn(STREAMS,stream)?STREAMS[stream]:null;
export async function answerExportReady(db,stream){
 const c=config(stream);if(!c||!db)return false;
 try{const result=await db.prepare('PRAGMA table_info('+c.table+')').all();return result.results.some(row=>row.name==='export_notice_version');}catch{return false;}
}
export async function answerReleaseParts(db,stream){
 const c=config(stream);
 if(!await answerExportReady(db,stream))return [];
 const where=writtenEligibility(stream)+' AND export_notice_version=1';
 const first=await db.prepare('SELECT MIN(id) AS first_id FROM '+c.table+' WHERE '+where).first();
 if(first?.first_id==null)return [];
 const ready=await db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='written_answer_releases'").first();
 if(!ready)return [];
 const {results}=await db.prepare('SELECT threshold,upper_id,published_at FROM written_answer_releases WHERE stream=? ORDER BY threshold DESC').bind(stream).all();
 return results.filter(r=>Number(r.upper_id)>=Number(first.first_id)).map(r=>{
   const last=Number(r.upper_id);
   const firstPart=Math.floor((Number(first.first_id)-1)/PART_SIZE)+1;
   const lastPart=Math.ceil(last/PART_SIZE);
   return {threshold:r.threshold,publishedAt:r.published_at,firstAnswerPart:firstPart,lastAnswerPart:lastPart};
 });
}
export async function exportParticipantAnswers(db,stream,threshold,part){
 const c=config(stream);
 if(!c||!Number.isSafeInteger(threshold)||threshold<100||!Number.isSafeInteger(part)||part<1||!await answerExportReady(db,stream))return null;
 const ready=await db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='written_answer_releases'").first();
 if(!ready)return null;
 const release=await db.prepare('SELECT upper_id FROM written_answer_releases WHERE stream=? AND threshold=?').bind(stream,threshold).first();
 if(!release||part>Math.ceil(Number(release.upper_id)/PART_SIZE))return null;
 const start=(part-1)*PART_SIZE,end=Math.min(part*PART_SIZE,Number(release.upper_id));
 const rows=await db.prepare('SELECT '+c.fields.join(',')+' FROM '+c.table+' WHERE id>? AND id<=? AND ('+writtenEligibility(stream)+' AND export_notice_version=1'+') ORDER BY id ASC').bind(start,end).all();
 // JSON may only contain validated scope/motivation; serialize those keys explicitly.
 const columns=stream==='hypothetical'?['language','comment','scope','motivation']:c.fields;
 const line=values=>values.map(csvCell).join(',')+'\r\n';
 const csv=['\ufeff'+line(['source','stream','threshold',...columns])];
 for(const row of rows.results){
   let values;
   if(stream==='hypothetical'){
     let a;try{a=JSON.parse(row.answers_json);}catch{continue;}
     if(typeof a?.scope!=='string'||!Array.isArray(a.motivation)||!a.motivation.every(v=>typeof v==='string'))continue;
     values=[row.language,row.comment,a.scope,JSON.stringify(a.motivation)];
   }else values=c.fields.map(field=>row[field]);
   csv.push(line(['THE HUMAN EXPERIMENT',stream,threshold,...values]));
 }
 return csv.join('');
}
