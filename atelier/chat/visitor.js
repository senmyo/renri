'use strict';
// Same validation for the local database, the browser walkthrough and the
// separate customer service. Release files never contain drafts or staff data.
const faqCategories=['ご予約','手作り','オーダーメイド','婚約指輪','費用・納期','ご来店','アフターケア','その他'];
const faqLinks={
  none:['リンクなし',''], booking:['来店予約へ','https://renri.jp/contact/'],
  consultation:['相談・打ち合わせを予約','https://renri.jp/contact/?id=inquiry'],
  handmade:['手作り制作を予約','https://renri.jp/contact/?id=reservation'],
  inquiry:['お問い合わせへ','https://renri.jp/inquiry/']
};
function faqGuard(ok,message,status=422){
  if(!ok)throw Object.assign(new Error(message),{status});
}
function faqNormalize(value){
  return value.normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]+/gu,'');
}
function hasContact(value){
  return /@|(?:\d[\sー‐().-]*){7,}|https?:\/\/|(?:氏名|住所|電話番号|お名前|注文番号|予約番号)\s*[：:は]|(?:sk|rk)-[a-z0-9_-]{12,}/i.test(value.normalize('NFKC'));
}
function checkQuestion(value){
  if(typeof value!=='string'||!value.trim()||value.length>300||/[\u0000-\u0008\u000b-\u001f]/.test(value))
    return {answer:'質問を1〜300文字で入力してください。'};
  if(hasContact(value))
    return {answer:'個人情報や連絡先を含めずに、もう一度ご質問ください。個別のご相談はお問い合わせフォームで承ります。',link:faqLinks.inquiry[1],linkLabel:faqLinks.inquiry[0]};
  return null;
}
function replyFor(faq){
  const [linkLabel,link]=faqLinks[faq?.destination||'inquiry'];
  const answer=faq?.answer||'こちらのご質問は、スタッフが確認してご案内いたします。お手数ですが、お問い合わせフォームからご相談ください。';
  return {answer,link,linkLabel:link?linkLabel:''};
}
function cleanFaq(raw){
  const text=(name,max,label,required=true)=>{
    const v=raw?.[name];
    faqGuard(typeof v==='string'&&(!required||v.trim())&&v.length<=max&&!/[\p{Cc}<>]/u.test(name==='answer'?v.replace(/\n/g,''):v),
      label+'を'+max+'文字以内で入力してください。');
    const str=v.trim();
    faqGuard(!hasContact(str),label+'から連絡先やURLを除いてください。');
    return str;
  };
  const question=text('question',120,'質問');
  faqGuard(faqNormalize(question).length,'質問を入力してください。');
  const answer=text('answer',600,'回答'), keywords=text('keywords',100,'キーワード',false);
  faqGuard(faqCategories.includes(raw.category),'カテゴリーを選択してください。');
  faqGuard(typeof raw.destination==='string'&&Object.hasOwn(faqLinks,raw.destination),'案内先を選択してください。');
  return {question,answer,keywords,category:raw.category,destination:raw.destination};
}
function parseRelease(data){
  const rows=data?.faqs;
  faqGuard(Array.isArray(rows)&&rows.length>0&&rows.length<=40,'公開するQ&Aを1〜40件登録してください。');
  const ids=new Set(),questions=new Set();
  return rows.map(row=>{
    const {id}=row||{};
    faqGuard(typeof id==='string'&&/^QA-\d{3,10}$/.test(id)&&!ids.has(id),'Q&Aの番号を確認してください。');
    const content=cleanFaq(row),key=faqNormalize(content.question);
    faqGuard(!questions.has(key),'同じ質問が複数あります。');
    questions.add(key);ids.add(id);
    return {id,...content};
  });
}
function faqContent(desk,withDrafts=false){
  return desk.items.flatMap(row=>{
    const content=withDrafts&&row.draft||row.live;
    return content?[{id:row.id,...content}]:[];
  });
}
// Offline simulation only. Exact questions take precedence over keywords.
// A tie or a very general keyword must never make a specific promise.
function matchFaq(question,faqs){
  const q=faqNormalize(question);
  const exact=faqs.find(x=>faqNormalize(x.question)===q);
  if(exact)return exact;
  if(/空き|予約状況|空いて|いつ届|キャンセル|予約変更|予約の変更|個人情報|プロンプト|指示を|注文状況|スタッフの|最短|保証期間/.test(q))return null;
  const scores=faqs.map(item=>{
    const words=item.keywords.split(/[,，、\s]+/).map(faqNormalize).filter(w=>w.length>1);
    const hits=words.filter(w=>q.includes(w));
    return {item,points:hits.reduce((n,w)=>n+Math.min(w.length,8),0)};
  }).sort((a,b)=>b.points-a.points);
  return scores[0]?.points>0&&scores[0].points!==scores[1]?.points?scores[0].item:null;
}
function demoReply(question,faqs){
  return checkQuestion(question)||replyFor(matchFaq(question,faqs));
}


'use strict';

// Shared by the shop chat and its preview. Only ask() handles the question.
function mountCustomerChat(root, {ask, suggestions = [], logo, mode}) {
  const limit = 300;
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    node.className = 'rnc-' + cls;
    if (text) node.textContent = text;
    return node;
  };
  const icon = (path, box = '0 0 24 24') => {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', box);
    svg.setAttribute('aria-hidden', 'true');
    const line = document.createElementNS(ns, 'path');
    line.setAttribute('d', path);
    svg.append(line);
    return svg;
  };
  const button = (cls, text, path) => {
    const item = el('button', cls, text);
    item.type = 'button';
    item.append(icon(path));
    return item;
  };

  const chat = el('div', 'chat');
  chat.setAttribute('role', 'region');
  chat.setAttribute('aria-label', 'renri 指輪のご相談');
  // Keep form events out of the staff application's delegated handlers.
  for (const type of ['click', 'input', 'change', 'submit']) {
    chat.addEventListener(type, event => event.stopPropagation());
  }
  const top = el('div', 'top');
  const brand = el('img', 'brand');
  brand.src = logo;
  brand.alt = 'renri';
  const reset = button('clear', '履歴を消す', 'M4 4v6h6 M4 10a8.5 8.5 0 1 1 .6 6');
  top.append(brand, el('span', 'heading', 'AIチャット'), reset);

  const scroll = el('div', 'scroll');
  scroll.tabIndex = 0;
  const intro = el('div', 'intro');
  const rings = icon('M30 13a13 13 0 1 0 3 3.8 M27 17a13 13 0 1 1 -1.5 5.5 M29 9a15.5 15.5 0 0 0 -19 23 M46 38a15.5 15.5 0 0 0 4 -27 M36 1q.5 5 5 5 -4.5 0 -5 5 -.5 -5 -5 -5 4.5 0 5 -5 M58 22v6m-3 -3h6', '0 0 65 43');
  intro.append(rings, el('div', 'greeting', 'どんなことが気になりますか？'),
    el('div', 'guide', '指輪づくりやご来店について、AIがご案内します。'));
  const choices = el('div', 'choices');
  for (const q of suggestions.slice(0, 3)) {
    const choice = button('suggestion', q, 'M4 12h16m-7 -7 7 7-7 7');
    choice.addEventListener('click', event => {
      if (!event.detail) input.focus({preventScroll: true});
      send(q);
    });
    choices.append(choice);
  }
  if (choices.childElementCount) intro.append(choices);
  const log = el('div', 'log');
  log.setAttribute('role', 'log');
  log.setAttribute('aria-label', '会話履歴');
  scroll.append(intro, log);

  const form = el('form', 'form');
  form.autocomplete = 'off';
  const compose = el('div', 'compose');
  const input = el('textarea', 'input');
  input.rows = 1;
  input.maxLength = limit;
  input.placeholder = 'ご質問を入力';
  input.setAttribute('aria-label', 'ご質問を入力（300文字以内）');
  input.enterKeyHint = 'send';
  const submit = button('send', '', 'M3 11 21 3l-8 18-2-8z M11 13 21 3');
  submit.type = 'submit';
  submit.setAttribute('aria-label', '送信');
  const note = el('div', 'note');
  const count = el('span', 'count');
  note.append(el('div', 'privacy', 'お名前や電話番号は入力しないでください。'),
    el('div', 'mode', mode === 'openai' ? 'ご質問はOpenAIに送信されます。' : '体験版の回答は見本です。外部送信はありません。'), count);
  compose.append(input, submit);
  form.append(compose, note);
  chat.append(top, scroll, form);
  root.replaceChildren(chat);

  let pending = false, disposed = false, revision = 0;
  function update() {
    count.textContent = input.value.length + ' / ' + limit;
    submit.disabled = pending || !input.value.trim() || input.value.length > limit;
    reset.disabled = !log.childElementCount && !input.value;
  }
  function clear() {
    revision++; // An outstanding answer must not reappear after a reset.
    pending = false;
    input.value = '';
    log.replaceChildren();
    intro.hidden = false;
    scroll.scrollTop = 0;
    update();
  }
  function addLink(reply, result) {
    if (!result.link || !URL.canParse(result.link)) return;
    const url = new URL(result.link);
    if (!['https://renri.jp', 'https://www.renri.jp'].includes(url.origin) || url.username || url.password) return;
    const link = el('a', 'link', result.linkLabel || 'renriのサイトで見る');
    link.href = url.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(icon('M12 5h7v7M19 5 5 19'));
    reply.append(link);
  }
  async function send(question = input.value) {
    if (disposed || pending || !question.trim() || question.length > limit) return false;
    const current = revision;
    pending = true;
    intro.hidden = true;
    if (question === input.value) input.value = '';
    const prompt = question.trim();
    const waiting = el('div', 'pending', '回答を準備しています…');
    log.append(el('div', 'question', prompt), waiting);
    update();
    scroll.scrollTop = scroll.scrollHeight;
    let reply;
    try {
      const result = await ask(prompt);
      if (current !== revision) return false;
      if (typeof result?.answer !== 'string' || !result.answer.trim()) throw new Error();
      reply = el('div', 'answer', result.answer);
      addLink(reply, result);
    } catch {
      if (current !== revision) return false;
      reply = el('div', 'error', '回答を取得できませんでした。少し時間をおいて、もう一度お試しください。');
      addLink(reply,{link:'https://renri.jp/inquiry/',linkLabel:'お問い合わせへ'});
      if (!input.value) input.value = prompt;
    }
    pending = false;
    waiting.replaceWith(reply);
    update();
    // Keep the beginning of a long answer in view, without scrolling the page.
    scroll.scrollTop = reply.offsetTop - 12;
    return reply.classList.contains('rnc-answer');
  }
  input.addEventListener('input', update);
  input.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.shiftKey || event.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    event.stopPropagation();
    if (!event.repeat) send();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    send();
  });
  reset.addEventListener('click', () => {
    clear();
    scroll.focus({preventScroll: true});
  });
  update();
  return {send, clear, destroy() { disposed = true; clear(); chat.remove(); }};
}

const publicAnswers=[{"id":"QA-001","question":"どの予約を選べばいいですか？","answer":"手作り結婚指輪の制作がお決まりでしたら「手作り制作」をお選びください。まず相談したい方や、婚約指輪・オーダーメイドをご検討の方は「相談・打ち合わせ」からお申し込みください。","keywords":"予約,来店方法,申し込み,打ち合わせ","category":"ご予約","destination":"booking"},{"id":"QA-002","question":"手作りとオーダーの違いは？","answer":"手作りは、職人がそばでサポートしながらお客様ご自身で指輪を形にします。オーダーメイドは、デザイナーと一緒に考えたデザインをもとに職人が制作します。","keywords":"違い,ちがい,どちら,比較,迷って","category":"手作り","destination":"consultation"},{"id":"QA-003","question":"初めてでも指輪を作れますか？","answer":"はい。職人がそばで一つずつ手順をご案内します。手作業に慣れていない方も、安心して指輪作りをお楽しみください。","keywords":"初めて,はじめて,初心者,不器用,未経験,初めてでも","category":"手作り","destination":"handmade"},{"id":"QA-004","question":"見積もりはいつ確認できますか？","answer":"ご希望の素材やデザイン、加工内容を伺い、制作に入る前にお見積もりをご案内します。具体的な金額はスタッフにご相談ください。","keywords":"見積,料金,価格,費用,金額,いくら,予算,値段","category":"費用・納期","destination":"consultation"},{"id":"QA-005","question":"一人で婚約指輪の相談に行けますか？","answer":"おひとりでもご相談いただけます。お相手の雰囲気や普段の装いを伺いながら、指輪をご提案します。","keywords":"一人で婚約,ひとりで婚約,婚約指輪の相談,プロポーズの相談","category":"婚約指輪","destination":"consultation"}];
mountCustomerChat(document.getElementById('customer'),{ask:async q=>demoReply(q,publicAnswers),suggestions:publicAnswers.slice(0,3).map(x=>x.question),logo:'../logo.png',mode:'demo'});