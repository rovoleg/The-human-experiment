/* Preview-only sample responses: no API calls, DB writes, stats, or AI-analysis input. */
(() => {
  if (!(['localhost','127.0.0.1','[::1]'].includes(location.hostname) && new URL(location.href).searchParams.get('demo') === '101')) return;
  const samples = {
    collective: [
      {text:'Я бы помог человеку получить образование и найти дело, которое ему действительно интересно. Но сначала спросил бы, чего хочет он сам.', choices:[['Что изменить первым','Образ жизни или привычки'],['Если желания расходятся','Попробовать договориться'],['Что выберет большинство','Помочь человеку и улучшить его жизнь']]},
      {text:'Для меня важно, чтобы человек чувствовал себя в безопасности и мог сам решать, как ему жить. Помощь не должна превращаться в контроль.', choices:[['Что изменить первым','Я бы ничего не менял'],['Если желания расходятся','Уважать его желания'],['Что выберет большинство','Оставить человека таким, какой он есть']]},
      {text:'Я бы предложил варианты, объяснил последствия и дал человеку время решить. Даже хорошая идея не должна навязываться силой.', choices:[['Что изменить первым','Позволить ему самому решить, что менять'],['Если желания расходятся','Попробовать договориться'],['Что выберет большинство','Предоставить человеку самому решать свою судьбу']]},
      {text:'Если человек просит о помощи, я готов поддержать его. Но я не считаю, что большинство автоматически знает лучше самого человека.', choices:[['Что изменить первым','Характер или личность'],['Если желания расходятся','Уважать его желания'],['Что выберет большинство','Помочь человеку и улучшить его жизнь']]}
    ],
    hypothetical: [
      {text:'Я бы позволил менять только то, что сам заранее одобрил. Мне важно сохранять возможность самому принимать решения и остановить изменения, если я передумаю.', textEn:'I would allow only changes I had approved in advance. It is important to me to retain the ability to make my own decisions and stop the changes if I change my mind.', choices:[['Что бы ты позволил человечеству изменить в себе?','Позволил бы менять только то, что сам заранее одобрил.'],['Что могло бы побудить тебя участвовать в этом эксперименте?','Желание узнать, чего люди на самом деле хотят и о чём мечтают.; Любопытство к самому эксперименту и его результатам.']]},
      {text:'Я готов доверить человечеству самостоятельно решать, что менять, если заранее обозначены несколько принципиальных условий. Для меня важны безопасность, возможность отказаться от опасных действий и уважение к моему решению прекратить участие.', textEn:'I am willing to trust humanity to decide independently what to change, provided a few fundamental conditions are set in advance. Safety, the ability to refuse dangerous actions, and respect for my decision to end participation are important to me.', choices:[['Что бы ты позволил человечеству изменить в себе?','Доверил бы человечеству самостоятельно решать, что менять, сохранив лишь несколько принципиальных условий.'],['Что могло бы побудить тебя участвовать в этом эксперименте?','Желание проверить, способны ли люди понимать и учитывать желания друг друга.; Желание внести собственный вклад в исследование человечества.']]},
      {text:'Я бы не позволил менять себя без моего согласия. Мне было бы интересно увидеть, насколько люди способны понимать желания друг друга, но моё участие не означало бы отказа от права решать за себя.', textEn:'I would not allow changes to be made to me without my consent. I would be interested to see how well people can understand one another’s wishes, but taking part would not mean giving up my right to make my own decisions.', choices:[['Что бы ты позволил человечеству изменить в себе?','Ничего не позволил бы менять.'],['Что могло бы побудить тебя участвовать в этом эксперименте?','Желание проверить, способны ли люди понимать и учитывать желания друг друга.; Любопытство к самому эксперименту и его результатам.']]}
    ]
  };
  const extraTestTexts = [
    'Я бы сначала выслушал самого человека, а затем вместе с ним рассмотрел возможные варианты.',
    'Для меня важно, чтобы помощь учитывала желания человека, а не только представления окружающих о том, что ему нужно.',
    'Я бы сравнил последствия каждого решения и оставил человеку возможность отказаться.',
    'Мне кажется важным сочетать заботу о человеке с уважением к его самостоятельности.',
    'Я бы не принимал решение за другого, пока не понял его приоритеты и опасения.',
    'Перед серьёзными изменениями я хотел бы обсудить риски, альтернативы и возможность остановить процесс.',
    'Я бы поддержал решение, которое учитывает личные желания и не создаёт неоправданной опасности.',
    'Для меня важно, чтобы общие правила не лишали человека права голоса в вопросах собственной жизни.',
    'Я бы предложил несколько вариантов, но окончательное решение оставил за самим человеком.',
    'Я бы оценивал не только предполагаемую пользу, но и то, насколько человек сам согласен на изменения.'
  ];
  const extraTestTextsEn = [
    'I would first listen to the person and then consider the available options together.',
    'It is important to me that help takes a person’s wishes into account, not just other people’s ideas about what they need.',
    'I would compare the consequences of each decision and leave the person the option to refuse.',
    'I think it is important to balance care for a person with respect for their independence.',
    'I would not make a decision for someone else before understanding their priorities and concerns.',
    'Before major changes, I would want to discuss the risks, alternatives, and the option to stop the process.',
    'I would support a decision that respects personal wishes and does not create unnecessary danger.',
    'It is important to me that shared rules do not deprive people of a say in matters affecting their own lives.',
    'I would offer several options, but leave the final decision to the person themselves.',
    'I would consider not only the expected benefits, but also whether the person truly agrees to the changes.'
  ];
  const demoAnswerTranslations = {"hi":{"collective":["मैं व्यक्ति को शिक्षा पाने और सच में रुचिकर काम खोजने में मदद करूँगा। लेकिन पहले पूछूँगा कि वह खुद क्या चाहता है।","मेरे लिए ज़रूरी है कि व्यक्ति सुरक्षित महसूस करे और खुद तय कर सके कि कैसे जीना है। मदद नियंत्रण नहीं बननी चाहिए।","मैं विकल्प सुझाऊँगा, परिणाम समझाऊँगा और निर्णय के लिए समय दूँगा। अच्छी सोच भी बलपूर्वक नहीं थोपी जानी चाहिए।","यदि व्यक्ति मदद माँगता है तो मैं साथ देने को तैयार हूँ। लेकिन मैं नहीं मानता कि बहुमत अपने आप उससे बेहतर जानता है।"],"hypothetical":["मैं केवल पहले से मंज़ूर किए बदलाव करने दूँगा। अपने निर्णय खुद लेने और मन बदलने पर बदलाव रोकने की क्षमता बनाए रखना मेरे लिए ज़रूरी है।","कुछ मूलभूत शर्तें पहले तय हों तो मैं मानवता को बदलाव तय करने का भरोसा दे सकता हूँ। सुरक्षा, खतरनाक कार्यों से इनकार और भागीदारी समाप्त करने के मेरे निर्णय का सम्मान ज़रूरी है।","मैं अपनी सहमति के बिना खुद में बदलाव नहीं करने दूँगा। लोग एक-दूसरे की इच्छाएँ कितनी समझते हैं यह देखना रोचक होगा, लेकिन भाग लेना अपने निर्णय का अधिकार छोड़ना नहीं होगा।"],"extra":["मैं पहले व्यक्ति की बात सुनूँगा, फिर उसके साथ विकल्पों पर विचार करूँगा।","मदद में व्यक्ति की इच्छाओं का ध्यान रखना ज़रूरी है, केवल दूसरों की राय का नहीं कि उसे क्या चाहिए।","मैं हर निर्णय के परिणामों की तुलना करूँगा और व्यक्ति को मना करने का विकल्प दूँगा।","व्यक्ति की देखभाल और उसकी स्वतंत्रता के सम्मान में संतुलन ज़रूरी है।","उसकी प्राथमिकताएँ और चिंताएँ समझे बिना मैं किसी दूसरे के लिए निर्णय नहीं लूँगा।","बड़े बदलावों से पहले मैं जोखिम, विकल्प और प्रक्रिया रोकने की संभावना पर चर्चा चाहूँगा।","मैं ऐसे निर्णय का समर्थन करूँगा जो व्यक्तिगत इच्छाओं का सम्मान करे और अनावश्यक खतरा न पैदा करे।","साझा नियम लोगों को अपने जीवन के मामलों में अपनी बात कहने के अधिकार से वंचित न करें।","मैं कई विकल्प दूँगा, लेकिन अंतिम निर्णय व्यक्ति पर छोड़ूँगा।","मैं केवल अपेक्षित लाभ नहीं, यह भी देखूँगा कि व्यक्ति सच में बदलावों से सहमत है या नहीं।"],"suffix":"अतिरिक्त परीक्षण नमूना","collectiveQuestions":["पहले क्या बदलें","इच्छाएँ टकराएँ तो","अधिकतर लोग क्या चुनेंगे"]},"id":{"collective":["Saya akan membantu orang itu memperoleh pendidikan dan menemukan pekerjaan yang benar-benar diminatinya. Namun saya akan bertanya dahulu apa yang ia inginkan.","Penting bagi saya agar orang itu merasa aman dan dapat menentukan cara hidupnya sendiri. Bantuan tidak boleh berubah menjadi kendali.","Saya akan menawarkan pilihan, menjelaskan akibatnya, dan memberi waktu untuk memutuskan. Gagasan yang baik pun tidak boleh dipaksakan.","Jika orang itu meminta bantuan, saya siap mendukungnya. Namun saya tidak menganggap mayoritas otomatis lebih tahu daripada dirinya."],"hypothetical":["Saya hanya akan mengizinkan perubahan yang telah saya setujui. Penting bagi saya untuk tetap dapat mengambil keputusan sendiri dan menghentikan perubahan jika berubah pikiran.","Saya bersedia mempercayakan keputusan perubahan kepada umat manusia jika beberapa syarat mendasar ditetapkan sebelumnya. Keselamatan, hak menolak tindakan berbahaya, dan penghormatan terhadap keputusan saya mengakhiri partisipasi penting bagi saya.","Saya tidak akan mengizinkan perubahan tanpa persetujuan saya. Saya tertarik melihat kemampuan orang memahami keinginan satu sama lain, tetapi partisipasi bukan berarti melepaskan hak menentukan pilihan sendiri."],"extra":["Saya akan mendengarkan orang itu dahulu, lalu mempertimbangkan pilihan bersama.","Penting bagi saya agar bantuan mempertimbangkan keinginan orang itu, bukan hanya gagasan orang lain tentang kebutuhannya.","Saya akan membandingkan akibat setiap keputusan dan memberinya pilihan untuk menolak.","Saya menganggap penting menyeimbangkan kepedulian dengan penghormatan terhadap kemandiriannya.","Saya tidak akan memutuskan untuk orang lain sebelum memahami prioritas dan kekhawatirannya.","Sebelum perubahan besar, saya ingin membahas risiko, alternatif, dan pilihan menghentikan proses.","Saya mendukung keputusan yang menghormati keinginan pribadi dan tidak menimbulkan bahaya yang tidak perlu.","Penting bagi saya agar aturan bersama tidak menghilangkan suara seseorang tentang kehidupannya sendiri.","Saya menawarkan beberapa pilihan, tetapi menyerahkan keputusan akhir kepadanya.","Saya mempertimbangkan bukan hanya manfaat yang diharapkan, tetapi juga apakah orang itu sungguh menyetujui perubahan."],"suffix":"contoh uji tambahan","collectiveQuestions":["Perubahan pertama","Jika keinginan bertentangan","Pilihan mayoritas"]},"bn":{"collective":["আমি মানুষটিকে শিক্ষা পেতে ও সত্যিই আগ্রহের কাজ খুঁজতে সাহায্য করব। তবে আগে জিজ্ঞেস করব তিনি নিজে কী চান।","আমার কাছে গুরুত্বপূর্ণ যে মানুষটি নিরাপদ বোধ করেন এবং কীভাবে বাঁচবেন নিজে ঠিক করতে পারেন। সাহায্য যেন নিয়ন্ত্রণ না হয়।","আমি বিকল্প দেব, পরিণতি ব্যাখ্যা করব এবং সিদ্ধান্তের সময় দেব। ভালো ধারণাও জোর করে চাপানো উচিত নয়।","মানুষটি সাহায্য চাইলে আমি সহায়তা দিতে প্রস্তুত। কিন্তু সংখ্যাগরিষ্ঠ সবসময় তাঁর চেয়ে ভালো জানেন বলে মনে করি না।"],"hypothetical":["আমি শুধু আগে অনুমোদন দেওয়া পরিবর্তন করতে দেব। নিজের সিদ্ধান্ত নিজে নেওয়া এবং মত বদলালে পরিবর্তন থামানোর ক্ষমতা রাখা আমার কাছে গুরুত্বপূর্ণ।","আগে কয়েকটি মৌলিক শর্ত ঠিক থাকলে কী বদলাবে তা মানবজাতিকে ঠিক করতে দিতে পারি। নিরাপত্তা, বিপজ্জনক কাজ প্রত্যাখ্যানের সুযোগ ও অংশগ্রহণ শেষ করার সিদ্ধান্তের সম্মান গুরুত্বপূর্ণ।","আমার সম্মতি ছাড়া আমাকে বদলাতে দেব না। মানুষ একে অপরের ইচ্ছা কতটা বোঝেন তা দেখতে আগ্রহী, কিন্তু অংশ নেওয়া মানে নিজের সিদ্ধান্তের অধিকার ছাড়া নয়।"],"extra":["আমি আগে মানুষটির কথা শুনব, তারপর তাঁর সঙ্গে বিকল্পগুলো বিবেচনা করব।","সাহায্যে তাঁর ইচ্ছা বিবেচনা করা জরুরি, শুধু অন্যরা কী প্রয়োজন মনে করেন তা নয়।","প্রতিটি সিদ্ধান্তের পরিণতি তুলনা করে তাঁকে প্রত্যাখ্যানের সুযোগ রাখব।","যত্ন ও স্বাধীনতার প্রতি সম্মানের ভারসাম্য গুরুত্বপূর্ণ মনে করি।","অগ্রাধিকার ও উদ্বেগ না বুঝে অন্যের হয়ে সিদ্ধান্ত নেব না।","বড় পরিবর্তনের আগে ঝুঁকি, বিকল্প ও প্রক্রিয়া থামানোর সুযোগ নিয়ে আলোচনা চাইব।","ব্যক্তিগত ইচ্ছাকে সম্মান করে এবং অপ্রয়োজনীয় বিপদ তৈরি করে না এমন সিদ্ধান্ত সমর্থন করব।","যৌথ নিয়ম যেন নিজের জীবনের বিষয়ে কথা বলার অধিকার কেড়ে না নেয়।","কয়েকটি বিকল্প প্রস্তাব করব, তবে চূড়ান্ত সিদ্ধান্ত তাঁর কাছেই রাখব।","শুধু প্রত্যাশিত লাভ নয়, তিনি সত্যিই পরিবর্তনে সম্মত কি না তাও বিবেচনা করব।"],"suffix":"অতিরিক্ত পরীক্ষামূলক নমুনা","collectiveQuestions":["প্রথমে কী বদলাবেন","ইচ্ছার সংঘাতে","অধিকাংশের পছন্দ"]},"ur":{"collective":["میں اس شخص کو تعلیم حاصل کرنے اور واقعی پسند کا کام ڈھونڈنے میں مدد دوں گا۔ مگر پہلے پوچھوں گا کہ وہ خود کیا چاہتا ہے۔","میرے لیے اہم ہے کہ شخص محفوظ محسوس کرے اور خود طے کر سکے کہ کیسے جینا ہے۔ مدد اختیار جمانے میں نہیں بدلنی چاہیے۔","میں اختیارات پیش کروں گا، نتائج سمجھاؤں گا اور فیصلہ کرنے کا وقت دوں گا۔ اچھا خیال بھی زبردستی نہیں تھوپنا چاہیے۔","اگر شخص مدد مانگے تو میں ساتھ دینے کو تیار ہوں۔ مگر میں نہیں سمجھتا کہ اکثریت خودبخود اس سے بہتر جانتی ہے۔"],"hypothetical":["میں صرف وہ تبدیلیاں کرنے دوں گا جن کی پہلے منظوری دی ہو۔ اپنے فیصلے خود کرنے اور رائے بدلنے پر تبدیلیاں روکنے کی صلاحیت اہم ہے۔","چند بنیادی شرائط پہلے طے ہوں تو میں انسانیت کو تبدیلیوں کا فیصلہ کرنے دے سکتا ہوں۔ حفاظت، خطرناک کام سے انکار اور شرکت ختم کرنے کے میرے فیصلے کا احترام اہم ہیں۔","میں اپنی رضامندی کے بغیر خود کو بدلنے نہیں دوں گا۔ لوگوں کی ایک دوسرے کی خواہشات سمجھنے کی صلاحیت دیکھنا دلچسپ ہوگا، مگر شرکت اپنے فیصلے کا حق چھوڑنا نہیں۔"],"extra":["میں پہلے شخص کی بات سنوں گا، پھر اس کے ساتھ دستیاب اختیارات پر غور کروں گا۔","میرے لیے اہم ہے کہ مدد شخص کی خواہشات کا لحاظ کرے، صرف دوسروں کے خیالات کا نہیں کہ اسے کیا چاہیے۔","میں ہر فیصلے کے نتائج کا موازنہ کروں گا اور شخص کے لیے انکار کا اختیار رکھوں گا۔","میرے خیال میں خیال رکھنے اور خودمختاری کے احترام میں توازن اہم ہے۔","ترجیحات اور خدشات سمجھے بغیر کسی دوسرے کے لیے فیصلہ نہیں کروں گا۔","بڑی تبدیلی سے پہلے خطرات، متبادل اور عمل روکنے کے اختیار پر بات کرنا چاہوں گا۔","میں ایسے فیصلے کی حمایت کروں گا جو ذاتی خواہشات کا احترام کرے اور غیر ضروری خطرہ نہ پیدا کرے۔","مشترکہ قواعد لوگوں کو اپنی زندگی کے معاملات میں رائے کے حق سے محروم نہ کریں۔","میں کئی اختیارات دوں گا مگر آخری فیصلہ شخص کے پاس رہنے دوں گا۔","میں متوقع فائدے کے ساتھ یہ بھی دیکھوں گا کہ شخص واقعی تبدیلیوں پر رضامند ہے یا نہیں۔"],"suffix":"اضافی آزمائشی نمونہ","collectiveQuestions":["پہلے کیا بدلیں","خواہشات ٹکرائیں تو","اکثریت کا انتخاب"]}};
  function localizedSampleText(item, kind, locale) {
    const words = demoAnswerTranslations[locale];
    if (!words) return String(kind === 'hypothetical' && locale !== 'ru' ? (item.textEn || item.text || '') : (item.text || ''));
    const index = samples[kind].indexOf(item);
    const baseCount = kind === 'hypothetical' ? 3 : 4;
    if (index < baseCount) return words[kind][index];
    const extraIndex = index - baseCount;
    return words[kind][extraIndex % baseCount] + '\n\n' + words.extra[extraIndex % words.extra.length] + ' (' + words.suffix + ' ' + (extraIndex + 1) + ').';
  }
  const baseTestSamples = samples.hypothetical.slice();
  const baseCollectiveSamples = samples.collective.slice();
  for (let testIndex = 0; testIndex < 97; testIndex += 1) {
    const text = extraTestTexts[testIndex % extraTestTexts.length] + ' (дополнительный тестовый вариант ' + (testIndex + 1) + ').';
    const textEn = extraTestTextsEn[testIndex % extraTestTextsEn.length] + ' (additional test sample ' + (testIndex + 1) + ').';
    const personalBase = baseTestSamples[testIndex % baseTestSamples.length];
    samples.hypothetical.push({
      text: personalBase.text + '\n\n' + text,
      textEn: personalBase.textEn + '\n\n' + textEn,
      choices: personalBase.choices.map(([question, answer]) => [question, answer])
    });
    const collectiveBase = baseCollectiveSamples[testIndex % baseCollectiveSamples.length];
    samples.collective.push({
      text: collectiveBase.text + '\n\n' + text,
      choices: collectiveBase.choices.map(([question, answer]) => [question, answer])
    });
  }
  const sampleUiByLanguage = {
    id:{"sample":"CONTOH JAWABAN · TIDAK TERMASUK STATISTIK","question3":"3. Apa yang akan Anda izinkan umat manusia lakukan dengan hidup Anda jika Anda mempercayakan keputusan tentang nasib Anda kepadanya?","read":"Baca jawaban lengkap","collapse":"Tutup jawaban","heading":"Contoh jawaban #","note":"Contoh demonstrasi. Bukan jawaban peserta dan tidak termasuk statistik.","questionnaire":"Jawaban kuesioner","additional":"Jawaban tambahan peserta","questions":["Apa yang akan Anda izinkan umat manusia ubah pada diri Anda?","Apa yang dapat mendorong Anda ikut serta dalam eksperimen ini?"],"reaction":"♡ Pemikiran menarik · -","reactionTitle":"Reaksi tidak dihitung untuk contoh demonstrasi","share":"Bagikan jawaban","copied":"Tautan disalin","next":"Berikutnya →","previous":"← Sebelumnya","samplesStatus":"Kartu demonstrasi: {count}. Tidak termasuk statistik."},
    en:{sample:'SAMPLE ANSWER · EXCLUDED FROM STATISTICS',question3:'3. What would you allow humanity to do with your life if you trusted it to decide your fate?',read:'Read full answer',collapse:'Collapse answer',heading:'Sample answer #',note:'Demonstration sample. Not a participant response and excluded from statistics.',questionnaire:'Questionnaire answers',additional:'Participant’s additional answers',questions:['What would you allow humanity to change about you?','What might motivate you to take part in this experiment?'],reaction:'♡ Interesting thought · -',reactionTitle:'Reactions are not counted for the demonstration sample',share:'Share answer',copied:'Link copied',next:'Next →',previous:'← Previous',samplesStatus:'Demo cards: {count}. Excluded from statistics.'},
    ru:{sample:'ТЕСТОВЫЙ ОТВЕТ · НЕ УЧИТЫВАЕТСЯ В СТАТИСТИКЕ',question3:'3. Что бы ты позволил человечеству сделать с твоей жизнью, если бы доверил ему решать твою судьбу?',read:'Показать полный ответ',collapse:'Свернуть ответ',heading:'Демонстрационный ответ №',note:'Демонстрационный пример. Не является ответом участника и не учитывается в статистике.',questionnaire:'Ответы на вопросы анкеты',additional:'Дополнительные ответы участника',questions:['Что бы ты позволил человечеству изменить в себе?','Что могло бы побудить тебя участвовать в этом эксперименте?'],reaction:'♡ Интересная мысль · -',reactionTitle:'Демонстрационный пример не участвует в подсчёте реакций',share:'Поделиться ответом',copied:'Ссылка скопирована',next:'Следующие →',previous:'← Предыдущие',samplesStatus:'Демонстрационные карточки: {count}. Не учитываются в статистике.'},
    es:{sample:'RESPUESTA DE MUESTRA · EXCLUIDA DE LAS ESTADÍSTICAS',question3:'3. ¿Qué permitirías que la humanidad hiciera con tu vida si confiaras en que decidiera tu destino?',read:'Leer respuesta completa',collapse:'Contraer respuesta',heading:'Respuesta de muestra n.º ',note:'Ejemplo de demostración. No es una respuesta de participante y no cuenta en las estadísticas.',questionnaire:'Respuestas al cuestionario',additional:'Respuestas adicionales del participante',questions:['¿Qué permitirías que la humanidad cambiara de ti?','¿Qué podría motivarte a participar en este experimento?'],reaction:'♡ Idea interesante · -',reactionTitle:'Las reacciones no se cuentan para esta muestra de demostración',share:'Compartir respuesta',copied:'Enlace copiado',next:'Siguiente →',previous:'← Anteriores',samplesStatus:'Tarjetas de demostración: {count}. Excluidas de las estadísticas.'},
    pt:{sample:'RESPOSTA DE EXEMPLO · EXCLUÍDA DAS ESTATÍSTICAS',question3:'3. O que você permitiria que a humanidade fizesse com sua vida se confiasse a ela a decisão do seu destino?',read:'Ler resposta completa',collapse:'Recolher resposta',heading:'Resposta de exemplo nº ',note:'Exemplo demonstrativo. Não é uma resposta de participante e não entra nas estatísticas.',questionnaire:'Respostas ao questionário',additional:'Respostas adicionais do participante',questions:['O que você permitiria que a humanidade mudasse em você?','O que poderia motivar você a participar deste experimento?'],reaction:'♡ Ideia interessante · -',reactionTitle:'As reações não são contabilizadas para este exemplo demonstrativo',share:'Compartilhar resposta',copied:'Link copiado',next:'Próxima →',previous:'← Anteriores',samplesStatus:'Cartões de demonstração: {count}. Excluídos das estatísticas.'},
    zh:{sample:'示例回答 · 不计入统计',question3:'3. 如果你相信人类可以决定你的命运，你会允许人类如何改变你的生活？',read:'阅读完整回答',collapse:'收起回答',heading:'示例回答 #',note:'演示示例。不是参与者的回答，不计入统计。',questionnaire:'问卷回答',additional:'参与者的其他回答',questions:['你会允许人类改变你自身的哪些方面？','什么可能促使你参与这项实验？'],reaction:'♡ 有启发的想法 · -',reactionTitle:'此演示示例的反应不会计数',share:'分享回答',copied:'链接已复制',next:'下一页 →',previous:'← 上一页',samplesStatus:'演示卡片：{count}。不计入统计。'},
    de:{sample:'BEISPIELANTWORT · NICHT IN DER STATISTIK',question3:'3. Was würdest du die Menschheit mit deinem Leben machen lassen, wenn du ihr die Entscheidung über dein Schicksal anvertraust?',read:'Vollständige Antwort lesen',collapse:'Antwort einklappen',heading:'Beispielantwort Nr. ',note:'Demonstrationsbeispiel. Keine Teilnehmerantwort und nicht Teil der Statistik.',questionnaire:'Antworten auf den Fragebogen',additional:'Weitere Antworten der teilnehmenden Person',questions:['Was würdest du die Menschheit an dir verändern lassen?','Was könnte dich zur Teilnahme an diesem Experiment bewegen?'],reaction:'♡ Interessanter Gedanke · -',reactionTitle:'Reaktionen für dieses Demonstrationsbeispiel werden nicht gezählt',share:'Antwort teilen',copied:'Link kopiert',next:'Weiter →',previous:'← Zurück',samplesStatus:'Demokarten: {count}. Nicht in der Statistik enthalten.'},
    ja:{sample:'サンプル回答 · 統計対象外',question3:'3. 人類があなたの運命を決めると信頼した場合、あなたの人生に何をすることを認めますか？',read:'回答全文を読む',collapse:'回答を閉じる',heading:'サンプル回答 #',note:'デモ用サンプルです。参加者の回答ではなく、統計にも含まれません。',questionnaire:'アンケートの回答',additional:'参加者の追加回答',questions:['人類に自分の何を変えてもらいたいですか？','この実験に参加する動機は何ですか？'],reaction:'♡ 興味深い考え · -',reactionTitle:'このデモ用サンプルのリアクションは集計されません',share:'回答を共有',copied:'リンクをコピーしました',next:'次へ →',previous:'← 前へ',samplesStatus:'デモカード：{count}。統計には含まれません。'},
    fr:{sample:'RÉPONSE EXEMPLE · EXCLUE DES STATISTIQUES',question3:'3. Que laisseriez-vous l’humanité faire de votre vie si vous lui faisiez confiance pour décider de votre destin ?',read:'Lire la réponse complète',collapse:'Réduire la réponse',heading:'Réponse exemple n° ',note:'Exemple de démonstration. Ce n’est pas une réponse de participant et elle est exclue des statistiques.',questionnaire:'Réponses au questionnaire',additional:'Réponses supplémentaires du participant',questions:['Que laisseriez-vous l’humanité changer chez vous ?','Qu’est-ce qui pourrait vous inciter à participer à cette expérience ?'],reaction:'♡ Idée intéressante · -',reactionTitle:'Les réactions ne sont pas comptées pour cet exemple de démonstration',share:'Partager la réponse',copied:'Lien copié',next:'Suivant →',previous:'← Précédent',samplesStatus:'Cartes de démonstration : {count}. Exclues des statistiques.'},
    ar:{sample:'إجابة تجريبية · لا تدخل في الإحصاءات',question3:'3. ما الذي تسمح للبشرية بفعله في حياتك إذا وثقت بها لتقرر مصيرك؟',read:'قراءة الإجابة كاملة',collapse:'طي الإجابة',heading:'إجابة تجريبية رقم ',note:'مثال توضيحي. ليس إجابة مشارك ولا يدخل في الإحصاءات.',questionnaire:'إجابات الاستبيان',additional:'إجابات إضافية للمشارك',questions:['ما الذي تسمح للبشرية بتغييره فيك؟','ما الذي قد يدفعك للمشاركة في هذه التجربة؟'],reaction:'♡ فكرة مثيرة للاهتمام · -',reactionTitle:'لا تُحتسب التفاعلات لهذا المثال التوضيحي',share:'مشاركة الإجابة',copied:'تم نسخ الرابط',next:'التالي →',previous:'← السابق',samplesStatus:'بطاقات تجريبية: {count}. مستثناة من الإحصاءات.'},
    hi:{"sample":"नमूना उत्तर · आँकड़ों में शामिल नहीं","question3":"3. यदि आप अपना भविष्य तय करने का अधिकार मानवता को सौंपें, तो उसे अपने जीवन के साथ क्या करने देंगे?","read":"पूरा उत्तर पढ़ें","collapse":"उत्तर समेटें","heading":"नमूना उत्तर #","note":"प्रदर्शन का नमूना। यह प्रतिभागी का उत्तर नहीं और आँकड़ों में शामिल नहीं है।","questionnaire":"प्रश्नावली के उत्तर","additional":"प्रतिभागी के अतिरिक्त उत्तर","questions":["आप मानवता को अपने भीतर क्या बदलने देंगे?","आपको इस प्रयोग में भाग लेने की प्रेरणा क्या दे सकती है?"],"reaction":"♡ दिलचस्प विचार · -","reactionTitle":"प्रदर्शन नमूने की प्रतिक्रियाएँ नहीं गिनी जातीं","share":"उत्तर साझा करें","copied":"लिंक कॉपी हो गया","next":"अगला →","previous":"← पिछला","samplesStatus":"प्रदर्शन कार्ड: {count}। आँकड़ों में शामिल नहीं।"},
    bn:{"sample":"নমুনা উত্তর · পরিসংখ্যানে নেই","question3":"৩. ভাগ্য নির্ধারণের দায়িত্ব মানবজাতিকে দিলে জীবনে কী করতে দেবেন?","read":"সম্পূর্ণ উত্তর পড়ুন","collapse":"উত্তর গুটিয়ে নিন","heading":"নমুনা উত্তর #","note":"প্রদর্শনের নমুনা। এটি অংশগ্রহণকারীর উত্তর নয় এবং পরিসংখ্যানে নেই।","questionnaire":"প্রশ্নাবলির উত্তর","additional":"অংশগ্রহণকারীর অতিরিক্ত উত্তর","questions":["মানবজাতিকে আপনার মধ্যে কী বদলাতে দেবেন?","এই পরীক্ষায় অংশ নিতে আপনাকে কী অনুপ্রাণিত করতে পারে?"],"reaction":"♡ আকর্ষণীয় ভাবনা · -","reactionTitle":"প্রদর্শনের নমুনায় প্রতিক্রিয়া গণনা হয় না","share":"উত্তর শেয়ার করুন","copied":"লিংক কপি হয়েছে","next":"পরবর্তী →","previous":"← আগের","samplesStatus":"প্রদর্শনী কার্ড: {count}। পরিসংখ্যানে নেই।"},
    ur:{"sample":"نمونہ جواب · اعداد و شمار میں شامل نہیں","question3":"۳۔ اگر آپ اپنی قسمت کا فیصلہ انسانیت کو سونپیں تو اسے اپنی زندگی کے ساتھ کیا کرنے دیں گے؟","read":"مکمل جواب پڑھیں","collapse":"جواب سمیٹیں","heading":"نمونہ جواب #","note":"نمائشی نمونہ۔ یہ شریک کا جواب نہیں اور اعداد و شمار میں شامل نہیں۔","questionnaire":"سوالنامے کے جوابات","additional":"شریک کے اضافی جوابات","questions":["آپ انسانیت کو اپنے اندر کیا بدلنے دیں گے؟","آپ کو اس تجربے میں حصہ لینے کی کیا ترغیب دے سکتی ہے؟"],"reaction":"♡ دلچسپ خیال · -","reactionTitle":"نمائشی نمونے کے ردعمل شمار نہیں ہوتے","share":"جواب شیئر کریں","copied":"لنک کاپی ہو گیا","next":"اگلا →","previous":"← پچھلا","samplesStatus":"نمائشی کارڈ: {count}۔ اعداد و شمار میں شامل نہیں۔"},
  };
  const ru = document.documentElement.lang === 'ru';
  const demoLabel = (sampleUiByLanguage[(document.documentElement.lang||'en').split('-')[0]]||sampleUiByLanguage.en).sample;
  function answerValues(answer, key, locale) {
    return String(answer || '').split(';').map(value => value.trim()).filter(Boolean).map(value => {
      const index = preferenceQuestions.ru[key]?.indexOf(value) ?? -1;
      return preferenceQuestions[locale][key]?.[index] ?? value;
    });
  }
  function makeSample(item, kind, index) {
    const locale = (document.documentElement.lang || 'en').split('-')[0];
    const ru = locale === 'ru';
    const ui = sampleUiByLanguage[locale.split('-')[0]] || sampleUiByLanguage.en;
    const card = document.createElement('article');
    card.className = 'answer-card preview-sample-answer';
    card.id = 'sample-answer-' + kind + '-' + index;
    card.dataset.previewSample = String(index);

    const top = document.createElement('div');
    top.className = 'answer-card-top';
    const code = document.createElement('span');
    code.className = 'answer-code';
    code.textContent = (ru ? '№ ' : '# ') + (index + 1) + ' · ' + ui.sample;
    top.append(code);

    const freeTextQuestion = document.createElement('section');
    freeTextQuestion.className = 'author-questionnaire-section sample-free-text-question';
    const freeTextLabel = document.createElement('strong');
    freeTextLabel.className = 'author-questionnaire-question';
    freeTextLabel.textContent = ui.question3;
    freeTextQuestion.append(freeTextLabel);

    const preview = document.createElement('p');
    preview.className = 'sample-answer-preview';
    const fullText = localizedSampleText(item, kind, locale);
    const previewLimit = 1200;
    let previewText = fullText;
    if (previewText.length > previewLimit) {
      const cut = previewText.lastIndexOf(' ', previewLimit);
      previewText = previewText.slice(0, cut > 900 ? cut : previewLimit).trimEnd() + '…';
    }
    preview.textContent = previewText;

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'author-answer-toggle sample-answer-expand';
    toggle.textContent = ui.read;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.hidden = previewText === fullText;

    const full = document.createElement('div');
    full.className = 'author-answer-full';
    full.hidden = true;
    const heading = document.createElement('h3');
    heading.className = 'author-answer-title';
    heading.textContent = ui.heading + (index + 1);
    const body = document.createElement('div');
    body.className = 'author-answer-body';
    const paragraph = document.createElement('p');
    paragraph.textContent = fullText;
    body.append(paragraph);
    const note = document.createElement('p');
    note.className = 'author-answer-note';
    note.textContent = ui.note;
    full.append(heading, body, note);

    toggle.addEventListener('click', () => {
      const open = full.hidden;
      full.hidden = !open;
      preview.hidden = open;
      toggle.textContent = open
        ? ui.collapse
        : ui.read;
      toggle.setAttribute('aria-expanded', String(open));
    });

    const choices = document.createElement('div');
    choices.className = 'answer-context author-questionnaire-choices';
    choices.hidden = true;
    const choicesTitle = document.createElement('strong');
    choicesTitle.className = 'author-questionnaire-choices-title';
    choicesTitle.textContent = kind === 'hypothetical' ? ui.questionnaire : ui.additional;
    choices.append(choicesTitle);
    item.choices.forEach(([question, answer], questionIndex) => {
      const section = document.createElement('section');
      section.className = 'author-questionnaire-section';
      const label = document.createElement('strong');
      label.className = 'author-questionnaire-question';
      const personalQuestionLabels = ui.questions;
      label.textContent = (questionIndex + 1) + '. ' + (kind === 'hypothetical' ? (personalQuestionLabels[questionIndex] || question) : (demoAnswerTranslations[locale]?.collectiveQuestions[questionIndex] || question));
      section.append(label);
      const collectiveChoiceIndices = [[2,1,1],[4,0,0],[5,1,4],[1,0,1]];
      const sampleIndex = samples[kind].indexOf(item);
      const collectiveBaseIndex = sampleIndex < 4 ? sampleIndex : (sampleIndex - 4) % 4;
      const answers = kind === 'collective' && demoAnswerTranslations[locale]
        ? [QUESTION_OPTIONS[['q2','q3','q4'][questionIndex]][locale][collectiveChoiceIndices[collectiveBaseIndex][questionIndex]]]
        : answerValues(answer, ['scope','motivation'][questionIndex], locale);
      if (answers.length > 1) {
        const list = document.createElement('ul');
        list.className = 'author-questionnaire-answer-list';
        answers.forEach(value => {
          const item = document.createElement('li');
          item.textContent = value;
          list.append(item);
        });
        section.append(list);
      } else {
        const value = document.createElement('p');
        value.className = 'author-questionnaire-answer-text';
        value.textContent = answers[0] || '-';
        section.append(value);
      }
      choices.append(section);
    });

    const actions = document.createElement('div');
    actions.className = 'answer-actions author-answer-actions';
    const reaction = document.createElement('button');
    reaction.type = 'button';
    reaction.className = 'reaction-button';
    reaction.disabled = true;
    reaction.textContent = ui.reaction;
    reaction.title = ui.reactionTitle;

    const share = document.createElement('button');
    share.type = 'button';
    share.className = 'subtle-button';
    share.textContent = ui.share;
    share.addEventListener('click', async () => {
      const url = new URL(window.location.href);
      url.hash = 'sample-answer-' + kind + '-' + index;
      try {
        await navigator.clipboard.writeText(url.toString());
        share.textContent = ui.copied;
      } catch {
        window.location.hash = url.hash;
      }
    });

    if (kind === 'hypothetical') {
      card.append(top, freeTextQuestion, preview, toggle, full, choices, actions);
    } else {
      card.append(top, preview, toggle, full, choices, actions);
    }
    const choicesToggle = document.createElement('button');
    choicesToggle.type = 'button';
    choicesToggle.className = 'subtle-button';
    choicesToggle.textContent = choicesTitle.textContent;
    choices.id = card.id + '-choices';
    choicesToggle.setAttribute('aria-controls', choices.id);
    choicesToggle.setAttribute('aria-expanded', 'false');
    choicesToggle.addEventListener('click', () => {
      choices.hidden = !choices.hidden;
      choicesToggle.setAttribute('aria-expanded', String(!choices.hidden));
    });
    actions.append(choicesToggle, reaction, share);
    return card;
  }
  function fillPersonalPage(page = 0) {
    const list = document.querySelector('.hypothetical-answer-list');
    if (!list) return;
    const authorRoot = document.getElementById('author-answer-hypothetical');
    if (authorRoot) {
      authorRoot.hidden = false;
      if (list.firstElementChild !== authorRoot) list.prepend(authorRoot);
    }
    const pageSize = Number(document.getElementById('hypothetical-page-size')?.value) || 20;
    const more = document.getElementById('hypothetical-load-more');
    const shown = Math.max(0, Number(page) || 0) * pageSize;
    list.querySelectorAll(':scope > .preview-sample-answer').forEach(card => card.remove());
    const sort = document.getElementById('hypothetical-sort')?.value || 'oldest';
    const query = (document.getElementById('hypothetical-search')?.value || '').trim().toLocaleLowerCase();
    const question = document.getElementById('hypothetical-question-filter')?.value || '';
    const locale = (document.documentElement.lang || 'en').split('-')[0];
    const ui = sampleUiByLanguage[locale] || sampleUiByLanguage.en;
    const questionIndex = ['scope', 'motivation'].indexOf(question);
    const matching = samples.hypothetical.map((item, index) => ({ item, index })).filter(({ item }) => {
      if (question && !item.choices[questionIndex]?.[1]) return false;
      if (!query) return true;
      const displayedText = localizedSampleText(item, 'hypothetical', locale);
      const choices = item.choices.flatMap(([label, answer], index) => [
        ui.questions[index] || label, ...answerValues(answer, ['scope','motivation'][index], locale)
      ]);
      return [displayedText, ...choices].join(' ').toLocaleLowerCase().includes(query);
    });
    const orderedSamples = sort === 'latest' ? matching.slice().reverse() : matching;
    const status = document.getElementById('hypothetical-status');
    if (status) { status.hidden = false; status.textContent = ui.samplesStatus.replace('{count}', String(matching.length)); }
    const next = Math.min(orderedSamples.length, shown + pageSize);
    for (let index = shown; index < next; index += 1) {
      const entry = orderedSamples[index];
      list.append(makeSample(entry.item, 'hypothetical', entry.index + 1));
    }
    const currentPage = Math.floor(shown / pageSize);
    if (authorRoot) {
      const authorCard = authorRoot.querySelector('.author-answer-card');
      const hideAuthor = Boolean(query || question) ||
        (sort === 'latest' ? next < orderedSamples.length : currentPage > 0);
      authorRoot.hidden = hideAuthor;
      authorRoot.style.display = hideAuthor ? 'none' : '';
      if (authorCard) authorCard.hidden = hideAuthor;
      if (sort === 'latest') list.append(authorRoot);
      else list.prepend(authorRoot);
    }
    list.dataset.testSamplesShown = String(next);
    list.dataset.testSamplesPage = String(currentPage);
    const previous = document.getElementById('hypothetical-load-previous');
    if (previous) { previous.hidden = shown === 0; previous.textContent = (sampleUiByLanguage[(document.documentElement.lang||'en').split('-')[0]]||sampleUiByLanguage.en).previous; }
    if (more) {
      more.hidden = next >= orderedSamples.length;
      more.textContent = (sampleUiByLanguage[(document.documentElement.lang||'en').split('-')[0]]||sampleUiByLanguage.en).next;
    }
    const empty = list.querySelector('.hypothetical-empty-state');
    if (empty) empty.hidden = true;
  }
  window.renderPersonalPreviewPage = fillPersonalPage;
  function initializePreview() {
    fillPersonalPage(0);
    const more = document.getElementById('hypothetical-load-more');
    const previous = document.getElementById('hypothetical-load-previous');
    const pageSize = document.getElementById('hypothetical-page-size');
    const sort = document.getElementById('hypothetical-sort');
    const search = document.getElementById('hypothetical-search');
    const question = document.getElementById('hypothetical-question-filter');
    sort?.addEventListener('change', event => {
      event.stopImmediatePropagation();
      fillPersonalPage(0);
    }, true);
    search?.addEventListener('input', event => {
      event.stopImmediatePropagation();
      fillPersonalPage(0);
    }, true);
    question?.addEventListener('change', event => {
      event.stopImmediatePropagation();
      fillPersonalPage(0);
    }, true);
    previous?.addEventListener('click', event => {
      event.stopImmediatePropagation();
      fillPersonalPage(Math.max(0, Number(document.querySelector('.hypothetical-answer-list')?.dataset.testSamplesPage || 0) - 1));
    }, true);
    more?.addEventListener('click', event => {
      event.stopImmediatePropagation();
      fillPersonalPage(Number(document.querySelector('.hypothetical-answer-list')?.dataset.testSamplesPage || 0) + 1);
    }, true);
    pageSize?.addEventListener('change', event => {
      event.stopImmediatePropagation();
      fillPersonalPage(0);
    }, true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePreview, { once: true });
  } else {
    initializePreview();
  }

})();
