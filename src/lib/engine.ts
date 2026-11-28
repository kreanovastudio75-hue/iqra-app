// @ts-nocheck
// Moteur pédagogique Iqra : contenus (lettres, mots, phrases, sourates, douas),
// générateurs d'exercices, niveaux, badges. Porté tel quel depuis la maquette.
const TW='\u0640';
const NC='ادذرزو';
const RAW=[
['ا','Alif','أَلِف','','ā (support)','aucun point',"Ne se prononce pas seule : elle sert de support à la hamza (أ) ou allonge la voyelle « a » en « ā ».",'أَسَد','asad','lion'],
['ب',"Bā'",'بَاء','b','b','1 point dessous',"Les deux lèvres se ferment puis s'ouvrent, comme le « b » français.",'بَاب','bāb','porte'],
['ت',"Tā'",'تَاء','t','t','2 points dessus',"La pointe de la langue touche l'arrière des dents du haut, comme le « t » français.",'تُفَّاح','tuffāḥ','pommes'],
['ث',"Thā'",'ثَاء','th','th (anglais think)','3 points dessus',"La pointe de la langue sort légèrement entre les dents, sans voix : le « th » de l'anglais think.",'ثَعْلَب','thaʿlab','renard'],
['ج','Jīm','جِيم','j','dj','1 point dedans',"Le milieu de la langue se colle au palais : proche du « dj » de djinn.",'جَمَل','jamal','chameau'],
['ح',"Ḥā'",'حَاء','ḥ','ḥ (souffle de gorge)','aucun point',"Souffle sans voix sorti du milieu de la gorge, que l'on resserre. Ce son n'existe pas en français.",'حَلِيب','ḥalīb','lait'],
['خ',"Khā'",'خَاء','kh','kh (jota espagnole)','1 point dessus',"Frottement au fond de la gorge, comme la jota espagnole ou le « ch » allemand de Bach.",'خُبْز','khubz','pain'],
['د','Dāl','دَال','d','d','aucun point',"La pointe de la langue derrière les dents du haut, comme le « d » français.",'دَار','dār','maison'],
['ذ','Dhāl','ذَال','dh','th (anglais this)','1 point dessus',"La pointe de la langue entre les dents, avec la voix : le « th » de l'anglais this.",'ذَهَب','dhahab','or'],
['ر',"Rā'",'رَاء','r','r roulé','aucun point',"La pointe de la langue vibre contre le palais : r roulé.",'رَجُل','rajul','homme'],
['ز','Zāy','زَاي','z','z','1 point dessus',"Comme le « z » français de zèbre.",'زَيْت','zayt','huile'],
['س','Sīn','سِين','s','s','aucun point',"Comme le « s » français de sac.",'سَمَك','samak','poisson'],
['ش','Shīn','شِين','sh','ch','3 points dessus',"Comme le « ch » français de chat.",'شَمْس','shams','soleil'],
['ص','Ṣād','صَاد','ṣ','s emphatique','aucun point',"« s » emphatique : l'arrière de la langue se relève vers le palais, le son devient plus grave.",'صَبْر','ṣabr','patience'],
['ض','Ḍād','ضَاد','ḍ','d emphatique','1 point dessus',"« d » emphatique : le bord de la langue s'appuie contre les molaires du haut, son grave et plein.",'ضَوْء','ḍawʾ','lumière'],
['ط',"Ṭā'",'طَاء','ṭ','t emphatique','aucun point',"« t » emphatique : la pointe de la langue touche le palais, l'arrière de la langue relevé.",'طَالِب','ṭālib','étudiant'],
['ظ',"Ẓā'",'ظَاء','ẓ','dh emphatique','1 point dessus',"« dh » emphatique : la langue entre les dents, l'arrière de la langue relevé.",'ظِلّ','ẓill','ombre'],
['ع','ʿAyn','عَيْن','ʿ','ʿ (gorge, voisé)','aucun point',"Son voisé produit au milieu de la gorge en la resserrant. Ce son n'existe pas en français.",'عَيْن','ʿayn','œil'],
['غ','Ghayn','غَيْن','gh','r grasseyé','1 point dessus',"Proche du « r » grasseyé français, produit au fond de la gorge.",'غُرْفَة','ghurfa','chambre'],
['ف',"Fā'",'فَاء','f','f','1 point dessus',"Les dents du haut touchent la lèvre inférieure, comme le « f » français.",'فِيل','fīl','éléphant'],
['ق','Qāf','قَاف','q','k profond','2 points dessus',"« k » profond : l'arrière de la langue touche la luette.",'قَلَم','qalam','stylo'],
['ك','Kāf','كَاف','k','k','aucun point',"Comme le « k » français : l'arrière de la langue contre le palais.",'كِتَاب','kitāb','livre'],
['ل','Lām','لَام','l','l','aucun point',"La pointe de la langue contre le palais, derrière les dents, comme le « l » français.",'لَيْل','layl','nuit'],
['م','Mīm','مِيم','m','m','aucun point',"Les lèvres se ferment, comme le « m » français.",'مَاء','māʾ','eau'],
['ن','Nūn','نُون','n','n','1 point dessus',"La pointe de la langue derrière les dents du haut, comme le « n » français.",'نُور','nūr','lumière'],
['ه',"Hā'",'هَاء','h','h aspiré','aucun point',"Souffle léger venu du fond de la gorge, comme le « h » de l'anglais hello.",'هِلَال','hilāl','croissant de lune'],
['و','Wāw','وَاو','w','w / ū','aucun point',"Lèvres arrondies : « w » de ouate, ou voyelle longue ū (« ou » long).",'وَرْدَة','warda','rose'],
['ي',"Yā'",'يَاء','y','y / ī','2 points dessous',"Comme le « y » de yaourt, ou voyelle longue ī (« i » long).",'يَد','yad','main']];
const LETTERS=RAW.map((r,i)=>{const c=r[0],nc=NC.includes(c);return {i,c,n:r[1],ar:r[2],s:r[3],t:r[4],d:r[5],art:r[6],w:r[7],wt:r[8],wf:r[9],nc,iso:c,ini:nc?c:c+TW,med:TW+c+(nc?'':TW),fin:TW+c};});
const BYC={};LETTERS.forEach(l=>BYC[l.c]=l);
const GROUPS=[['ب','ت','ث','ن','ي'],['ج','ح','خ'],['د','ذ'],['ر','ز'],['س','ش'],['ص','ض'],['ط','ظ'],['ع','غ'],['ف','ق']];
const groupOf=c=>GROUPS.find(g=>g.includes(c))||[];
const WORDS=[['بَاب','bāb','porte'],['قَلَم','qalam','stylo'],['كِتَاب','kitāb','livre'],['بَيْت','bayt','maison'],['شَمْس','shams','soleil'],['قَمَر','qamar','lune'],['مَاء','māʾ','eau'],['وَلَد','walad','garçon'],['بِنْت','bint','fille'],['نُور','nūr','lumière'],['سَمَك','samak','poisson'],['جَمَل','jamal','chameau'],['رَجُل','rajul','homme'],['يَد','yad','main'],['عَيْن','ʿayn','œil'],['خُبْز','khubz','pain'],['دَرْس','dars','leçon'],['أُمّ','umm','mère'],['أَب','ab','père'],['صَدِيق','ṣadīq','ami'],['مَدْرَسَة','madrasa','école'],['كَلْب','kalb','chien'],['وَرْدَة','warda','rose'],['تُفَّاح','tuffāḥ','pommes']].map((w,i)=>({i,ar:w[0],t:w[1],fr:w[2]}));
const SENT=[[['هٰذَا','كِتَابٌ'],'hādhā kitābun','Ceci est un livre.'],[['الْبَيْتُ','كَبِيرٌ'],'al-baytu kabīrun','La maison est grande.'],[['أَنَا','طَالِبٌ'],'anā ṭālibun','Je suis étudiant.'],[['الْوَلَدُ','فِي','الْبَيْتِ'],'al-waladu fi l-bayti','Le garçon est dans la maison.'],[['الشَّمْسُ','جَمِيلَةٌ'],'ash-shamsu jamīlatun','Le soleil est beau.'],[['هٰذِهِ','بِنْتٌ'],'hādhihi bintun','Ceci est une fille.'],[['أَشْرَبُ','الْمَاءَ'],'ashrabu l-māʾa',"Je bois l'eau."],[['اسْمِي','أَحْمَدُ'],'ismī aḥmadu',"Je m'appelle Ahmed."],[['الْقَلَمُ','عَلَى','الْكِتَابِ'],'al-qalamu ʿalā l-kitābi','Le stylo est sur le livre.'],[['أُمِّي','فِي','الْمَطْبَخِ'],'ummī fi l-maṭbakhi','Ma mère est dans la cuisine.']].map((s,i)=>({i,w:s[0],ar:s[0].join(' '),t:s[1],fr:s[2]}));
const QV=[['ٱللَّه','Allāh','Allah'],['رَبّ','rabb','Seigneur'],['يَوْم','yawm','jour'],['قَالَ','qāla','il a dit'],['أَرْض','arḍ','terre'],['سَمَاء','samāʾ','ciel'],['نَاس','nās','les gens'],['كِتَاب','kitāb','Livre, Écriture'],['رَحْمَة','raḥma','miséricorde'],['قَلْب','qalb','cœur'],['عِلْم','ʿilm','savoir'],['قُلْ','qul','dis'],['حَقّ','ḥaqq','vérité'],['آيَة','āya','signe, verset'],['صَلَاة','ṣalāt','prière']].map((w,i)=>({i,ar:w[0],t:w[1],fr:w[2]}));
const SUKUN=[['مِنْ','min'],['قُلْ','qul'],['لَمْ','lam'],['عَنْ','ʿan'],['هَلْ','hal'],['بَلْ','bal'],['كَمْ','kam'],['قَدْ','qad']];
const SHADDA=[['رَبّ','rabb','rab'],['أُمّ','umm','um'],['ثُمَّ','thumma','thuma'],['عَلَّمَ','ʿallama','ʿalama'],['حَجّ','ḥajj','ḥaj'],['مَدَّ','madda','mada'],['كُلّ','kull','kul'],['جَنَّة','janna','jana']];
const H={fatha:{m:'\u064E',v:'a',n:'Fatha',d:"petit trait au-dessus de la lettre"},kasra:{m:'\u0650',v:'i',n:'Kasra',d:"petit trait en dessous de la lettre"},damma:{m:'\u064F',v:'u',n:'Damma',d:"petite boucle (comme un و) au-dessus"}};
const LONG={fatha:['ا','ā','Alif'],kasra:['ي','ī','Yā'],damma:['و','ū','Wāw']};
const SURAHS={
fatiha:{num:1,t:'Al-Fatiha',ar:'الفَاتِحَة',fr:"L'Ouverture",id:'12a',bas:false,v:[
['بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ','Bismi llāhi r-raḥmāni r-raḥīm',"Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux."],
['ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ','Al-ḥamdu lillāhi rabbi l-ʿālamīn',"Louange à Allah, Seigneur de l'univers."],
['ٱلرَّحْمَٰنِ ٱلرَّحِيمِ','Ar-raḥmāni r-raḥīm','Le Tout Miséricordieux, le Très Miséricordieux,'],
['مَٰلِكِ يَوْمِ ٱلدِّينِ','Māliki yawmi d-dīn','Maître du Jour de la rétribution.'],
['إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ','Iyyāka naʿbudu wa iyyāka nastaʿīn',"C'est Toi [Seul] que nous adorons, et c'est Toi [Seul] dont nous implorons secours."],
['ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ','Ihdinā ṣ-ṣirāṭa l-mustaqīm','Guide-nous dans le droit chemin,'],
['صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ','Ṣirāṭa lladhīna anʿamta ʿalayhim ghayri l-maghḍūbi ʿalayhim wa lā ḍ-ḍāllīn','le chemin de ceux que Tu as comblés de faveurs, non pas de ceux qui ont encouru Ta colère, ni des égarés.']]},
ikhlas:{num:112,t:'Al-Ikhlas',ar:'الإِخْلَاص',fr:'Le Monothéisme pur',id:'12b',bas:true,v:[
['قُلْ هُوَ ٱللَّهُ أَحَدٌ','Qul huwa llāhu aḥad','Dis : « Il est Allah, Unique.'],
['ٱللَّهُ ٱلصَّمَدُ','Allāhu ṣ-ṣamad','Allah, Le Seul à être imploré pour ce que nous désirons.'],
['لَمْ يَلِدْ وَلَمْ يُولَدْ','Lam yalid wa lam yūlad',"Il n'a jamais engendré, n'a pas été engendré non plus."],
['وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ','Wa lam yakun lahū kufuwan aḥad','Et nul n\'est égal à Lui. »']]},
falaq:{num:113,t:'Al-Falaq',ar:'الفَلَق',fr:"L'Aube naissante",id:'12c',bas:true,v:[
['قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ','Qul aʿūdhu bi-rabbi l-falaq',"Dis : « Je cherche protection auprès du Seigneur de l'aube naissante,"],
['مِن شَرِّ مَا خَلَقَ','Min sharri mā khalaq',"contre le mal des êtres qu'Il a créés,"],
['وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ','Wa min sharri ghāsiqin idhā waqab',"contre le mal de l'obscurité quand elle s'approfondit,"],
['وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ','Wa min sharri n-naffāthāti fi l-ʿuqad','contre le mal de celles qui soufflent sur les nœuds,'],
['وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ','Wa min sharri ḥāsidin idhā ḥasad',"et contre le mal de l'envieux quand il envie. »"]]},
nas:{num:114,t:'An-Nas',ar:'النَّاس',fr:'Les Hommes',id:'12d',bas:true,v:[
['قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ','Qul aʿūdhu bi-rabbi n-nās','Dis : « Je cherche protection auprès du Seigneur des hommes.'],
['مَلِكِ ٱلنَّاسِ','Maliki n-nās','Le Souverain des hommes,'],
['إِلَٰهِ ٱلنَّاسِ','Ilāhi n-nās','Dieu des hommes,'],
['مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ','Min sharri l-waswāsi l-khannās','contre le mal du mauvais conseiller, furtif,'],
['ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ','Alladhī yuwaswisu fī ṣudūri n-nās','qui souffle le mal dans les poitrines des hommes,'],
['مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ','Mina l-jinnati wa n-nās','qu\'il soit un djinn, ou un être humain. »']]}};
const DOUAS=[
{t:'Avant de manger',ar:'بِسْمِ اللَّهِ',ph:'Bismillāh',fr:"Au nom d'Allah."},
{t:'Après avoir mangé',ar:'الْحَمْدُ لِلَّهِ',ph:'Al-ḥamdu lillāh','fr':'Louange à Allah.'},
{t:'Au matin',ar:'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ',ph:'Aṣbaḥnā wa aṣbaḥa l-mulku lillāh','fr':'Nous voici au matin, et le royaume appartient à Allah.'},
{t:'Au soir',ar:'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ',ph:'Amsaynā wa amsā l-mulku lillāh','fr':'Nous voici au soir, et le royaume appartient à Allah.'},
{t:'Après la prière (3 fois)',ar:'أَسْتَغْفِرُ اللَّهَ',ph:'Astaghfiru llāh','fr':"Je demande pardon à Allah."},
{t:'Invocation coranique (2:201)',ar:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',ph:'Rabbanā ātinā fi d-dunyā ḥasanatan wa fi l-ākhirati ḥasanatan wa qinā ʿadhāba n-nār',fr:"Seigneur ! Accorde-nous belle part ici-bas, et belle part aussi dans l'au-delà ; et protège-nous du châtiment du Feu.",ayah:[2,201]}];
const TAJWID=[
{t:'Madd naturel',ex:'ٱلرَّحِيمِ',d:"Une voyelle longue (ا، و، ي) se prolonge sur 2 temps, ni plus ni moins."},
{t:'Ghunna',ex:'ٱلنَّاسِ',d:"Le nūn ou le mīm portant une chadda se nasalise sur environ 2 temps."},
{t:'Qalqala',ex:'لَمْ يَلِدْ',d:"Les lettres ق ط ب ج د portant un soukoun produisent un léger rebond sonore."},
{t:'Lām solaire',ex:'ٱلرَّحْمَٰنِ',d:"Devant une lettre solaire, le lām de « al » ne se prononce pas et la lettre suivante est doublée : ar-raḥmān."}];
const LEVELS=[
{n:1,t:'Alphabet arabe',ar:'الحُرُوف',d:'Les 28 lettres, leur son et la différence entre les points.',letters:true,ls:[
{id:'1a',t:'Lettres 1 à 7',s:'ا → خ',gen:['l2n','n2l','listen'],pool:[0,7]},
{id:'1b',t:'Lettres 8 à 14',s:'د → ص',gen:['l2n','n2l','listen'],pool:[7,14]},
{id:'1c',t:'Lettres 15 à 21',s:'ض → ق',gen:['l2n','n2l','listen'],pool:[14,21]},
{id:'1d',t:'Lettres 22 à 28',s:'ك → ي',gen:['l2n','n2l','listen'],pool:[21,28]},
{id:'1e',t:'Lettres similaires',s:'Différencier par les points',gen:['similar','similar','missing']},
{id:'1t',t:'Test du niveau',s:'80 % pour le certificat',test:1,gen:['l2n','n2l','listen','similar','missing']}]},
{n:2,t:'Écriture des lettres',ar:'الكِتَابَة',d:'Sens du tracé, reproduction avec puis sans modèle.',ls:[
{id:'2a',t:'Tracer avec modèle',s:'5 tracés réussis',write:{kind:'letter',model:true},need:['model',5]},
{id:'2b',t:'Tracer sans modèle',s:'5 tracés réussis',write:{kind:'letter',model:false},need:['free',5]}]},
{n:3,t:'Voyelles courtes',ar:'الحَرَكَات',d:'Fatha, kasra et damma : lire et écouter les syllabes.',ls:[
{id:'3a',t:'La fatha',s:'Le son « a »',gen:['hFatha']},
{id:'3b',t:'La kasra',s:'Le son « i »',gen:['hKasra']},
{id:'3c',t:'La damma',s:'Le son « u »',gen:['hDamma']},
{id:'3t',t:'Test : les trois voyelles',s:'Lecture et écoute',test:1,gen:['hAny','hListen']}]},
{n:4,t:'Lettres attachées',ar:'الحُرُوف المُتَّصِلَة',d:'Formes isolée, initiale, médiane et finale.',ls:[
{id:'4a',t:'Les quatre formes',s:'Reconnaître la position',gen:['formWhich','formMatch']},
{id:'4b',t:'Lettres qui ne s\'attachent pas',s:'ا د ذ ر ز و',gen:['nonConn']},
{id:'4c',t:'Repérer dans un mot',s:'Lettres attachées en contexte',gen:['inWord']},
{id:'4d',t:'Écrire les formes',s:'3 tracés réussis',write:{kind:'form',model:true},need:['form',3]},
{id:'4t',t:'Test du niveau',s:'80 % pour le certificat',test:1,gen:['formWhich','formMatch','nonConn','inWord']}]},
{n:5,t:'Voyelles longues',ar:'حُرُوف المَدّ',d:'Alif, waw et ya : distinguer courtes et longues.',ls:[
{id:'5a',t:'Alif, Waw, Ya',s:'ā, ū, ī',gen:['longSound']},
{id:'5b',t:'Courte ou longue ?',s:'Écoute et lecture',gen:['shortLong']},
{id:'5t',t:'Test du niveau',s:'80 % pour le certificat',test:1,gen:['longSound','shortLong']}]},
{n:6,t:'Signes complémentaires',ar:'العَلَامَات',d:'Soukoun, chadda, tanwin et hamza.',ls:[
{id:'6a',t:'Le soukoun',s:'Consonne sans voyelle',gen:['sukun']},
{id:'6b',t:'La chadda',s:'Consonne doublée',gen:['shadda']},
{id:'6c',t:'Le tanwin',s:'an, in, un',gen:['tanwin']},
{id:'6d',t:'Reconnaître les signes',s:'Avec la hamza',gen:['signName']},
{id:'6t',t:'Test du niveau',s:'80 % pour le certificat',test:1,gen:['sukun','shadda','tanwin','signName']}]},
{n:7,t:'Lecture des mots',ar:'قِرَاءَة الكَلِمَات',d:'Mots simples, assemblage des lettres, vocabulaire courant.',ls:[
{id:'7a',t:'Lire des mots',s:'Choisir la bonne lecture',gen:['wordRead']},
{id:'7b',t:'Sens des mots',s:'Vocabulaire courant',gen:['wordMeaning']},
{id:'7c',t:'Assembler les lettres',s:'Former un mot',gen:['wordBuild']},
{id:'7t',t:'Test du niveau',s:'80 % pour le certificat',test:1,gen:['wordRead','wordMeaning','wordBuild']}]},
{n:8,t:'Écriture des mots',ar:'كِتَابَة الكَلِمَات',d:'Dictée audio, reconstruction et écriture manuscrite.',ls:[
{id:'8a',t:'Dictée audio',s:'Écouter et reconstruire',gen:['dictation']},
{id:'8b',t:'Écrire un mot',s:'3 tracés réussis',write:{kind:'word',model:true},need:['word',3]}]},
{n:9,t:'Lecture des phrases',ar:'قِرَاءَة الجُمَل',d:'Phrases simples, compréhension, lecture sans phonétique.',ls:[
{id:'9a',t:'Comprendre une phrase',s:'Lecture et traduction',gen:['sentMeaning']},
{id:'9b',t:'Compléter une phrase',s:'Le mot manquant',gen:['sentComplete']},
{id:'9t',t:'Test du niveau',s:'80 % pour le certificat',test:1,gen:['sentMeaning','sentComplete']}]},
{n:10,t:'Vocabulaire coranique',ar:'مُفْرَدَات القُرْآن',d:'Mots fréquents du Coran, prononciation et traduction.',ls:[
{id:'10a',t:'Mots fréquents',s:'15 mots essentiels',gen:['qv']},
{id:'10t',t:'Test du niveau',s:'80 % pour le certificat',test:1,gen:['qv']}]},
{n:11,t:'Lecture des douas',ar:'الأَدْعِيَة',d:'Matin, soir, quotidien et après la prière.',ls:[
{id:'11a',t:'Douas du quotidien',s:'6 invocations',reader:{kind:'doua'}}]},
{n:12,t:'Lecture du Coran',ar:'القُرْآن الكَرِيم',d:'Sourates courtes verset par verset, initiation au Tajwid.',ls:[
{id:'12a',t:'Al-Fatiha',s:'7 versets',reader:{kind:'surah',key:'fatiha'}},
{id:'12b',t:'Al-Ikhlas',s:'4 versets',reader:{kind:'surah',key:'ikhlas'}},
{id:'12c',t:'Al-Falaq',s:'5 versets',reader:{kind:'surah',key:'falaq'}},
{id:'12d',t:'An-Nas',s:'6 versets',reader:{kind:'surah',key:'nas'}}]}];
const ALL_LESSONS=[];LEVELS.forEach(lv=>lv.ls.forEach(ls=>ALL_LESSONS.push({lv,ls})));
const BADGES=[
['first','Premier pas','Une leçon terminée'],['perfect','Sans faute','100 % à une leçon'],['streak3','Régulier','3 jours de suite'],
['streak7','Assidu','7 jours de suite'],['alpha14','Mi-alphabet','14 lettres maîtrisées'],['alpha28','Alphabet complet','28 lettres maîtrisées'],
['writer','Calligraphe','Un tracé à 75 %+'],['fatiha','Al-Fatiha','Sourate lue'],['xp500','500 XP','Persévérance']];
const RANKS=[['Débutant','مُبْتَدِئ',0],['Apprenti','مُتَعَلِّم',200],['Lecteur','قَارِئ',600],['Lecteur confirmé','قَارِئ مُتْقِن',1200],['Avancé','مُتَقَدِّم',2200],['Expert','مَاهِر',3500]];
const DAY=86400000, INTERVALS=[0,1,3,7,14,30];
const STORE='monarabe.v1';
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const others=(arr,ex,n)=>shuffle(arr.filter(x=>!ex.includes(x))).slice(0,n);
const strip=s=>s.replace(/[\u064B-\u0652\u0670\u0640]/g,'');
const dkey=d=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const weekStart=()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d;};
const CONS=LETTERS.filter(l=>l.c!=='ا');
const CONNECT=LETTERS.filter(l=>!l.nc);
const mk=o=>({kind:'mcq',...o,choices:o.noShuffle?o.choices:shuffle(o.choices)});
const syl=(L,h)=>L.c+H[h].m;
const sylT=(L,h)=>L.s+H[h].v;
const FORMN={iso:'Isolée',ini:'Initiale',med:'Médiane',fin:'Finale'};
function letterPool(c){return c.letter?[c.letter]:(c.pool||LETTERS);}
const G={
l2n:c=>{const L=pick(letterPool(c));return mk({instr:'Quel est le nom de cette lettre ?',ar:L.c,big:1,say:L.ar,item:'L:'+L.c,choices:[{fr:L.n,ok:1},...others(LETTERS,[L],3).map(x=>({fr:x.n}))],explain:`${L.c} se nomme ${L.n}, son « ${L.t} ». Repère : ${L.d}.`});},
n2l:c=>{const L=pick(letterPool(c));const g=groupOf(L.c).filter(x=>x!==L.c).map(x=>BYC[x]);const d=[...shuffle(g),...others(LETTERS,[L,...g],3)].slice(0,3);return mk({instr:`Quelle lettre est « ${L.n} » ?`,item:'L:'+L.c,choices:[{ar:L.c,ok:1},...d.map(x=>({ar:x.c}))],explain:`${L.n} s'écrit ${L.c} : ${L.d}.`});},
listen:c=>{const L=pick(letterPool(c));return mk({instr:'Écoute et choisis la lettre entendue',say:L.ar,auto:1,item:'L:'+L.c,choices:[{ar:L.c,ok:1},...others(LETTERS,[L],3).map(x=>({ar:x.c}))],explain:`Tu as entendu « ${L.n} » : ${L.c}.`});},
similar:c=>{let g=c.letter&&groupOf(c.letter.c).length?groupOf(c.letter.c):pick(GROUPS);const L=c.letter&&g.includes(c.letter.c)?c.letter:BYC[pick(g)];let ch=g.slice(0,4).map(x=>BYC[x]);if(!ch.includes(L))ch[0]=L;if(ch.length<3)ch=ch.concat(others(LETTERS,ch,3-ch.length));return mk({instr:`Trouve la lettre « ${L.n} »`,sub:'Observe bien les points',item:'L:'+L.c,choices:ch.map(x=>({ar:x.c,ok:x===L?1:0})),explain:ch.map(x=>`${x.c} ${x.n} : ${x.d}`).join(' · ')});},
missing:c=>{const i=Math.floor(Math.random()*25);const seq=LETTERS.slice(i,i+4);const k=Math.floor(Math.random()*4);const L=seq[k];return mk({instr:"Quelle lettre manque dans l'ordre de l'alphabet ?",ar:seq.map((x,j)=>j===k?'؟':x.c).join('  '),fs:'calc(48px * var(--ar))',item:'L:'+L.c,choices:[{ar:L.c,ok:1},...others(LETTERS,[L],3).map(x=>({ar:x.c}))],explain:`Ordre (de droite à gauche) : ${seq.map(x=>x.c).join(' ')}. La lettre manquante est ${L.n}.`});},
haraka:(c,h)=>{const L=c.letter&&c.letter.c!=='ا'?c.letter:pick(CONS);const o=pick(CONS.filter(x=>x!==L));const alt=['fatha','kasra','damma'];const ch=[...alt.map(v=>({L,v})),{L:o,v:h}];const hh=H[h];const ex=`La ${hh.n} (${hh.d}) donne le son « ${hh.v} » : ${syl(L,h)} se lit « ${sylT(L,h)} ».`;if(Math.random()<.5)return mk({instr:'Comment se lit cette syllabe ?',ar:syl(L,h),big:1,say:syl(L,h),item:'Y:'+L.c,choices:ch.map(x=>({fr:sylT(x.L,x.v),ok:x.L===L&&x.v===h?1:0})),explain:ex});return mk({instr:`Quelle syllabe se lit « ${sylT(L,h)} » ?`,item:'Y:'+L.c,choices:ch.map(x=>({ar:syl(x.L,x.v),ok:x.L===L&&x.v===h?1:0})),explain:ex});},
hFatha:c=>G.haraka(c,'fatha'),hKasra:c=>G.haraka(c,'kasra'),hDamma:c=>G.haraka(c,'damma'),hAny:c=>G.haraka(c,pick(['fatha','kasra','damma'])),
hListen:c=>{const L=pick(CONS),h=pick(['fatha','kasra','damma']);return mk({instr:'Écoute et choisis la syllabe',say:syl(L,h),auto:1,item:'Y:'+L.c,choices:['fatha','kasra','damma'].map(v=>({ar:syl(L,v),ok:v===h?1:0})),explain:`On entend « ${sylT(L,h)} » : ${H[h].n} (${H[h].d}).`});},
formWhich:c=>{const L=c.letter&&!c.letter.nc?c.letter:pick(CONNECT);const f=pick(['ini','med','fin']);const d={ini:"Forme initiale : la lettre est reliée seulement à gauche (début de mot).",med:"Forme médiane : la lettre est reliée des deux côtés (milieu de mot).",fin:"Forme finale : la lettre est reliée seulement à droite (fin de mot)."};return mk({instr:'Dans quelle position est cette lettre ?',ar:L[f],big:1,item:'F:'+L.c,noShuffle:1,choices:['iso','ini','med','fin'].map(k=>({fr:FORMN[k],ok:k===f?1:0})),explain:`${d[f]} Lettre : ${L.n} (${L.c}).`});},
formMatch:c=>{const L=c.letter&&!c.letter.nc?c.letter:pick(CONNECT);const f=pick(['ini','med','fin']);const g=groupOf(L.c).filter(x=>x!==L.c).map(x=>BYC[x]);const d=[...shuffle(g),...others(LETTERS,[L,...g],3)].slice(0,3);return mk({instr:'Quelle est la forme isolée de cette lettre ?',ar:L[f],big:1,item:'F:'+L.c,choices:[{ar:L.c,ok:1},...d.map(x=>({ar:x.c}))],explain:`${L[f]} est la forme ${FORMN[f].toLowerCase()} de ${L.c} (${L.n}).`});},
nonConn:c=>{const L=BYC[pick(NC.split(''))];return mk({instr:"Laquelle ne s'attache jamais à la lettre suivante ?",item:'F:'+L.c,choices:[{ar:L.c,ok:1},...others(CONNECT,[],3).map(x=>({ar:x.c}))],explain:"Six lettres ne se relient jamais à la lettre qui les suit (à leur gauche) : ا د ذ ر ز و. Le mot est alors coupé après elles."});},
inWord:c=>{const W=pick(WORDS.filter(w=>strip(w.ar).length>=3));const s=Array.from(strip(W.ar)).map(x=>'أإآ'.includes(x)?'ا':x);const pos=pick([0,s.length-1]);const L=BYC[s[pos]];return mk({instr:pos===0?'Quelle est la première lettre de ce mot (à droite) ?':'Quelle est la dernière lettre de ce mot (à gauche) ?',ar:W.ar,fs:'calc(60px * var(--ar))',item:'F:'+L.c,choices:[{ar:L.c,ok:1},...others(LETTERS,[L,...s.map(x=>BYC[x])],3).map(x=>({ar:x.c}))],explain:`${W.ar} (${W.t}, « ${W.fr} ») : la lettre ${pos===0?'initiale':'finale'} est ${L.c} (${L.n}).`});},
longSound:c=>{const L=pick(CONS.filter(x=>!'اوي'.includes(x.c)));const h=pick(['fatha','kasra','damma']);const lg=LONG[h];const ar=syl(L,h)+lg[0];const ch=['fatha','kasra','damma'].map(v=>({fr:L.s+LONG[v][1],ok:v===h?1:0}));ch.push({fr:sylT(L,h),ok:0});return mk({instr:'Comment se lit cette syllabe ?',ar,big:1,say:ar,item:'Y:'+L.c,choices:ch,explain:`${H[h].n} + ${lg[2]} (${lg[0]}) = voyelle longue « ${lg[1]} », tenue 2 temps : ${ar} = ${L.s}${lg[1]}.`});},
shortLong:c=>{const L=pick(CONS.filter(x=>!'اوي'.includes(x.c)));const h=pick(['fatha','kasra','damma']);const lng=Math.random()<.5;const ar=syl(L,h)+(lng?LONG[h][0]:'');return mk({instr:'Voyelle courte ou longue ?',ar,big:1,say:ar,item:'Y:'+L.c,noShuffle:1,choices:[{fr:'Courte',ok:lng?0:1},{fr:'Longue',ok:lng?1:0}],explain:lng?`${LONG[h][2]} après la ${H[h].n} allonge le son : « ${L.s}${LONG[h][1]} ».`:`Aucune lettre de prolongation après la ${H[h].n} : son court « ${sylT(L,h)} ».`});},
sukun:c=>{const w=pick(SUKUN);const base=w[1];const o=pick(SUKUN.filter(x=>x!==w))[1];return mk({instr:'Comment se lit ce mot ?',ar:w[0],fs:'calc(64px * var(--ar))',say:w[0],item:'G:sukun',choices:[{fr:base,ok:1},{fr:base+'a'},{fr:base+'u'},{fr:o}],explain:`Le soukoun (petit rond ْ) indique une consonne sans voyelle : ${w[0]} = ${base}.`});},
shadda:c=>{const w=pick(SHADDA);const o=others(SHADDA,[w],2).map(x=>x[1]);return mk({instr:'Comment se lit ce mot ?',ar:w[0],fs:'calc(64px * var(--ar))',say:w[0],item:'G:shadda',choices:[{fr:w[1],ok:1},{fr:w[2]},...o.map(x=>({fr:x}))],explain:`La chadda (ّ) double la consonne : ${w[0]} se lit « ${w[1]} » et non « ${w[2]} ».`});},
tanwin:c=>{const L=pick(CONS.filter(x=>x.c!=='ء'));const T=[['\u064C','un'],['\u064D','in'],['\u064B\u0627','an']];const t=pick(T);const ar=L.c+t[0];return mk({instr:'Comment se lit cette syllabe ?',ar,big:1,say:ar,item:'G:tanwin',choices:[...T.map(x=>({fr:L.s+x[1],ok:x===t?1:0})),{fr:L.s+t[1][0]}],explain:`Le tanwin double la voyelle finale et ajoute un « n » : ${ar} = ${L.s}${t[1]}.`});},
signName:c=>{const S=[['بْ','Soukoun',"Petit rond : pas de voyelle."],['بّ','Chadda',"Petit « w » : consonne doublée."],['بٌ','Tanwin',"Voyelle doublée : ajoute « n »."],['ء','Hamza',"Petite tête de ع : arrêt glottal, comme la coupure dans « a-ha »."]];const s=pick(S);return mk({instr:'Quel est ce signe ?',ar:s[0],big:1,item:'G:signs',choices:S.map(x=>({fr:x[1],ok:x===s?1:0})),explain:`${s[1]} : ${s[2]}`});},
wordRead:c=>{const W=c.word||pick(WORDS);return mk({instr:'Comment se lit ce mot ?',ar:W.ar,fs:'calc(64px * var(--ar))',say:W.ar,item:'W:'+W.i,choices:[{fr:W.t,ok:1},...others(WORDS,[W],3).map(x=>({fr:x.t}))],explain:`${W.ar} se lit « ${W.t} » et signifie « ${W.fr} ».`});},
wordMeaning:c=>{const W=c.word||pick(WORDS);return mk({instr:'Que signifie ce mot ?',ar:W.ar,fs:'calc(64px * var(--ar))',say:W.ar,ph:W.t,item:'W:'+W.i,choices:[{fr:W.fr,ok:1},...others(WORDS,[W],3).map(x=>({fr:x.fr}))],explain:`${W.ar} (${W.t}) = « ${W.fr} ».`});},
wordBuild:c=>{const W=c.word||pick(WORDS.filter(w=>strip(w.ar).length<=5));const ans=strip(W.ar);return {kind:'order',instr:`Forme le mot « ${W.fr} »`,sub:W.t,say:W.ar,item:'W:'+W.i,answer:ans,tiles:shuffle(Array.from(ans).map((ch,k)=>({ch,k}))),explain:`${W.ar} (${W.t}) s'écrit ${Array.from(ans).join(' + ')}. Les lettres se relient automatiquement.`};},
dictation:c=>{const W=pick(WORDS.filter(w=>strip(w.ar).length<=5));const q=G.wordBuild({word:W});return {...q,instr:'Écoute et reconstruis le mot',sub:'',auto:1};},
sentMeaning:c=>{const S=pick(SENT);return mk({instr:'Que signifie cette phrase ?',ar:S.ar,fs:'calc(40px * var(--ar))',say:S.ar,ph:S.t,item:'S:'+S.i,choices:[{fr:S.fr,ok:1},...others(SENT,[S],3).map(x=>({fr:x.fr}))],explain:`${S.ar} — ${S.t} — « ${S.fr} »`});},
sentComplete:c=>{const S=pick(SENT);const idx=Math.floor(Math.random()*S.w.length);const ans=S.w[idx];const pool=[...new Set(SENT.flatMap(x=>x.w))].filter(x=>x!==ans);return mk({instr:'Complète la phrase',ar:S.w.map((x,j)=>j===idx?'_____':x).join(' '),fs:'calc(40px * var(--ar))',sub:S.fr,item:'S:'+S.i,choices:[{ar:ans,ok:1},...shuffle(pool).slice(0,3).map(x=>({ar:x}))],explain:`${S.ar} — « ${S.fr} »`});},
qv:c=>{const W=pick(QV);if(Math.random()<.5)return mk({instr:'Que signifie ce mot du Coran ?',ar:W.ar,fs:'calc(64px * var(--ar))',say:W.ar,ph:W.t,item:'Q:'+W.i,choices:[{fr:W.fr,ok:1},...others(QV,[W],3).map(x=>({fr:x.fr}))],explain:`${W.ar} (${W.t}) = « ${W.fr} ».`});return mk({instr:`Quel mot signifie « ${W.fr} » ?`,item:'Q:'+W.i,choices:[{ar:W.ar,ok:1},...others(QV,[W],3).map(x=>({ar:x.ar}))],explain:`« ${W.fr} » se dit ${W.ar} (${W.t}).`});}
};
function freshP(settings){return {xp:0,streak:0,lastDay:null,days:{},lessons:{},mastered:{},srs:{},badges:{},certs:{},ws:{model:0,free:0,word:0,form:0},weekXp:{},weekWrites:{},sessions:0,settings:settings||{goal:15,reminder:'19:00',size:'m',phon:true,trans:true,speed:1,theme:'light'}};}

export { TW, NC, RAW, LETTERS, BYC, GROUPS, groupOf, WORDS, SENT, QV, SUKUN, SHADDA, H, LONG, SURAHS, DOUAS, TAJWID, LEVELS, ALL_LESSONS, BADGES, RANKS, DAY, STORE, shuffle, pick, others, strip, dkey, weekStart, CONS, CONNECT, mk, syl, sylT, FORMN, letterPool, G, freshP, INTERVALS };
