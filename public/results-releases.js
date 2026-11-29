(()=>{
const writtenStatusWords = {
  "hi":["अभी केवल लेखक का लिखित उत्तर उपलब्ध है।","लिखित उत्तर {n} के पड़ाव तक प्रकाशित हैं।"],
  "bn":["আপাতত শুধু লেখকের লিখিত উত্তর পাওয়া যাচ্ছে।","{n} মাইলফলক পর্যন্ত লিখিত উত্তর প্রকাশিত হয়েছে।"],
  "ur":["فی الحال صرف مصنف کا تحریری جواب دستیاب ہے۔","تحریری جوابات {n} کے سنگ میل تک شائع ہوئے ہیں۔"],
 id: ['Untuk saat ini, hanya jawaban tertulis penulis yang tersedia.', 'Jawaban tertulis diterbitkan hingga tonggak {n}.'],
 en: ['For now, only the author’s written answer is available.', 'Written answers released through the {n} milestone.'],
 ru: ['Пока доступен только письменный ответ автора.', 'Письменные ответы открыты до порога {n} включительно.'],
 es: ['Por ahora solo está disponible la respuesta escrita del autor.', 'Respuestas escritas publicadas hasta el umbral de {n}.'],
 pt: ['Por enquanto, só está disponível a resposta escrita do autor.', 'Respostas escritas publicadas até ao marco de {n}.'],
 zh: ['目前仅可查看发起人的文字回答。', '文字回答已公布至 {n} 份这一里程碑。'],
 de: ['Derzeit ist nur die schriftliche Antwort des Autors verfügbar.', 'Schriftliche Antworten bis zum Schwellenwert von {n} veröffentlicht.'],
 ja: ['現在閲覧できる記述回答は発案者の回答のみです。', '記述回答は {n} 件の基準まで公開済みです。'],
 fr: ['Pour le moment, seule la réponse écrite de l’auteur est accessible.', 'Réponses écrites publiées jusqu’au seuil de {n}.'],
 ar: ['المتاح حاليًا هو إجابة صاحب المشروع المكتوبة فقط.', 'نُشرت الإجابات المكتوبة حتى حد {n}.'],
};
window.writtenReleaseMessage = (lang, threshold) => {
 if(!Number.isSafeInteger(threshold) || threshold<0)return '';
 const words=writtenStatusWords[lang]||writtenStatusWords.en;
 return threshold ? words[1].replace('{n}',threshold.toLocaleString(lang)) : words[0];
};

const milestoneNoticeWords = {
  "hi":["परिणाम कब प्रकाशित होते हैं?","आँकड़े इन पड़ावों पर खुलते और अद्यतन होते हैं, फिर यही क्रम जारी रहता है।","अभी मान्य उत्तर","अगला पड़ाव","शेष"],
  "bn":["ফলাফল কখন প্রকাশিত হয়?","এই মাইলফলকগুলোতে পরিসংখ্যান খোলে ও হালনাগাদ হয়; এরপর একই ধারা চলে।","এখন বৈধ উত্তর","পরবর্তী মাইলফলক","বাকি"],
  "ur":["نتائج کب شائع ہوتے ہیں؟","اعداد و شمار ان سنگ میلوں پر کھلتے اور تازہ ہوتے ہیں، پھر یہی ترتیب جاری رہتی ہے۔","اب تک درست جوابات","اگلا سنگ میل","باقی"],
  "id": ["Kapan hasil diterbitkan?","Statistik dibuka dan diperbarui pada setiap tonggak berikut, lalu berlanjut dengan pola yang sama.","Jawaban valid saat ini","Tonggak berikutnya","Tersisa"],
  "en": [
    "When are results published?",
    "Statistics open and update at these milestones, continuing in the same pattern.",
    "Valid responses now",
    "Next milestone",
    "Remaining"
  ],
  "ru": [
    "Когда публикуются результаты?",
    "Статистика открывается и обновляется при достижении этих порогов, далее - по тому же принципу.",
    "Действительных ответов сейчас",
    "Следующий порог",
    "Осталось"
  ],
  "es": [
    "¿Cuándo se publican los resultados?",
    "Las estadísticas se abren y actualizan al alcanzar estos umbrales; el patrón continúa.",
    "Respuestas válidas actuales",
    "Próximo umbral",
    "Faltan"
  ],
  "pt": [
    "Quando os resultados são publicados?",
    "As estatísticas são liberadas e atualizadas nestes marcos; o padrão continua.",
    "Respostas válidas atuais",
    "Próximo marco",
    "Faltam"
  ],
  "zh": [
    "何时公布结果？",
    "统计结果在达到以下里程碑时公开和更新，之后按相同规律继续。",
    "当前有效回答",
    "下一个里程碑",
    "还差"
  ],
  "de": [
    "Wann werden Ergebnisse veröffentlicht?",
    "Die Statistik wird bei diesen Schwellenwerten freigeschaltet und aktualisiert; das Muster setzt sich fort.",
    "Aktuelle gültige Antworten",
    "Nächster Schwellenwert",
    "Noch erforderlich"
  ],
  "ja": [
    "結果はいつ公開されますか？",
    "統計は次の基準に達すると公開・更新され、その後も同じ規則が続きます。",
    "現在の有効回答数",
    "次の基準",
    "残り"
  ],
  "fr": [
    "Quand les résultats sont-ils publiés ?",
    "Les statistiques sont ouvertes et mises à jour à ces seuils, puis selon le même schéma.",
    "Réponses valides actuelles",
    "Prochain seuil",
    "Restantes"
  ],
  "ar": [
    "متى تُنشر النتائج؟",
    "تُتاح الإحصاءات وتُحدَّث عند بلوغ هذه الحدود، ثم يستمر النمط نفسه.",
    "الإجابات الصالحة حاليًا",
    "الحد التالي",
    "المتبقي"
  ]
};

const downloadWords={
  "hi":["समेकित CSV डाउनलोड करें","अभी कोई फ़ाइल प्रकाशित नहीं है।","परियोजना का समर्थन करें","केवल समेकित आँकड़े; कृपया THE HUMAN EXPERIMENT का उल्लेख करें।"],
  "bn":["সামগ্রিক CSV ডাউনলোড করুন","এখনও কোনো ফাইল প্রকাশিত হয়নি।","প্রকল্পকে সহায়তা করুন","শুধু সামগ্রিক পরিসংখ্যান; অনুগ্রহ করে THE HUMAN EXPERIMENT-এর উল্লেখ করুন।"],
  "ur":["مجموعی CSV ڈاؤن لوڈ کریں","ابھی کوئی فائل شائع نہیں ہوئی۔","منصوبے کی حمایت کریں","صرف مجموعی اعداد و شمار؛ براہ کرم THE HUMAN EXPERIMENT کا حوالہ دیں۔"],"id":["Unduh CSV statistik agregat","Belum ada berkas yang diterbitkan.","Dukung proyek","Hanya statistik agregat; harap cantumkan THE HUMAN EXPERIMENT."],"en":["Download aggregate CSV","No published files yet.","Support the project","Aggregate statistics only; please cite THE HUMAN EXPERIMENT."],"ru":["Скачать статистику CSV","Опубликованных файлов пока нет.","Поддержать проект","Только обобщённая статистика. При использовании указывайте источник THE HUMAN EXPERIMENT."],"es":["Descargar estadísticas CSV","Todavía no hay archivos publicados.","Apoyar el proyecto","Solo estadísticas agregadas; cita THE HUMAN EXPERIMENT."],"pt":["Descarregar estatísticas CSV","Ainda não há ficheiros publicados.","Apoiar o projeto","Apenas estatísticas agregadas; cite THE HUMAN EXPERIMENT."],"zh":["下载汇总统计 CSV","尚无已发布的文件。","支持项目","仅含汇总统计；请注明来源 THE HUMAN EXPERIMENT。"],"de":["Statistik als CSV herunterladen","Noch keine veröffentlichten Dateien.","Projekt unterstützen","Nur aggregierte Statistik; bitte THE HUMAN EXPERIMENT als Quelle nennen."],"ja":["集計統計 CSV をダウンロード","公開済みファイルはまだありません。","プロジェクトを支援","集計統計のみ。出典 THE HUMAN EXPERIMENT を明記してください。"],"fr":["Télécharger les statistiques CSV","Aucun fichier publié pour le moment.","Soutenir le projet","Statistiques agrégées uniquement ; citez THE HUMAN EXPERIMENT."],"ar":["تنزيل الإحصاءات المجمعة CSV","لا توجد ملفات منشورة بعد.","دعم المشروع","إحصاءات مجمعة فقط؛ يُرجى ذكر المصدر THE HUMAN EXPERIMENT."]};
const answerWords={
  "hi":["प्रतिभागियों के उत्तर डाउनलोड करें","भाग","डाउनलोड की गई प्रतियाँ वापस नहीं ली जा सकतीं। अद्यतन सूचना के बिना पुराने उत्तर शामिल नहीं हैं।"],
  "bn":["অংশগ্রহণকারীদের উত্তর ডাউনলোড করুন","অংশ","ডাউনলোড করা কপি ফিরিয়ে নেওয়া যায় না। হালনাগাদ বিজ্ঞপ্তি ছাড়া পুরোনো উত্তর অন্তর্ভুক্ত নয়।"],
  "ur":["شرکا کے جوابات ڈاؤن لوڈ کریں","حصہ","ڈاؤن لوڈ شدہ نقلیں واپس نہیں لی جا سکتیں۔ تازہ اطلاع کے بغیر پرانے جوابات شامل نہیں۔"],"id":["Unduh jawaban peserta","Bagian","Salinan yang telah diunduh tidak dapat ditarik kembali. Jawaban lama tanpa pemberitahuan yang diperbarui tidak disertakan."],"en":["Download participant answers","Part","Downloaded copies cannot be recalled. Older answers without the updated notice are not included."],"ru":["Скачать ответы участников","Часть","Скачанные копии невозможно отозвать. Старые ответы без обновлённого уведомления не включены."],"es":["Descargar respuestas de participantes","Parte","Las copias descargadas no se pueden recuperar. No se incluyen respuestas anteriores al aviso actualizado."],"pt":["Descarregar respostas dos participantes","Parte","As cópias descarregadas não podem ser recolhidas. Respostas anteriores ao aviso atualizado não são incluídas."],"zh":["下载参与者回答","分卷","已下载的副本无法撤回。更新通知前的回答不包括在内。"],"de":["Teilnehmendenantworten herunterladen","Teil","Heruntergeladene Kopien können nicht zurückgerufen werden. Antworten vor dem aktualisierten Hinweis sind nicht enthalten."],"ja":["参加者の回答をダウンロード","パート","取得済みのコピーは取り消せません。通知更新前の回答は含まれません。"],"fr":["Télécharger les réponses des participants","Partie","Les copies téléchargées ne peuvent pas être rappelées. Les réponses antérieures à l’avis actualisé ne sont pas incluses."],"ar":["تنزيل إجابات المشاركين","الجزء","لا يمكن استرداد النسخ المنزّلة. لا تُدرج الإجابات السابقة للإشعار المحدّث."]};
window.renderResultsReleaseNotice=function(section,stream,data){
 if(!section)return;
 let panel=section.querySelector('[data-release-panel]');
 if((['localhost','127.0.0.1','[::1]'].includes(location.hostname)&&new URLSearchParams(location.search).get('demo')==='101')||!data||typeof data.unlocked!=='boolean'||(stream==='hypothetical'&&!Array.isArray(data.releases))){if(panel)panel.hidden=true;return;}
 const live=Number(data.liveTotal??data.total),next=Number(data.nextThreshold??data.threshold);
 if(!Number.isSafeInteger(live)||live<0||!Number.isSafeInteger(next)||next<100){if(panel)panel.hidden=true;return;}
 if(!panel){panel=document.createElement('div');panel.dataset.releasePanel=stream;panel.className='status-panel';const anchor=section.querySelector('.results-stat-card')||section.querySelector('#hypothetical-stats');if(anchor)anchor.after(panel);else section.prepend(panel);}
 const lang=document.documentElement.lang||'en',w=milestoneNoticeWords[lang]||milestoneNoticeWords.en,d=downloadWords[lang]||downloadWords.en,f=n=>Number(n).toLocaleString(lang);
 const node=(tag,value)=>{const el=document.createElement(tag);el.textContent=value;return el;};
 const scale=node('p',[100,200,500,1000,2000,5000,10000].map(f).join(' → ')+' → …');scale.dir='ltr';
 const progress=node('p',w[2]+': '+f(live)+' · '+w[3]+': '+f(next)+' · '+w[4]+': '+f(Math.max(0,next-live)));progress.setAttribute('role','status');
 panel.replaceChildren(node('strong',w[0]),node('p',w[1]),scale,progress);
 const writtenStatus=window.writtenReleaseMessage(lang,data.writtenThreshold);
 if(writtenStatus)panel.append(node('p',writtenStatus));
 if(Array.isArray(data.releases)){
   panel.append(node('strong',d[0]));
   if(!data.releases.length)panel.append(node('p',d[1]));
   else{const list=document.createElement('ul');for(const r of data.releases){if(!Number.isSafeInteger(r.threshold)||r.threshold<100)continue;const item=document.createElement('li');const link=node('a','CSV · '+f(r.threshold)+' · '+new Date(r.publishedAt).toLocaleDateString(lang));link.href='/api/results/export?stream='+stream+'&threshold='+r.threshold;link.setAttribute('download','');item.append(link);
   list.append(item);}panel.append(list,node('p',d[3]));}
   const support=node('a',d[2]);support.href='/support.html';panel.append(support);
 }
 if(data.writtenReleases?.length){
   const list=document.createElement('ul');
   for(const r of data.writtenReleases){
   const item=node('li',f(r.threshold)+' · ');
   if(Number.isSafeInteger(r.firstAnswerPart)&&Number.isSafeInteger(r.lastAnswerPart)&&r.firstAnswerPart>=1&&r.lastAnswerPart>=r.firstAnswerPart){
     const a=answerWords[lang]||answerWords.en;const area=document.createElement('div');const answers=node('a',a[0]);answers.setAttribute('download','');const label=node('label',a[1]+' ');const part=document.createElement('input');part.type='number';part.min=String(r.firstAnswerPart);part.max=String(r.lastAnswerPart);part.step='1';part.value=part.min;part.style.width='7em';const update=()=>{const n=Number(part.value);if(Number.isSafeInteger(n)&&n>=r.firstAnswerPart&&n<=r.lastAnswerPart)answers.href='/api/results/export?kind=answers&stream='+stream+'&threshold='+r.threshold+'&part='+n;else answers.removeAttribute('href');};part.addEventListener('input',update);label.append(part);area.append(answers,document.createTextNode(' · '),label,document.createTextNode(' / '+f(r.lastAnswerPart)));update();item.append(area,node('p',a[2]));
   }
   list.append(item);}
   panel.append(list);
 }
 panel.hidden=false;
};
})();
