/* ===== 爆音キャラルーレット:ソ連風アップグレード =====
   index.html の </body> の直前に次の1行を足すだけで動きます。
   <script src="upgrade.js"></script>
   既存の文言・画像・動画・流れる文字・起動時の名言はそのまま使います。 */
(() => {
/* ---------- スタイル ---------- */
const css = `
/* 名言・解説は左側の1枚のパネルにまとめる(中央のルーレットと右のポインターには重ならない) */
#quote-panel{position:fixed;left:24px;top:130px;width:clamp(270px,calc(50vw - 285px),410px);
  max-height:calc(100vh - 230px);overflow-y:auto;z-index:60;display:flex;flex-direction:column;gap:14px;
  pointer-events:none;scrollbar-width:thin;scrollbar-color:#ffcc00 transparent}
#quote-panel .result-display,#quote-panel .explanation-display{
  position:static;transform:none;width:auto;max-width:none;max-height:none;overflow:visible;
  background:linear-gradient(160deg,rgba(125,0,0,.94),rgba(35,0,0,.94));
  border:2px solid #ffcc00;border-radius:14px;padding:18px 20px;
  box-shadow:0 10px 32px rgba(0,0,0,.65),inset 0 0 0 4px rgba(255,204,0,.14);backdrop-filter:blur(4px);
  display:block;pointer-events:none}
#quote-panel .result-display.show,#quote-panel .explanation-display.show{pointer-events:auto}
#quote-panel .result-display:not(.show),#quote-panel .explanation-display:not(.show){height:0;padding-top:0;padding-bottom:0;border-width:0;overflow:hidden;margin-bottom:-14px}
#quote-panel .result-quote{font-family:"Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif;
  line-height:1.65;text-align:left;text-shadow:0 0 14px rgba(255,204,0,.35),2px 2px 4px rgba(0,0,0,.7)}
#quote-panel .result-author{text-align:right;margin-top:6px;color:#fff3c4}
#quote-panel .explanation-title{background:linear-gradient(90deg,#b8860b,#fff3b0,#ffcc00,#b8860b);
  background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;
  animation:gold-text 4s linear infinite;font-size:1.15rem;letter-spacing:.2em}
#quote-panel .explanation-content{text-align:left;line-height:1.9;font-size:1.05rem;
  border-left:4px solid #ffcc00;padding-left:14px}
.src-links{margin-top:16px;padding-top:12px;border-top:1px dashed rgba(255,204,0,.55);
  display:flex;flex-direction:column;gap:8px;font-size:.92rem;line-height:1.6;color:#fff}
.src-links .badge{display:inline-block;background:#ffcc00;color:#6b0000;font-weight:bold;
  border-radius:4px;padding:1px 8px;margin-right:8px;font-size:.8rem}
.src-links .badge.unv{background:#777;color:#fff}
.src-links a{color:#ffe27a;text-decoration:underline;text-underline-offset:3px;font-weight:bold}
.src-links a:hover{color:#fff;text-shadow:0 0 8px #ffcc00}
@keyframes gold-text{to{background-position:-200% 0}}
@media (max-width:1100px){
  #quote-panel{left:8px;right:8px;top:auto;bottom:84px;width:auto;max-height:42vh}
}

/* 金色のきらめきと脈動(既存の動きは変えず、上に重ねるだけ) */
.soviet-header::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(100deg,transparent 40%,rgba(255,240,170,.5) 50%,transparent 60%);
  transform:translateX(-100%);animation:gold-sweep 5s ease-in-out infinite}
@keyframes gold-sweep{0%,55%{transform:translateX(-100%)}100%{transform:translateX(100%)}}
#spin-btn:not(:disabled):not(:hover){animation:spin-pulse 2.4s ease-in-out infinite}
@keyframes spin-pulse{0%,100%{box-shadow:0 4px 15px rgba(255,71,87,.4)}50%{box-shadow:0 0 30px rgba(255,204,0,.8)}}
#fx-canvas{position:fixed;inset:0;width:100%!important;height:100%!important;pointer-events:none;z-index:2;border:0!important;border-radius:0!important;background:transparent!important;transition:none!important}
/* 起動時の演出:赤い幕が開き、放射状の光と星の上に名言が打ち出される */
.startup-quote{overflow:hidden;animation:fadeOut 5.5s forwards}
.startup-quote-text,.startup-quote-author{position:relative;z-index:1}
.startup-quote-text{text-shadow:0 0 20px rgba(255,204,0,.55),3px 3px 10px rgba(0,0,0,.8);
  animation:su-slam .9s cubic-bezier(.2,1.4,.4,1) .75s both}
.startup-quote-author{animation:su-fade 1s ease-out 1.5s both}
.su-rays{position:absolute;left:50%;top:50%;width:220vmax;height:220vmax;margin:-110vmax 0 0 -110vmax;
  background:repeating-conic-gradient(rgba(190,0,0,.6) 0 6deg,rgba(0,0,0,0) 6deg 12deg);
  -webkit-mask-image:radial-gradient(circle,#000 0,transparent 30%);mask-image:radial-gradient(circle,#000 0,transparent 30%);
  animation:su-spin 60s linear infinite}
.su-star{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:min(62vmin,440px);line-height:1;
  color:rgba(255,204,0,.16);animation:su-pop 1.3s ease-out .5s both}
.curtain{position:fixed;top:0;bottom:0;width:50.5%;z-index:1001;pointer-events:none;
  background:repeating-linear-gradient(90deg,rgba(0,0,0,.16) 0 4px,rgba(0,0,0,0) 4px 22px),linear-gradient(180deg,#b00000,#6e0000)}
.curtain.l{left:0;border-right:6px solid #ffcc00;animation:cur-l 1.4s cubic-bezier(.7,0,.2,1) .35s forwards}
.curtain.r{right:0;border-left:6px solid #ffcc00;animation:cur-r 1.4s cubic-bezier(.7,0,.2,1) .35s forwards}
.curtain-star{position:fixed;left:50%;top:50%;z-index:1002;pointer-events:none;font-size:min(30vmin,220px);
  color:#ffcc00;text-shadow:0 0 30px rgba(255,204,0,.8);transform:translate(-50%,-50%);
  animation:cur-star 1.4s ease-in .35s forwards}
@keyframes cur-l{to{transform:translateX(-101%)}}
@keyframes cur-r{to{transform:translateX(101%)}}
@keyframes cur-star{to{transform:translate(-50%,-50%) scale(3);opacity:0}}
@keyframes su-spin{to{transform:rotate(360deg)}}
@keyframes su-pop{from{transform:translate(-50%,-50%) scale(.3) rotate(-25deg);opacity:0}to{transform:translate(-50%,-50%) scale(1) rotate(0);opacity:1}}
@keyframes su-slam{from{transform:scale(1.7);opacity:0;letter-spacing:.25em}to{transform:scale(1);opacity:1;letter-spacing:normal}}
@keyframes su-fade{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){
  .curtain,.curtain-star{display:none}
  .su-rays,.su-star,.soviet-header::after,#spin-btn,.explanation-title{animation:none!important}
}`;
const st = document.createElement('style');
st.textContent = css;
document.head.appendChild(st);

/* ---------- 名言データ(追加分) ---------- */
const L='ウラジーミル・レーニン / Владимир Ленин', S='ヨシフ・スターリン / Иосиф Сталин',
      K='ニキータ・フルシチョフ / Никита Хрущёв', B='レオニード・ブレジネフ / Леонид Брежнев',
      G='ミハイル・ゴルバチョフ / Михаил Горбачёв', GA='ユーリイ・ガガーリン / Юрий Гагарин',
      MX='カール・マルクス / Карл Маркс', TR='レフ・トロツキー / Лев Троцкий',
      TE='ワレンチナ・テレシコワ / Валентина Терешкова';
const add = (k, list) => {
  quotes[k] = quotes[k] || [];
  list.forEach(([text, author, src, explanation]) => quotes[k].push({text, author, src, explanation}));
};

add('レーニン', [
 ['共産主義とは、ソビエト権力プラス全国の電化である', L, '第8回全ロシア・ソビエト大会での演説(1920年12月)',
  '内戦で国中が荒れた時期に、これからの国づくりの目標を示した言葉です。政治の仕組み(ソビエト)だけでなく、発電所と送電線で工場や農村を近代化することが社会主義には必要だ、という意味。この考えが国家電化計画(ゴエルロ計画)につながりました。'],
 ['平和、パン、土地', L, '1917年のボリシェヴィキのスローガン(四月テーゼ)',
  '戦争に疲れた兵士と、貧しい労働者・農民に向けた3語の訴えです。「戦争をやめる・食べ物を行き渡らせる・土地を農民に渡す」という約束で、十月革命への支持を一気に広げました。'],
 ['すべての権力をソビエトへ', L, '四月テーゼ(1917年4月)',
  '「ソビエト」は労働者や兵士が選んだ代表の評議会のこと。臨時政府ではなく、こちらに政治の権力を渡せという主張で、十月革命の合言葉になりました。'],
 ['革命的理論がなければ、革命的運動もありえない', L, '『何をなすべきか』(1902年)',
  '行き当たりばったりの行動では社会は変えられない、まず筋の通った理論と計画が必要だ、という主張。少数精鋭の職業革命家による党という、レーニン流の党づくりの土台になった考えです。'],
 ['帝国主義は、資本主義の最高の段階である(要旨)', L, '『資本主義の最高の段階としての帝国主義』(1916年)',
  '大企業と銀行が巨大になり、市場と植民地を奪い合うところまで進んだ資本主義が「帝国主義」であり、それが第一次世界大戦の原因だ、とレーニンは分析しました。本のタイトルそのものでもある有名なフレーズです。']
]);
add('スターリン', [
 ['幹部がすべてを決定する', S, '赤軍大学卒業生を前にした演説(1935年5月4日)',
  '機械や工場がそろっても、それを動かす人材がいなければ意味がない、という意味で語られました。共産党の幹部を育て、適所に置くことを重視するスターリン時代の人事観を示すスローガンになりました。'],
 ['我々は先進国から50年から100年遅れている。この距離を10年で走り抜かねばならない(要旨)', S, '工業経営者の会議での演説(1931年2月4日)',
  '第一次五カ年計画の最中、急速な工業化を急ぐ理由を説明した演説です。約10年後の1941年にドイツが侵攻してきたため、後から「予言だった」と語られることも多い言葉です。'],
 ['兄弟姉妹諸君、私は諸君に呼びかける', S, '独ソ戦開始後のラジオ演説(1941年7月3日)',
  'ドイツの奇襲から10日余り、沈黙していたスターリンが初めて国民に語りかけた放送の一節。いつもの「同志諸君」ではなく「兄弟姉妹」と呼びかけ、祖国を守る戦いへの団結を求めました。'],
 ['ヒトラーたちは現れては消えるが、ドイツ国民とドイツ国家は残る(要旨)', S, '赤軍への命令第55号(1942年2月23日)',
  '戦争の相手はナチス政権であって、ドイツ国民そのものを滅ぼすことが目的ではない、という立場を示した言葉。戦後の対ドイツ政策を考える際にも引用されます。']
]);
add('フルシチョフ', [
 ['平和共存か、史上最も破壊的な戦争か。第三の道はない(要旨)', K, 'ソ連共産党第20回大会での報告(1956年2月)',
  '核兵器の時代に、資本主義国とも戦争をせずに共存するしかない、という「平和共存」路線を示した言葉です。同じ大会でスターリン批判(秘密報告)も行われ、ソ連の方針が大きく変わった転機でした。'],
 ['現在の世代のソビエト人民は、共産主義のもとで暮らすことになる(要旨)', K, 'ソ連共産党綱領(第22回党大会、1961年)',
  '1961年の新しい党綱領に盛り込まれた目標で、約20年で共産主義社会の土台を築くとされました。結果的に実現せず、のちに「幻の約束」として語られることになります。']
]);
add('ブレジネフ', [
 ['社会主義の一国の問題は、その国だけの問題ではなく、社会主義諸国全体の共通の問題である(要旨)', B, 'ポーランド統一労働者党大会での演説(1968年11月12日)',
  'チェコスロバキアへの軍事介入(プラハの春の鎮圧)を正当化するために語られた考え方で、のちに「ブレジネフ・ドクトリン」と呼ばれました。東側陣営の国には、ソ連が内政に口を出す権利がある、という論理です。']
]);
add('ゴルバチョフ', [
 ['自由な選択の原則は普遍的なものであり、例外があってはならない(要旨)', G, '国連総会での演説(1988年12月7日)',
  '「どんな国も自分の進む道を自由に選ぶ権利がある」という宣言です。東欧諸国にソ連が力で指図しない姿勢を示したことで、翌年の東欧革命への道が開かれたと言われます。'],
 ['核戦争に勝者はありえず、決して戦われてはならない', G, '米ソ首脳(ゴルバチョフとレーガン)の共同声明(1985年11月、ジュネーヴ)',
  '冷戦の最中、両国の首脳が初めて連名で出した、核戦争を避けるという約束の言葉です。のちの中距離核戦力(INF)全廃条約など、軍縮の流れにつながりました。'],
 ['ヨーロッパ共通の家', G, '1980年代後半の演説で繰り返し使用',
  '東西に分かれたヨーロッパを、ひとつの家に住む家族のように協力し合う場にしよう、という呼びかけです。冷戦を終わらせるための外交の合言葉になりました。']
]);

/* 出典を確認できたもとからの名言に、出典を後付け */
[['政治は経済の集中した表現', '『再び労働組合について』(1921年1月)'],
 ['我々はお前たちを葬ってやる', 'ポーランド大使館のレセプションでの発言(1956年11月)'],
 ['ロバの尻尾', 'モスクワでの現代美術展での発言(1962年12月)'],
 ['この壁を壊しなさい', 'ブランデンブルク門での演説(1987年6月12日)'],
 ['さあ行こう', 'ボストーク1号の打ち上げ時の発言(1961年4月12日)'],
 ['万国の労働者よ、団結せよ', '『共産党宣言』(1848年)']
].forEach(([key, src]) => {
  Object.values(quotes).flat().forEach(q => { if (q.text.includes(key) && !q.src) q.src = src; });
});

/* ルーレットに項目を足したときに使える人物と、起動時の名言を追加 */
add('ガガーリン', [
 ['地球は青かった', GA, '宇宙飛行後に広まった表現(ロシア語の発言そのままではありません)',
  '1961年、人類で初めて宇宙から地球を見たガガーリンが、その美しさを語った言葉として日本で広く知られています。実際の発言は「地球は青みがかっていた」に近い内容とされ、日本語では要約された形で定着しました。']
]);
add('マルクス', [
 ['哲学者たちは世界をさまざまに解釈してきただけだ。重要なのは、それを変えることだ', MX, '『フォイエルバッハに関するテーゼ』第11テーゼ(1845年)',
  '考えるだけで終わらず、現実の社会を変える行動こそ大切だ、という宣言です。マルクスの墓石にも刻まれており、マルクス主義の「理論と実践」という姿勢を最も端的に表した一文です。']
]);
add('トロツキー', [
 ['あなた方の役目は終わった。行くべき場所は歴史のごみ箱だ(要旨)', TR, '第2回全ロシア・ソビエト大会での演説(1917年10月)',
  '十月革命の直後、会議から退席しようとした穏健派の社会主義者たちに向けて放った言葉。「歴史のごみ箱」という表現は、のちに世界中で使われる決まり文句になりました。']
]);
add('テレシコワ', [
 ['私はチャイカ(カモメ)', TE, 'ボストーク6号の交信時の呼び出し符号(1963年6月)',
  '世界初の女性宇宙飛行士テレシコワが、地上との交信で名乗ったコールサインです。ロシア語で「チャイカ」はカモメのこと。彼女は約3日間、地球を48周しました。']
]);
['ガガーリン', 'マルクス', 'トロツキー', 'テレシコワ'].forEach(k => quotes['起動時'].push(quotes[k][0]));
quotes['起動時'].push(quotes['レーニン'][0], quotes['ゴルバチョフ'][quotes['ゴルバチョフ'].length - 3]);
showStartupQuote(); /* 追加分も含めてランダムに選び直す */

/* ---------- 解説パネル(名言・解説を左側にまとめる) ---------- */
const panel = document.createElement('div');
panel.id = 'quote-panel';
panel.append(document.getElementById('result-display'), document.getElementById('explanation-display'));
document.body.appendChild(panel);

/* ---------- 出典・Wikipediaリンク ---------- */
const PERSON = [['レーニン','ウラジーミル・レーニン'],['スターリン','ヨシフ・スターリン'],['フルシチョフ','ニキータ・フルシチョフ'],
  ['ブレジネフ','レオニード・ブレジネフ'],['アンドロポフ','ユーリ・アンドロポフ'],['ゴルバチョフ','ミハイル・ゴルバチョフ'],
  ['ガガーリン','ユーリ・ガガーリン'],['マルクス','カール・マルクス'],['トロツキー','レフ・トロツキー'],
  ['テレシコワ','ワレンチナ・テレシコワ'],['レーガン','ロナルド・レーガン'],['共産主義のスローガン','共産党宣言']];
const wiki = t => 'https://ja.wikipedia.org/w/index.php?search=' + encodeURIComponent(t) + '&go=Go';
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const link = (href, text) => { const a = el('a', '', text); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; };

function decorate() {
  const q = currentQuote;
  if (!q) return;
  const box = el('div', 'src-links');
  const r1 = el('div');
  if (q.src) {
    r1.append(el('span', 'badge', '出典'), document.createTextNode(q.src + ' '));
    const term = q.src.split('(')[0].replace(/[『』]/g, '').trim();
    r1.append(link(wiki(term), '▶ Wikipediaで調べる'));
  } else {
    r1.append(el('span', 'badge unv', '出典'), document.createTextNode('未確認(出典が記録されていません)'));
  }
  box.append(r1);
  const hit = PERSON.find(([k]) => (q.author || '').includes(k));
  if (hit) {
    const r2 = el('div');
    r2.append(el('span', 'badge', '人物'), link(wiki(hit[1]), hit[1] + ' - Wikipedia'));
    box.append(r2);
  }
  document.getElementById('explanation-content').appendChild(box);
  const r = panel.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + Math.min(r.height, 320) / 2);
}
const expC = document.getElementById('explanation-content');
new MutationObserver(() => { if (!expC.querySelector('.src-links')) decorate(); }).observe(expC, {childList: true});

/* ---------- きらめきパーティクル(星) ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pc = el('canvas'); pc.id = 'fx-canvas'; document.body.appendChild(pc);
const px = pc.getContext('2d');
let W, H;
const fit = () => { W = pc.width = innerWidth; H = pc.height = innerHeight; };
fit(); addEventListener('resize', fit);
const parts = [];
function star(x, y, r, rot) {
  px.beginPath();
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * .45 : r, a = rot + i * Math.PI / 5 - Math.PI / 2;
    px.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  px.closePath(); px.fill();
}
function burst(x, y) {
  if (reduce) return;
  const cols = ['#ffcc00', '#ffe27a', '#ff2d2d', '#fff3b0'];
  for (let i = 0; i < 70; i++) {
    const a = Math.random() * Math.PI * 2, s = 2 + Math.random() * 5;
    parts.push({x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, g: .12, r: 3 + Math.random() * 5,
      rot: Math.random() * 6, vr: (Math.random() - .5) * .3, c: cols[i % 4], life: 1, amb: false});
  }
}
function loop() {
  px.clearRect(0, 0, W, H);
  if (!reduce && Math.random() < .1 && parts.length < 110) {
    parts.push({x: Math.random() * W, y: H + 10, vx: (Math.random() - .5) * .3, vy: -(.3 + Math.random() * .6), g: 0,
      r: 2 + Math.random() * 3, rot: Math.random() * 6, vr: (Math.random() - .5) * .03,
      c: Math.random() < .7 ? '#ffcc00' : '#ff3b30', life: 1, amb: true});
  }
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.x += p.vx; p.y += p.vy; p.vy += p.g; p.rot += p.vr; p.life -= p.amb ? .0015 : .012;
    if (p.life <= 0 || p.y < -20) { parts.splice(i, 1); continue; }
    px.globalAlpha = Math.min(p.life, 1) * (p.amb ? .5 : .95);
    px.fillStyle = p.c;
    star(p.x, p.y, p.r, p.rot);
  }
  px.globalAlpha = 1;
  requestAnimationFrame(loop);
}
loop();

/* ---------- 起動時の演出(既存の名言表示の上に重ねる) ---------- */
const su = document.getElementById('startup-quote');
if (su) {
  su.prepend(el('div', 'su-star', '☭'));
  su.prepend(el('div', 'su-rays'));
  const cl = el('div', 'curtain l'), cr = el('div', 'curtain r'), cs = el('div', 'curtain-star', '★');
  document.body.append(cl, cr, cs);
  setTimeout(() => { cl.remove(); cr.remove(); cs.remove(); }, 2300);
}
})();
