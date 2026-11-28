// @ts-nocheck
// Iqra — composant racine : état, logique pédagogique, écriture, audio, compte.
// Rendu identique à la maquette (design-reference/Iqra.dc.html).
import React from 'react';
import { TW, NC, RAW, LETTERS, BYC, GROUPS, groupOf, WORDS, SENT, QV, SUKUN, SHADDA, H, LONG, SURAHS, DOUAS, TAJWID, LEVELS, ALL_LESSONS, BADGES, RANKS, DAY, STORE, shuffle, pick, others, strip, dkey, weekStart, CONS, CONNECT, mk, syl, sylT, FORMN, letterPool, G, freshP, INTERVALS } from './lib/engine';
import { cloudEnabled, onAuth, signIn, signUp, signOut, resetPassword, updatePassword, pullProgress, pushProgress, logResult, authError } from './lib/cloud';
import Auth from './screens/Auth';
import BottomNav from './components/BottomNav';
import CertificateModal from './components/CertificateModal';
import Home from './screens/Home';
import Learn from './screens/Learn';
import LetterCard from './screens/LetterCard';
import Letters from './screens/Letters';
import Level from './screens/Level';
import Profile from './screens/Profile';
import Quiz from './screens/Quiz';
import Reader from './screens/Reader';
import ResetDialog from './components/ResetDialog';
import Result from './screens/Result';
import Review from './screens/Review';
import Splash from './components/Splash';
import Toast from './components/Toast';
import Write from './screens/Write';

export default class App extends React.Component<any, any> {
  state={screen:'home',tab:'home',levelN:1,letterIdx:0,quiz:null,res:null,write:{kind:'letter',idx:1,form:'ini',word:0,model:true,tool:'pen',res:null,reveal:false},reader:null,playing:-1,playAll:false,repeat:false,splash:true,user:null,syncedAt:null,auth:{mode:'login',email:'',password:'',busy:false,msg:'',err:''},toast:'',confirmReset:false,certView:null,lettersBack:'learn',p:freshP()};
  strokes=[];
  componentDidMount(){
    try{const s=localStorage.getItem(STORE);if(s){const p=JSON.parse(s);const f=freshP();this.setState({p:{...f,...p,ws:{...f.ws,...(p.ws||{})},settings:{...f.settings,...(p.settings||{})}}});}}catch(e){}
    this.tick=setInterval(()=>{if(document.hidden)return;this.upd(p=>{const k=dkey();p.days[k]=(p.days[k]||0)+15;},true);},15000);
    this.onResize=()=>this.setupCanvas();window.addEventListener('resize',this.onResize);
    if(window.speechSynthesis){speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{this.voices=speechSynthesis.getVoices();};}
    this.audio=new Audio();this.audio.onended=()=>this.onAudioEnd();this.st=setTimeout(()=>this.setState({splash:false}),1800);
    this.unsubAuth=onAuth((user,event)=>{this.setState({user});if(event==='PASSWORD_RECOVERY'){this.setAuth({mode:'newpass',msg:'',err:''});this.go('auth','profile');}if(user&&(event==='SIGNED_IN'||event==='INITIAL_SESSION'))this.syncFromCloud(user);});
  }
  componentWillUnmount(){this.unsubAuth&&this.unsubAuth();clearInterval(this.tick);window.removeEventListener('resize',this.onResize);this.audio&&this.audio.pause();}
  componentDidUpdate(pp,ps){document.body.style.background=this.state.p.settings.theme==='dark'?'#03211D':'#FAF7F0';}
  upd(fn,silent){const p=JSON.parse(JSON.stringify(this.state.p));fn(p);p.updatedAt=Date.now();const nb=silent?[]:this.checkBadges(p);try{localStorage.setItem(STORE,JSON.stringify(p));}catch(e){}if(this.state.user)pushProgress(this.state.user.id,p);this.setState({p});return nb;}
  checkBadges(p){const got=[];const m=this.masteredOf(p).length;const s=this.streakOf(p);const cond={first:p.sessions>=1,perfect:!!p._perfect,streak3:s>=3,streak7:s>=7,alpha14:m>=14,alpha28:m>=28,writer:!!p._writer,fatiha:(p.lessons['12a']||0)>=60,xp500:p.xp>=500};BADGES.forEach(([id,t,d])=>{if(cond[id]&&!p.badges[id]){p.badges[id]=dkey();got.push({t,d});}});return got;}
  markActive(p){const t=dkey(),y=dkey(new Date(Date.now()-DAY));if(p.lastDay===t)return;p.streak=p.lastDay===y?p.streak+1:1;p.lastDay=t;}
  streakOf(p){const t=dkey(),y=dkey(new Date(Date.now()-DAY));return (p.lastDay===t||p.lastDay===y)?p.streak:0;}
  masteredOf(p){return LETTERS.filter(l=>p.mastered[l.c]||((p.srs['L:'+l.c]||{}).b>=3)).map(l=>l.c);}
  srs(p,key,ok){if(!key)return;const s=p.srs[key]||{b:0,e:0,n:0};s.n++;if(ok)s.b=Math.min(s.b+1,5);else{s.b=0;s.e++;}s.due=Date.now()+INTERVALS[s.b]*DAY;p.srs[key]=s;}
  say(t){if(!t)return;if(!window.speechSynthesis){this.flash("Synthèse vocale indisponible sur ce navigateur.");return;}const v=(this.voices||speechSynthesis.getVoices()).find(x=>/^ar/i.test(x.lang));const u=new SpeechSynthesisUtterance(t);u.lang=v?v.lang:'ar-SA';if(v)u.voice=v;else this.flash("Aucune voix arabe installée sur l'appareil : ajoutez-en une dans les réglages système.");u.rate=0.8*(this.state.p.settings.speed||1);speechSynthesis.cancel();speechSynthesis.speak(u);}
  flash(m){this.setState({toast:m});clearTimeout(this.tt);this.tt=setTimeout(()=>this.setState({toast:''}),3200);}
  go(screen,tab){if(this.audio)this.audio.pause();this.setState({screen,tab:tab||this.state.tab,playing:-1,playAll:false});window.scrollTo(0,0);}
  lessonDone(p,id){return (p.lessons[id]||0)>=60;}
  todayLesson(p){const x=ALL_LESSONS.find(({ls})=>!this.lessonDone(p,ls.id))||ALL_LESSONS[0];return x;}
  openLesson(lv,ls){
    if(ls.gen)return this.startQuiz({title:`Niveau ${lv.n} · ${ls.t}`,lessonId:ls.id,levelN:lv.n,test:ls.test,gen:ls.gen,pool:ls.pool?LETTERS.slice(ls.pool[0],ls.pool[1]):null,n:ls.test?12:8});
    if(ls.write){this.setState(s=>({levelN:lv.n,write:{...s.write,kind:ls.write.kind,model:ls.write.model,res:null,reveal:false}}),()=>{this.strokes=[];this.go('write','write');});return;}
    if(ls.reader){this.setState({levelN:lv.n,reader:{...ls.reader,id:ls.id}});this.go('reader','learn');}
  }
  startQuiz(cfg){const qs=[];for(let k=0;k<cfg.n;k++){let q=null;for(let t=0;t<5&&!q;t++){try{q=cfg.make?cfg.make(k):G[pick(cfg.gen)]({pool:cfg.pool,letter:cfg.letter});}catch(e){q=null;}}if(q)qs.push(q);}
    this.setState({quiz:{...cfg,qs,i:0,sel:-1,answered:false,ok:false,correct:0,built:[],start:Date.now()}});this.go('quiz');
    if(qs[0]&&qs[0].auto)setTimeout(()=>this.say(qs[0].say),400);}
  answer(ci){const z=this.state.quiz;if(z.answered)return;const q=z.qs[z.i];const ok=!!q.choices[ci].ok;this.upd(p=>this.srs(p,q.item,ok),true);this.setState({quiz:{...z,sel:ci,answered:true,ok,correct:z.correct+(ok?1:0)}});}
  checkOrder(){const z=this.state.quiz;if(z.answered||!z.built.length)return;const q=z.qs[z.i];const ok=z.built.map(k=>q.tiles[k].ch).join('')===q.answer;this.upd(p=>this.srs(p,q.item,ok),true);this.setState({quiz:{...z,answered:true,ok,correct:z.correct+(ok?1:0)}});}
  nextQ(){const z=this.state.quiz;if(z.i+1>=z.qs.length)return this.finishQuiz();const q=z.qs[z.i+1];this.setState({quiz:{...z,i:z.i+1,sel:-1,answered:false,ok:false,built:[]}});if(q.auto)setTimeout(()=>this.say(q.say),300);}
  finishQuiz(){const z=this.state.quiz;const total=z.qs.length;const pct=Math.round(100*z.correct/total);const xp=z.correct*10+(pct===100?20:0);let cert=null;
    const nb=this.upd(p=>{p.xp+=xp;const wk=dkey(weekStart());p.weekXp[wk]=(p.weekXp[wk]||0)+xp;p.sessions++;if(pct===100)p._perfect=true;if(z.lessonId)p.lessons[z.lessonId]=Math.max(p.lessons[z.lessonId]||0,pct);if(z.test&&pct>=80&&!p.certs[z.levelN]){p.certs[z.levelN]=dkey();cert=LEVELS[z.levelN-1];}this.markActive(p);});
    const msg=pct>=80?'Très bon travail. Continue à ce rythme.':pct>=50?'Bonne séance. Les erreurs sont ajoutées à tes révisions.':'Chaque erreur fait progresser. Elles reviendront dans tes révisions.';
    if(this.state.user)logResult({kind:'quiz',lesson_id:z.lessonId||null,level:z.levelN||null,title:z.title,score:pct,correct:z.correct,total,xp});
    this.setState({res:{pct,correct:z.correct,total,xp,msg,badges:nb,cert:cert?`Niveau ${cert.n} · ${cert.t}`:'',title:z.title}});this.go('result');}
  dueKeys(p){const now=Date.now();return Object.entries(p.srs).filter(([k,s])=>s.due<=now&&(s.e>0)).sort((a,b)=>b[1].e-a[1].e).map(([k])=>k);}
  qFromKey(k){const [t,v]=[k.slice(0,1),k.slice(2)];if(t==='L')return G[pick(['l2n','n2l','listen','similar'])]({letter:BYC[v]});if(t==='Y')return G.hAny({letter:BYC[v]});if(t==='F'){const L=BYC[v];return L&&!L.nc?G[pick(['formWhich','formMatch'])]({letter:L}):G.nonConn({});}if(t==='W')return G[pick(['wordRead','wordMeaning'])]({word:WORDS[+v]});if(t==='S')return G.sentMeaning({});if(t==='Q')return G.qv({});if(t==='G')return G[v==='sukun'?'sukun':v==='shadda'?'shadda':v==='tanwin'?'tanwin':'signName']({});return null;}
  keyLabel(k){const t=k[0],v=k.slice(2);if(t==='L'){const L=BYC[v];return {label:L.n,sub:'Reconnaissance de la lettre',ar:L.c};}if(t==='Y'){const L=BYC[v];return {label:`Syllabes avec ${L.n}`,sub:'Voyelles',ar:L.c+'َ '+L.c+'ِ '+L.c+'ُ'};}if(t==='F'){const L=BYC[v];return {label:`Formes de ${L.n}`,sub:'Lettres attachées',ar:L.med};}if(t==='W'){const W=WORDS[+v];return {label:W.fr,sub:'Mot oublié',ar:W.ar};}if(t==='S'){const S=SENT[+v];return {label:S.fr,sub:'Phrase',ar:S.w[0]};}if(t==='Q'){const W=QV[+v];return {label:W.fr,sub:'Vocabulaire coranique',ar:W.ar};}const n={sukun:['Soukoun','بْ'],shadda:['Chadda','بّ'],tanwin:['Tanwin','بٌ'],signs:['Signes','ء']}[v]||['Signe',''];return {label:n[0],sub:'Signe mal compris',ar:n[1]};}
  startReview(){const p=this.state.p;const keys=this.dueKeys(p).slice(0,10);if(keys.length){this.startQuiz({title:'Révision personnalisée',n:Math.max(keys.length,5),make:k=>this.qFromKey(keys[k%keys.length])});return;}
    const seen=LETTERS.filter(l=>p.srs['L:'+l.c]);const pool=seen.length>=4?seen:LETTERS.slice(0,7);this.startQuiz({title:'Révision libre',n:8,gen:['l2n','n2l','listen'],pool});}
  // ---------- writing ----------
  bgRef=el=>{this.bgEl=el;if(el)requestAnimationFrame(()=>this.setupCanvas());};
  drawRef=el=>{if(this.drawEl&&this.drawEl!==el)this.detach(this.drawEl);this.drawEl=el;if(el){this.attach(el);requestAnimationFrame(()=>this.setupCanvas());}};
  attach(el){const pos=e=>{const r=el.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];};
    this.h={down:e=>{e.preventDefault();el.setPointerCapture(e.pointerId);this.cur={erase:this.state.write.tool==='eraser',pts:[pos(e)]};this.strokes.push(this.cur);this.paint();},
      move:e=>{if(!this.cur)return;e.preventDefault();this.cur.pts.push(pos(e));this.paint();},
      up:()=>{this.cur=null;}};
    el.addEventListener('pointerdown',this.h.down);el.addEventListener('pointermove',this.h.move);el.addEventListener('pointerup',this.h.up);el.addEventListener('pointercancel',this.h.up);}
  detach(el){if(!this.h)return;el.removeEventListener('pointerdown',this.h.down);el.removeEventListener('pointermove',this.h.move);el.removeEventListener('pointerup',this.h.up);el.removeEventListener('pointercancel',this.h.up);}
  setupCanvas(){if(!this.bgEl||!this.drawEl)return;const r=this.drawEl.getBoundingClientRect();if(!r.width)return;this.cw=r.width;this.ch=r.height;const d=window.devicePixelRatio||1;this.dpr=d;[this.bgEl,this.drawEl].forEach(c=>{c.width=Math.round(r.width*d);c.height=Math.round(r.height*d);});this.drawBg();this.paint();
    if(document.fonts&&!this.fontOk)document.fonts.load('200px "Noto Naskh Arabic"','بسم').then(()=>{this.fontOk=true;this.drawBg();});}
  target(){const w=this.state.write;const L=LETTERS[w.idx];if(w.kind==='word'){const W=WORDS[w.word];return {txt:strip(W.ar),name:W.fr,desc:`${W.t} · mot complet`,say:W.ar,key:'W:'+W.i,big:false};}if(w.kind==='form')return {txt:L[w.form],name:`${L.n} · forme ${FORMN[w.form].toLowerCase()}`,desc:L.nc?"Lettre non attachante":"Lettre attachée",say:L.ar,key:'F:'+L.c,big:true};return {txt:L.c,name:L.n,desc:`Son « ${L.t} » · ${L.d}`,say:L.ar,key:'L:'+L.c,big:true};}
  modelFont(ctx){const t=this.target();let size=t.big?200:130;ctx.font=`${size}px "Noto Naskh Arabic", serif`;let w=ctx.measureText(t.txt).width;if(w>this.cw*0.84){size=size*this.cw*0.84/w;ctx.font=`${size}px "Noto Naskh Arabic", serif`;w=ctx.measureText(t.txt).width;}return {t,w,size,y:this.ch*0.64};}
  drawModel(ctx,color){const m=this.modelFont(ctx);ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.direction='rtl';ctx.fillText(m.t.txt,this.cw/2,m.y);return m;}
  css(v){return getComputedStyle(this.drawEl).getPropertyValue(v).trim()||'#14231F';}
  drawBg(anim){const c=this.bgEl;if(!c||!this.cw)return;const ctx=c.getContext('2d');ctx.setTransform(this.dpr,0,0,this.dpr,0,0);ctx.clearRect(0,0,this.cw,this.ch);const W=this.cw,Hh=this.ch,line=this.css('--line'),em=this.css('--em'),ink=this.css('--ink');
    ctx.strokeStyle=line;ctx.lineWidth=1;[0.2,0.86].forEach(f=>{ctx.beginPath();ctx.moveTo(16,Hh*f);ctx.lineTo(W-16,Hh*f);ctx.stroke();});
    ctx.setLineDash([6,6]);ctx.strokeStyle=em;ctx.globalAlpha=.5;ctx.beginPath();ctx.moveTo(16,Hh*0.64);ctx.lineTo(W-16,Hh*0.64);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
    ctx.strokeStyle=em;ctx.fillStyle=em;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(W-20,22);ctx.lineTo(W-64,22);ctx.stroke();ctx.beginPath();ctx.moveTo(W-64,22);ctx.lineTo(W-56,17);ctx.lineTo(W-56,27);ctx.fill();ctx.font='600 11px Inter, sans-serif';ctx.textAlign='right';ctx.fillText('droite → gauche',W-72,26);
    const w=this.state.write;if(w.model||w.reveal||anim!=null){ctx.globalAlpha=w.reveal&&!w.model?.28:.14;this.drawModel(ctx,ink);ctx.globalAlpha=1;}
    if(anim!=null){const m=this.modelFont(ctx);const left=W/2-m.w/2-10,right=W/2+m.w/2+10;const x=right-(right-left)*anim;ctx.save();ctx.beginPath();ctx.rect(x,0,W-x,Hh);ctx.clip();ctx.globalAlpha=.85;this.drawModel(ctx,em);ctx.restore();ctx.globalAlpha=1;ctx.fillStyle=em;ctx.beginPath();ctx.arc(x,m.y,7,0,7);ctx.fill();}}
  paintStrokes(ctx,ink){ctx.lineCap='round';ctx.lineJoin='round';this.strokes.forEach(s=>{ctx.globalCompositeOperation=s.erase?'destination-out':'source-over';ctx.strokeStyle=ink;ctx.fillStyle=ink;ctx.lineWidth=s.erase?30:12;const p=s.pts;if(p.length===1){ctx.beginPath();ctx.arc(p[0][0],p[0][1],ctx.lineWidth/2,0,7);ctx.fill();return;}ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length-1;i++){const mx=(p[i][0]+p[i+1][0])/2,my=(p[i][1]+p[i+1][1])/2;ctx.quadraticCurveTo(p[i][0],p[i][1],mx,my);}const l=p[p.length-1];ctx.lineTo(l[0],l[1]);ctx.stroke();});ctx.globalCompositeOperation='source-over';}
  paint(){const c=this.drawEl;if(!c||!this.cw)return;const ctx=c.getContext('2d');ctx.setTransform(this.dpr,0,0,this.dpr,0,0);ctx.clearRect(0,0,this.cw,this.ch);this.paintStrokes(ctx,this.css('--ink'));}
  animate(){cancelAnimationFrame(this.raf);const t0=performance.now(),D=1800;const step=n=>{const k=Math.min(1,(n-t0)/D);this.drawBg(k);if(k<1)this.raf=requestAnimationFrame(step);else setTimeout(()=>this.drawBg(),600);};this.raf=requestAnimationFrame(step);}
  analyze(){if(!this.strokes.filter(s=>!s.erase).length){this.flash("Trace d'abord la lettre dans le cadre.");return;}
    const W=Math.round(this.cw),Hh=Math.round(this.ch);const mkc=()=>{const c=document.createElement('canvas');c.width=W;c.height=Hh;return c;};
    const a=mkc(),ac=a.getContext('2d');this.drawModel(ac,'#000');const b=mkc(),bc=b.getContext('2d');this.paintStrokes(bc,'#000');
    const ta=ac.getImageData(0,0,W,Hh).data,ua=bc.getImageData(0,0,W,Hh).data;const C=5,gw=Math.ceil(W/C),gh=Math.ceil(Hh/C);const T=new Uint8Array(gw*gh),U=new Uint8Array(gw*gh);
    for(let y=0;y<Hh;y+=2)for(let x=0;x<W;x+=2){const i=(y*W+x)*4+3,g=Math.floor(y/C)*gw+Math.floor(x/C);if(ta[i]>110)T[g]=1;if(ua[i]>110)U[g]=1;}
    const dil=(A,r)=>{const o=new Uint8Array(A.length);for(let y=0;y<gh;y++)for(let x=0;x<gw;x++)if(A[y*gw+x])for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const yy=y+dy,xx=x+dx;if(yy>=0&&yy<gh&&xx>=0&&xx<gw)o[yy*gw+xx]=1;}return o;};
    const Td=dil(T,2),Ud=dil(U,2);let tc=0,uc=0,ht=0,hu=0;for(let i=0;i<T.length;i++){if(T[i]){tc++;if(Ud[i])ht++;}if(U[i]){uc++;if(Td[i])hu++;}}
    const R=tc?ht/tc:0,P=uc?hu/uc:0;const score=Math.round(100*(R+P?2*R*P/(R+P):0));const w=this.state.write;
    let tip=R<0.6?"Il manque des parties de la forme : vérifie la boucle, la queue et les points.":P<0.6?"Une partie du tracé sort du modèle : reste sur la ligne de base et garde la bonne taille.":"La forme et la position correspondent bien au modèle.";
    if(w.kind==='word'){const pts=this.strokes.filter(s=>!s.erase).flatMap(s=>s.pts);const xs=pts.map(p=>p[0]);const mid=(Math.min(...xs)+Math.max(...xs))/2;const first=this.strokes.find(s=>!s.erase).pts[0][0];tip+=first>=mid?" Tu as bien commencé à droite.":" Attention : en arabe, on commence le mot à droite.";}
    const col=score>=75?'var(--em)':score>=55?'var(--gold-ink)':'var(--bad)';const msg=score>=75?'Excellent tracé':score>=55?'Bon début':'Réessaie';
    const t=this.target();let nb=[];
    nb=this.upd(p=>{this.srs(p,t.key,score>=60);if(score>=60){const k=w.kind==='word'?'word':w.kind==='form'?'form':(w.model?'model':'free');p.ws[k]=(p.ws[k]||0)+1;}if(score>=75)p._writer=true;const wk=dkey(weekStart());p.weekWrites[wk]=(p.weekWrites[wk]||0)+1;p.xp+=score>=60?5:1;
      LEVELS.forEach(lv=>lv.ls.forEach(ls=>{if(ls.need&&(p.ws[ls.need[0]]||0)>=ls.need[1])p.lessons[ls.id]=100;}));this.markActive(p);});
    if(this.state.user)logResult({kind:'writing',lesson_id:null,level:null,title:t.name,score,correct:score>=60?1:0,total:1,xp:score>=60?5:1});
    this.setState(s=>({write:{...s.write,res:{score,recall:Math.round(R*100),precision:Math.round(P*100),tip,col,msg},reveal:true}}),()=>this.drawBg());
    if(nb.length)this.flash('Nouveau badge : '+nb.map(x=>x.t).join(', '));}
  setWrite(patch){this.strokes=[];this.setState(s=>({write:{...s.write,...patch,res:null,reveal:false}}),()=>{this.drawBg();this.paint();});}
  // ---------- reader ----------
  readerData(){const r=this.state.reader;if(!r)return null;if(r.kind==='surah'){const S=SURAHS[r.key];return {S,verses:S.v.map((v,i)=>({ar:v[0],ph:v[1],fr:v[2],n:i+1,url:`https://everyayah.com/data/Alafasy_128kbps/${String(S.num).padStart(3,'0')}${String(i+1).padStart(3,'0')}.mp3`}))};}
    return {S:null,verses:DOUAS.map((d,i)=>({ar:d.ar,ph:d.ph,fr:d.fr,n:d.t,tts:!d.ayah,url:d.ayah?`https://everyayah.com/data/Alafasy_128kbps/${String(d.ayah[0]).padStart(3,'0')}${String(d.ayah[1]).padStart(3,'0')}.mp3`:null}))};}
  playVerse(i,all){const d=this.readerData();const v=d.verses[i];if(!v)return;this.setState({playing:i,playAll:!!all});
    if(v.tts||!v.url){this.audio.pause();this.say(v.ar);setTimeout(()=>{if(this.state.playing===i)this.onAudioEnd();},Math.max(2500,v.ar.length*160));return;}
    this.audio.src=v.url;this.audio.playbackRate=this.state.p.settings.speed||1;this.audio.play().catch(()=>{this.flash('Audio indisponible : connexion internet requise.');this.setState({playing:-1,playAll:false});});}
  onAudioEnd(){const {playing,playAll,repeat}=this.state;if(playing<0)return;if(repeat)return this.playVerse(playing,playAll);if(playAll&&playing+1<this.readerData().verses.length)return this.playVerse(playing+1,true);this.setState({playing:-1,playAll:false});}
  seg(opts,cur,fn){return opts.map(([v,label])=>({label,pick:()=>fn(v),bg:v===cur?'var(--em)':'transparent',col:v===cur?'#fff':'var(--ink2)'}));}
  setS(k,v){this.upd(p=>{p.settings[k]=v;},true);}

  // ---------- compte et synchronisation (Supabase) ----------
  async syncFromCloud(user){try{const r=await pullProgress(user.id);const local=this.state.p;
    if(r&&r.data&&(r.data.updatedAt||0)>(local.updatedAt||0)){const f=freshP();const p={...f,...r.data,ws:{...f.ws,...(r.data.ws||{})},settings:{...f.settings,...(r.data.settings||{})}};try{localStorage.setItem(STORE,JSON.stringify(p));}catch(e){}this.setState({p,syncedAt:Date.now()});}
    else{await pushProgress(user.id,local,0);this.setState({syncedAt:Date.now()});}}catch(e){this.flash('Synchronisation impossible : '+authError(e));}}
  setAuth(patch){this.setState(s=>({auth:{...s.auth,...patch}}));}
  async submitAuth(){const a=this.state.auth;if(a.busy)return;this.setAuth({busy:true,err:'',msg:''});
    try{if(a.mode==='login'){await signIn(a.email.trim(),a.password);this.setAuth({busy:false,password:''});this.flash('Connexion réussie.');this.go('profile','profile');}
      else if(a.mode==='signup'){const needConfirm=await signUp(a.email.trim(),a.password);this.setAuth({busy:false,password:'',msg:needConfirm?"Compte créé. Ouvre l'e-mail de confirmation, puis connecte-toi.":''});if(!needConfirm){this.flash('Compte créé.');this.go('profile','profile');}}
      else if(a.mode==='reset'){await resetPassword(a.email.trim());this.setAuth({busy:false,msg:"Si un compte existe pour cet e-mail, un lien de réinitialisation vient d'être envoyé."});}
      else if(a.mode==='newpass'){await updatePassword(a.password);this.setAuth({busy:false,password:'',mode:'login'});this.flash('Mot de passe mis à jour.');this.go('profile','profile');}}
    catch(e){this.setAuth({busy:false,err:authError(e)});}}
  renderVals(){
    const s=this.state,p=s.p,set=p.settings;const scr=s.screen;
    const mastered=this.masteredOf(p);const streak=this.streakOf(p);
    const done=ALL_LESSONS.filter(({ls})=>this.lessonDone(p,ls.id)).length;const gpct=Math.round(100*done/ALL_LESSONS.length);
    const tl=this.todayLesson(p);const curLv=(LEVELS.find(lv=>lv.ls.some(ls=>!this.lessonDone(p,ls.id)))||LEVELS[11]);
    const todaySec=p.days[dkey()]||0;const todayMin=Math.floor(todaySec/60);const goal=set.goal||15;
    const ws=weekStart();const wk=dkey(ws);const weekDays=Object.keys(p.days).filter(k=>new Date(k+'T00:00')>=ws&&p.days[k]>=60).length;
    const wkXp=p.weekXp[wk]||0,wkW=p.weekWrites[wk]||0;
    const weekly=[['Pratiquer 5 jours',weekDays,5],['Gagner 300 XP',wkXp,300],['Réaliser 10 tracés',wkW,10]].map(([t,v,max])=>({t,v:Math.min(v,max),max,w:Math.min(100,100*v/max)+'%'}));
    const due=this.dueKeys(p);const h=new Date().getHours();
    const nav={home:'var(--ink2)',learn:'var(--ink2)',write:'var(--ink2)',review:'var(--ink2)',profile:'var(--ink2)'};nav[s.tab]='var(--em)';
    const tabs={goHome:()=>this.go('home','home'),goLearn:()=>this.go('learn','learn'),goWrite:()=>{this.go('write','write');},goReview:()=>this.go('review','review'),goProfile:()=>this.go('profile','profile')};
    const levels=LEVELS.map(lv=>{const d=lv.ls.filter(ls=>this.lessonDone(p,ls.id)).length;const all=d===lv.ls.length;const cur=lv===curLv;return {n:lv.n,t:lv.t,ar:lv.ar,d:lv.d,w:Math.round(100*d/lv.ls.length)+'%',bd:cur?'var(--em)':'var(--line)',badgeBg:all?'var(--em)':'var(--em-soft)',badgeCol:all?'#fff':'var(--em)',open:()=>{this.setState({levelN:lv.n});this.go('level','learn');}};});
    const lvl=LEVELS[s.levelN-1];
    const lvlLessons=lvl.ls.map((ls,i)=>{const sc=p.lessons[ls.id];const ok=this.lessonDone(p,ls.id);let sub=ls.s;if(ls.need)sub+=` · ${Math.min(p.ws[ls.need[0]]||0,ls.need[1])}/${ls.need[1]}`;else if(sc!=null)sub+=` · meilleur score ${sc} %`;if(ls.test&&p.certs[lvl.n])sub+=' · certifié';return {t:ls.t,s:sub,mark:ok?'✓':String(i+1),dotBg:ok?'var(--em)':'var(--surface2)',dotCol:ok?'#fff':'var(--ink2)',open:()=>this.openLesson(lvl,ls)};});
    const openLetter=i=>{this.setState({letterIdx:i});this.go('letter',s.tab);};
    const letterGrid=LETTERS.map(l=>{const m=mastered.includes(l.c);return {c:l.c,n:l.n,open:()=>openLetter(l.i),bd:m?'2px solid var(--em)':'1px solid var(--line)',bg:m?'var(--em-soft)':'var(--surface)'};});
    const Lr=LETTERS[s.letterIdx];const isM=mastered.includes(Lr.c);
    const L={...Lr,num:Lr.i+1,forms:['iso','ini','med','fin'].map(k=>({g:Lr[k],l:FORMN[k]})),hasSim:groupOf(Lr.c).length>1,sim:groupOf(Lr.c).filter(x=>x!==Lr.c).map(x=>({c:x,n:BYC[x].n,d:BYC[x].d,open:()=>openLetter(BYC[x].i)})),mLabel:isM?'✓ Lettre maîtrisée':'Marquer comme maîtrisée',mBg:isM?'var(--em)':'transparent',mCol:isM?'#fff':'var(--em)'};
    // quiz
    let qz={};const z=s.quiz;
    if(z&&z.qs[z.i]){const q=z.qs[z.i];const arOnly=q.kind==='mcq'&&q.choices.every(c=>c.ar);
      const sub=[q.sub,(set.phon&&q.ph&&z.answered)?q.ph:null].filter(Boolean).join(' · ');
      qz={title:z.title,count:`${z.i+1}/${z.qs.length}`,progW:(100*(z.i+(z.answered?1:0))/z.qs.length)+'%',instr:q.instr,hasAr:!!q.ar,ar:q.ar||'',arFs:q.fs||(q.big?'calc(110px * var(--ar))':'calc(56px * var(--ar))'),hasSub:!!sub,sub,hasAudio:!!q.say,play:()=>this.say(q.say),isMcq:q.kind==='mcq',isOrder:q.kind==='order',cols:arOnly?'repeat(2,minmax(0,1fr))':'minmax(0,1fr)',
        choices:(q.choices||[]).map((c,i)=>{let bg='var(--surface)',bd='var(--line)',op=1;if(z.answered){if(c.ok){bg='var(--ok-soft)';bd='var(--em)';}else if(i===z.sel){bg='var(--bad-soft)';bd='var(--bad)';}else op=.55;}return {ar:c.ar||'',fr:c.fr||'',hasAr:!!c.ar,hasFr:!!c.fr,fs:(c.ar||'').length>3?'calc(28px * var(--ar))':'calc(40px * var(--ar))',bg,bd,op,pick:()=>this.answer(i)};}),
        built:q.kind==='order'?z.built.map(k=>q.tiles[k].ch).join(''):'',tiles:(q.tiles||[]).map((t,k)=>({ch:t.ch,op:z.built.includes(k)?.25:1,pick:()=>{if(z.answered||z.built.includes(k))return;this.setState({quiz:{...z,built:[...z.built,k]}});}})),
        undo:()=>{if(!z.answered)this.setState({quiz:{...z,built:z.built.slice(0,-1)}});},check:()=>this.checkOrder(),checkOp:z.built.length?1:.5,
        answered:z.answered,fbTitle:z.ok?pick(['Bravo !','Excellent !','Correct !','Très bien !']):'Pas tout à fait',fbBg:z.ok?'var(--ok-soft)':'var(--bad-soft)',fbBd:z.ok?'var(--em)':'var(--bad)',fbCol:z.ok?'var(--em)':'var(--bad)',explain:q.explain,next:()=>this.nextQ()};}
    const r=s.res||{};const res={...r,ar:(r.pct||0)>=80?'مُمْتَاز':(r.pct||0)>=50?'أَحْسَنْتَ':'وَاصِلْ',hasCert:!!r.cert,badges:r.badges||[],retry:()=>{const c=s.quiz;this.startQuiz({...c});},done:()=>{const z2=s.quiz;if(z2&&z2.levelN){this.setState({levelN:z2.levelN});this.go('level','learn');}else this.go(s.tab==='review'?'review':'home',s.tab);}};
    // write
    const w=s.write;const tg=this.target();
    const wr={kindSeg:this.seg([['letter','Lettre'],['form','Attachée'],['word','Mot']],w.kind,v=>this.setWrite({kind:v})),isForm:w.kind==='form',formSeg:this.seg([['ini','Début'],['med','Milieu'],['fin','Fin']],w.form,v=>this.setWrite({form:v})),
      strip:w.kind==='word'?WORDS.map((W,i)=>({g:strip(W.ar),pick:()=>this.setWrite({word:i}),bd:i===w.word?'var(--em)':'var(--line)',bg:i===w.word?'var(--em-soft)':'var(--surface)'})):LETTERS.map((l,i)=>({g:w.kind==='form'?l[w.form]:l.c,pick:()=>this.setWrite({idx:i}),bd:i===w.idx?'var(--em)':'var(--line)',bg:i===w.idx?'var(--em-soft)':'var(--surface)'})),
      name:tg.name,desc:tg.desc,modeSeg:this.seg([[true,'Avec modèle'],[false,'Sans modèle']],w.model,v=>this.setWrite({model:v})),
      pen:()=>this.setState({write:{...w,tool:'pen'}}),eraser:()=>this.setState({write:{...w,tool:'eraser'}}),penBg:w.tool==='pen'?'var(--em)':'var(--surface)',penCol:w.tool==='pen'?'#fff':'var(--ink)',erBg:w.tool==='eraser'?'var(--em)':'var(--surface)',erCol:w.tool==='eraser'?'#fff':'var(--ink)',
      undo:()=>{this.strokes.pop();this.paint();},clear:()=>{this.strokes=[];this.paint();this.setState({write:{...w,res:null,reveal:false}},()=>this.drawBg());},animate:()=>{this.animate();this.say(tg.say);},check:()=>this.analyze(),hasRes:!!w.res,res:w.res||{}};
    // review
    const hard=LETTERS.map(l=>({l,e:(p.srs['L:'+l.c]||{}).e||0})).filter(x=>x.e>0).sort((a,b)=>b.e-a.e).slice(0,8);
    const rv={headline:due.length?`${due.length} élément${due.length>1?'s':''} à revoir`:'Tout est à jour',sub:due.length?'Session personnalisée à partir de tes erreurs':'Lance une révision libre des lettres déjà vues',btn:due.length?'Commencer la révision':'Révision libre',start:()=>this.startReview(),
      hasHard:hard.length>0,hard:hard.map(x=>({c:x.l.c,e:x.e,open:()=>openLetter(x.l.i)})),items:due.slice(0,12).map(k=>this.keyLabel(k)),empty:due.length===0};
    // profile
    let ri=0;RANKS.forEach((rk,i)=>{if(p.xp>=rk[2])ri=i;});const nx=RANKS[ri+1];
    const rank={name:RANKS[ri][0],ar:RANKS[ri][1],w:nx?Math.round(100*(p.xp-RANKS[ri][2])/(nx[2]-RANKS[ri][2]))+'%':'100%',next:nx?`${nx[2]-p.xp} XP avant « ${nx[0]} »`:'Rang maximal'};
    const badges=BADGES.map(([id,t,d])=>{const g=!!p.badges[id];return {t,d,op:g?1:.45,bg:g?'rgba(252,195,92,.25)':'var(--line)',col:g?'var(--gold-ink)':'var(--ink2)'};});
    const fmt=k=>new Date(k+'T00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
    const certs=Object.keys(p.certs).map(n=>({n,t:LEVELS[n-1].t,date:fmt(p.certs[n]),open:()=>this.setState({certView:{n,t:LEVELS[n-1].t,date:fmt(p.certs[n])}})}));
    const st={goal:this.seg([[5,'5'],[10,'10'],[15,'15'],[20,'20'],[30,'30 min']],goal,v=>this.setS('goal',v)),reminder:set.reminder,setReminder:e=>this.setS('reminder',e.target.value),
      size:this.seg([['s','Petit'],['m','Normal'],['l','Grand'],['xl','Très grand']],set.size,v=>this.setS('size',v)),togglePh:()=>this.setS('phon',!set.phon),toggleTr:()=>this.setS('trans',!set.trans),
      phBg:set.phon?'var(--em)':'var(--line)',phJ:set.phon?'flex-end':'flex-start',trBg:set.trans?'var(--em)':'var(--line)',trJ:set.trans?'flex-end':'flex-start',
      speed:this.seg([[0.75,'Ralentie'],[1,'Normale']],set.speed,v=>this.setS('speed',v)),theme:this.seg([['light','Clair'],['dark','Sombre']],set.theme,v=>this.setS('theme',v))};
    // reader
    let rd={verses:[]};const rdd=this.readerData();
    if(rdd){const rr=s.reader;const S=rdd.S;const doneR=(p.lessons[rr.id]||0)>=60;const on=(b)=>b?['var(--em)','#fff']:['var(--surface)','var(--ink2)'];
      rd={kicker:S?`Sourate ${S.num}`:'Niveau 11',ar:S?S.ar:'الأَدْعِيَة',title:S?S.t:'Douas du quotidien',sub:S?`${S.fr} · ${S.v.length} versets`:'Texte arabe, audio et traduction',isSurah:!!S,hasBasmala:!!(S&&S.bas),font:S?"'Amiri Quran','Noto Naskh Arabic',serif":"'Noto Naskh Arabic',serif",
        verses:rdd.verses.map((v,i)=>({...v,bd:s.playing===i?'var(--em)':'var(--line)',playLabel:s.playing===i?'En lecture…':(v.tts?'Écouter (synthèse)':'Écouter'),play:()=>this.playVerse(i,false)})),
        phBg:on(set.phon)[0],phCol:on(set.phon)[1],trBg:on(set.trans)[0],trCol:on(set.trans)[1],rpBg:on(s.repeat)[0],rpCol:on(s.repeat)[1],toggleRepeat:()=>this.setState({repeat:!s.repeat}),
        allLabel:s.playAll?'Arrêter':(S?'Écouter la sourate':'Tout écouter'),playAll:()=>{if(s.playAll||s.playing>=0){this.audio.pause();window.speechSynthesis&&speechSynthesis.cancel();this.setState({playing:-1,playAll:false});}else this.playVerse(0,true);},
        mark:()=>{const nb=this.upd(pp=>{pp.lessons[rr.id]=100;pp.xp+=doneR?0:30;this.markActive(pp);});this.flash(nb.length?'Nouveau badge : '+nb.map(x=>x.t).join(', '):(doneR?'Déjà marqué comme lu.':'+30 XP · Lecture enregistrée'));},
        mBg:doneR?'var(--em)':'transparent',mCol:doneR?'#fff':'var(--em)',mLabel:doneR?(S?'✓ Sourate lue':'✓ Douas lues'):(S?'Marquer la sourate comme lue':'Marquer comme lues'),
        source:S?'Texte : lecture Hafs (Tanzil). Traduction : Muhammad Hamidullah. Audio : Mishary Rashid Alafasy, via EveryAyah.com.':"Les douas courtes utilisent la voix de synthèse de l'appareil, à titre d'aide uniquement. L'invocation 2:201 est récitée par Mishary Rashid Alafasy (EveryAyah.com), traduction Hamidullah.",
        back:()=>{this.setState({levelN:rr.kind==='surah'?12:11});this.go('level','learn');}};}
    return {
      theme:set.theme,arSize:set.size,showPh:!!set.phon,showTr:!!set.trans,
      isHome:scr==='home',isLearn:scr==='learn',isLevel:scr==='level',isLetters:scr==='letters',isLetter:scr==='letter',isQuiz:scr==='quiz',isResult:scr==='result',isWrite:scr==='write',isReview:scr==='review',isProfile:scr==='profile',isReader:scr==='reader',
      showNav:scr!=='quiz'&&scr!=='result'&&scr!=='auth',nav,...tabs,
      greetFr:h<18?'Bonjour':'Bonsoir',dateFr:new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}),streak,streakUnit:streak>1?'jours':'jour',
      heroGlyph:LETTERS[Math.min(mastered.length,27)].c,today:{levelN:tl.lv.n,levelTitle:tl.lv.t,title:tl.ls.t,sub:tl.ls.s},continueLesson:()=>this.openLesson(tl.lv,tl.ls),
      globalPct:gpct,globalW:gpct+'%',curLevel:{n:curLv.n,t:curLv.t},masteredCount:mastered.length,todayMin,goalMin:goal,todayW:Math.min(100,100*todayMin/goal)+'%',errorsCount:due.length,weekly,xp:p.xp,
      goLetters:()=>{this.go('letters',s.tab==='home'?'home':'learn');},backFromLetters:()=>{s.tab==='home'?this.go('home','home'):(this.setState({levelN:1}),this.go('level','learn'));},
      levels,lvl,lvlLessons,letterGrid,L,
      playLetter:()=>this.say(Lr.ar),playWord:()=>this.say(Lr.w),prevLetter:()=>openLetter((Lr.i+27)%28),nextLetter:()=>openLetter((Lr.i+1)%28),
      writeLetter:()=>{this.setWrite({kind:'letter',idx:Lr.i});this.go('write','write');},
      practiceLetter:()=>this.startQuiz({title:`Mémoriser ${Lr.n}`,n:6,gen:['l2n','n2l','listen','similar'],letter:Lr}),
      toggleMastered:()=>{const nb=this.upd(pp=>{pp.mastered[Lr.c]=!isM;if(!isM)this.markActive(pp);});if(nb.length)this.flash('Nouveau badge : '+nb.map(x=>x.t).join(', '));},
      qz,quitQuiz:()=>{const z2=s.quiz;if(z2&&z2.levelN){this.setState({levelN:z2.levelN});this.go('level','learn');}else this.go(s.tab==='review'?'review':'home',s.tab);},res,
      bgRef:this.bgRef,drawRef:this.drawRef,wr,rv,rank,badges,certs,noCerts:certs.length===0,st,rd,tajwid:TAJWID,
      isAuth:scr==='auth',
      acct:{off:!cloudEnabled,guest:cloudEnabled&&!s.user,logged:!!s.user,email:s.user?s.user.email:'',sync:s.syncedAt?('Synchronisé à '+new Date(s.syncedAt).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})):'Synchronisation en cours…',
        login:()=>{this.setAuth({mode:'login',err:'',msg:''});this.go('auth','profile');},signup:()=>{this.setAuth({mode:'signup',err:'',msg:''});this.go('auth','profile');},
        logout:async()=>{try{await signOut();}catch(e){}this.setState({user:null,syncedAt:null});this.flash('Déconnexion effectuée. La progression reste sur cet appareil.');}},
      au:(()=>{const a=s.auth;const T={login:['Se connecter','Retrouve ta progression sur tous tes appareils.','Se connecter'],signup:['Créer un compte','Ta progression actuelle sera sauvegardée dans ton compte.','Créer mon compte'],reset:['Mot de passe oublié','Saisis ton e-mail pour recevoir un lien de réinitialisation.','Envoyer le lien'],newpass:['Nouveau mot de passe','Choisis un nouveau mot de passe (6 caractères minimum).','Enregistrer']}[a.mode];
        return {title:T[0],sub:T[1],btn:a.busy?'Patiente…':T[2],busy:a.busy,email:a.email,password:a.password,showEmail:a.mode!=='newpass',showPass:a.mode!=='reset',isLogin:a.mode==='login',isSignup:a.mode==='signup',isReset:a.mode==='reset',err:a.err,msg:a.msg,
          setEmail:e=>this.setAuth({email:e.target.value}),setPassword:e=>this.setAuth({password:e.target.value}),submit:e=>{e.preventDefault();this.submitAuth();},
          toLogin:()=>this.setAuth({mode:'login',err:'',msg:''}),toSignup:()=>this.setAuth({mode:'signup',err:'',msg:''}),toReset:()=>this.setAuth({mode:'reset',err:'',msg:''}),back:()=>this.go('profile','profile')};})(),
      splash:s.splash,hideSplash:()=>this.setState({splash:false}),hasToast:!!s.toast,toast:s.toast,confirmReset:s.confirmReset,askReset:()=>this.setState({confirmReset:true}),cancelReset:()=>this.setState({confirmReset:false}),
      doReset:()=>{const f=freshP(p.settings);try{localStorage.setItem(STORE,JSON.stringify(f));}catch(e){}if(this.state.user)pushProgress(this.state.user.id,f,0);this.setState({p:f,confirmReset:false});this.flash('Progression réinitialisée.');},
      hasCertView:!!s.certView,certView:s.certView||{},closeCert:()=>this.setState({certView:null})
    };
  }
  render(){
    const v: any = this.renderVals();
    return (
      <div data-theme={v.theme} data-size={v.arSize} style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--ink)", fontFamily: "Inter,system-ui,sans-serif", WebkitFontSmoothing: "antialiased" }}>
        <div style={{ maxWidth: "480px", margin: "0 auto", minHeight: "100vh", position: "relative", paddingBottom: "104px" }}>
          {v.isHome ? <Home v={v} /> : null}
          {v.isLearn ? <Learn v={v} /> : null}
          {v.isLevel ? <Level v={v} /> : null}
          {v.isLetters ? <Letters v={v} /> : null}
          {v.isLetter ? <LetterCard v={v} /> : null}
          {v.isQuiz ? <Quiz v={v} /> : null}
          {v.isResult ? <Result v={v} /> : null}
          {v.isWrite ? <Write v={v} /> : null}
          {v.isReview ? <Review v={v} /> : null}
          {v.isProfile ? <Profile v={v} /> : null}
          {v.isReader ? <Reader v={v} /> : null}
          {v.isAuth ? (
            <>
              <Auth v={v} />
            </>
          ) : null}
        </div>
        {v.showNav ? <BottomNav v={v} /> : null}
        {v.splash ? <Splash v={v} /> : null}
        {v.hasToast ? <Toast v={v} /> : null}
        {v.confirmReset ? <ResetDialog v={v} /> : null}
        {v.hasCertView ? <CertificateModal v={v} /> : null}
      </div>
    );
  }
}
