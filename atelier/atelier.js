'use strict';
const previewSeed = {"today":"2026-12-17","users":[{"id":"d1","name":"春野 美月","role":"デザイナー","demo":true,"status":"利用中"},{"id":"d2","name":"木原","role":"デザイナー","demo":true,"status":"利用中"},{"id":"d3","name":"夏目","role":"デザイナー","demo":true,"status":"利用中"},{"id":"d4","name":"橘","role":"デザイナー","demo":true,"status":"利用中"},{"id":"d5","name":"北原","role":"デザイナー","demo":true,"status":"利用中"},{"id":"w1","name":"若葉 岳","role":"職人","demo":true,"status":"利用中"},{"id":"w2","name":"河合","role":"職人","demo":true,"status":"利用中"},{"id":"w3","name":"新堂","role":"職人","demo":true,"status":"利用中"},{"id":"w4","name":"西野","role":"職人","demo":true,"status":"利用中"},{"id":"wd1","name":"三好","role":"職人兼デザイナー","demo":true,"status":"利用中"},{"id":"a1","name":"デモ管理者","role":"管理者","demo":true,"status":"利用中"}],"bookings":[{"id":"R-1010","contactId":"P-0009","service":"手作り制作","item":"結婚指輪","date":"2026-12-20","time":"10:00","received":"2026-12-16 21:16","status":"未確定","by":"","version":1,"customerId":null,"name":"青木 美咲","email":"p-0009@example.invalid","route":"手作り制作","memo":null,"survey":null,"production":null},{"id":"R-1009","contactId":"P-0008","service":"オーダー相談","item":"婚約指輪","date":"2026-12-22","time":"11:00","received":"2026-12-16 18:40","status":"未確定","by":"","version":1,"customerId":null,"name":"松本 健太","email":"p-0008@example.invalid","route":"相談","memo":null,"survey":null,"production":null},{"id":"R-1008","contactId":"P-0007","service":"手作り相談","item":"結婚指輪","date":"2026-12-19","time":"14:00","received":"2026-12-16 14:15","status":"未確定","by":"","version":1,"customerId":null,"name":"石川 結衣","email":"p-0007@example.invalid","route":"相談","memo":null,"survey":null,"production":null},{"id":"R-1007","contactId":"P-0001","service":"オーダー相談","item":"結婚指輪","date":"2026-12-21","time":"10:00","received":"2026-12-14 17:36","status":"日程調整中","by":"春野 美月","version":1,"customerId":"C-0001","name":"山口 千尋","email":"p-0001@example.invalid","route":"相談","memo":null,"survey":null,"production":null},{"id":"R-1006","contactId":"P-0006","service":"手作り相談","item":"結婚指輪","date":"2026-12-18","time":"11:00","received":"2026-12-12 14:22","status":"確定","by":"橘","version":1,"customerId":"C-0006","name":"吉田 渚","email":"p-0006@example.invalid","route":"相談","memo":{"note":""},"survey":null,"production":null},{"id":"R-1005","contactId":"P-0005","service":"手作り制作","item":"婚約指輪","date":"2026-12-17","time":"14:00","received":"2026-12-09 17:00","status":"確定","by":"木原","version":1,"customerId":"C-0005","name":"佐藤 悠","email":"p-0005@example.invalid","route":"手作り制作","memo":null,"survey":null,"production":null},{"id":"R-1004","contactId":"P-0004","service":"オーダー相談","item":"結婚指輪","date":"2026-12-17","time":"10:00","received":"2026-12-07 18:00","status":"確定","by":"春野 美月","version":1,"customerId":"C-0004","name":"伊藤 遥","email":"p-0004@example.invalid","route":"相談","memo":{"note":"おふたりでご来店予定。細身のデザインと、つや消しのサンプルをご用意。"},"survey":{"name":"伊藤 遥","email":"p-0004@example.invalid","partner":"伊藤 翔","phone":"000-0000-0000","request":"結婚指輪を2本。プラチナで、幅の違いを試着して決めたいです。"},"production":null},{"id":"R-1003","contactId":"P-0003","service":"オーダー相談","item":"結婚指輪","date":"2026-12-09","time":"15:00","received":"2026-11-29 18:20","status":"成約","by":"春野 美月","version":1,"customerId":"C-0003","name":"安藤 彩","email":"p-0003@example.invalid","route":"相談","memo":{"note":""},"survey":{"name":"安藤 彩","email":"p-0003@example.invalid","partner":"","phone":"","request":""},"production":{"material":"Pt950","size":"8号・16号","quantity":2,"spec":"甲丸、幅2.5mm。表面はつや消し。","orderedAt":"2026-12-09","orderedBy":"春野 美月","estimate":"12月21日ごろ"}},{"id":"R-1002","contactId":"P-0002","service":"手作り制作","item":"結婚指輪","date":"2026-12-05","time":"10:00","received":"2026-11-27 09:15","status":"成約","by":"夏目","version":1,"customerId":"C-0002","name":"林 直樹","email":"p-0002@example.invalid","route":"手作り制作","memo":null,"survey":{"name":"林 直樹","email":"p-0002@example.invalid","partner":"","phone":"","request":""},"production":{"material":"K18YG","size":"10号・15号","quantity":2,"spec":"内側に刻印。鎚目を残して仕上げ。","orderedAt":"2026-12-05","orderedBy":"夏目","estimate":"12月19日ごろ"}},{"id":"R-1001","contactId":"P-0001","service":"オーダー相談","item":"婚約指輪","date":"2026-11-27","time":"13:00","received":"2026-11-21 15:20","status":"成約","by":"木原","version":1,"customerId":"C-0001","name":"山口 千尋","email":"p-0001@example.invalid","route":"相談","memo":{"note":""},"survey":{"name":"山口 千尋","email":"p-0001@example.invalid","partner":"","phone":"","request":""},"production":{"material":"Pt950","size":"9号","quantity":1,"spec":"中央にダイヤモンドを1石。鏡面仕上げ。","orderedAt":"2026-11-27","orderedBy":"木原","estimate":"12月20日ごろ"}},{"id":"R-1000","contactId":"P-0010","service":"オーダー相談","item":"婚約指輪","date":"2026-12-16","time":"13:00","received":"2026-11-19 18:15","status":"成約","by":"北原","version":1,"customerId":"C-0007","name":"小川 葵","email":"p-0010@example.invalid","route":"相談","memo":{"note":""},"survey":{"name":"小川 葵","email":"p-0010@example.invalid","partner":"","phone":"","request":""},"production":{"material":"Pt950","size":"10号","quantity":1,"spec":"中央のダイヤモンドを6本爪で石留め。腕は細身の甲丸、鏡面仕上げ。","orderedAt":"2026-12-16","orderedBy":"北原","estimate":"1月7日ごろ"}}],"sharedEvents":[{"date":"2026-12-17","start":"11:00","end":"12:00","title":"打合せ","memo":"担当：北原"},{"date":"2026-12-18","start":"11:00","end":"12:00","title":"打合せ","memo":"担当：若葉 岳"},{"date":"2026-12-18","start":"15:00","end":"16:00","title":"外出","memo":"夏目"},{"date":"2026-12-18","start":"16:00","end":"17:00","title":"外出","memo":"三好"},{"date":"2026-12-19","start":"10:00","end":"11:00","title":"相談","memo":"担当：北原"},{"date":"2026-12-19","start":"13:00","end":"14:00","title":"打合せ","memo":"担当：夏目"},{"date":"2026-12-19","start":"14:00","end":"15:00","title":"打合せ","memo":"担当：新堂"},{"date":"2026-12-19","start":"16:00","end":"17:00","title":"納品","memo":"担当：木原"},{"date":"2026-12-20","start":"10:00","end":"11:00","title":"相談","memo":"担当：橘"},{"date":"2026-12-20","start":"13:00","end":"14:00","title":"外出","memo":"西野"},{"date":"2026-12-20","start":"14:00","end":"15:00","title":"納品","memo":"担当：北原"},{"date":"2026-12-20","start":"16:00","end":"17:00","title":"外出","memo":"夏目"},{"date":"2026-12-21","start":"11:00","end":"12:00","title":"打合せ","memo":"担当：夏目"},{"date":"2026-12-21","start":"13:00","end":"14:00","title":"打合せ","memo":"担当：河合"},{"date":"2026-12-21","start":"15:00","end":"16:00","title":"相談","memo":"担当：北原"},{"date":"2026-12-22","start":"10:00","end":"11:00","title":"相談","memo":"担当：三好"},{"date":"2026-12-22","start":"11:00","end":"12:00","title":"外出","memo":"橘"},{"date":"2026-12-22","start":"15:00","end":"16:00","title":"相談","memo":"担当：夏目"},{"date":"2026-12-23","start":"11:00","end":"12:00","title":"納品","memo":"担当：木原"},{"date":"2026-12-23","start":"15:00","end":"16:00","title":"相談","memo":"担当：橘"},{"date":"2026-12-23","start":"16:00","end":"17:00","title":"外出","memo":"新堂"},{"date":"2026-12-24","start":"10:00","end":"11:00","title":"相談","memo":"担当：北原"},{"date":"2026-12-24","start":"16:00","end":"17:00","title":"納品","memo":"担当：夏目"},{"date":"2026-12-25","start":"12:00","end":"13:00","title":"打合せ","memo":"担当：春野 美月"},{"date":"2026-12-25","start":"17:00","end":"18:00","title":"外出","memo":"橘"}],"support":{"version":1,"sequence":6,"items":[{"id":"QA-001","live":{"category":"ご予約","question":"どの予約を選べばいいですか？","answer":"手作り結婚指輪の制作がお決まりでしたら「手作り制作」をお選びください。まず相談したい方や、婚約指輪・オーダーメイドをご検討の方は「相談・打ち合わせ」からお申し込みください。","keywords":"予約,来店方法,申し込み,打ち合わせ","destination":"booking"},"draft":null,"at":"2026-12-17 09:00","by":"デモ管理者"},{"id":"QA-002","live":{"category":"手作り","question":"手作りとオーダーの違いは？","answer":"手作りは、職人がそばでサポートしながらお客様ご自身で指輪を形にします。オーダーメイドは、デザイナーと一緒に考えたデザインをもとに職人が制作します。","keywords":"違い,ちがい,どちら,比較,迷って","destination":"consultation"},"draft":null,"at":"2026-12-17 09:00","by":"デモ管理者"},{"id":"QA-003","live":{"category":"手作り","question":"初めてでも指輪を作れますか？","answer":"はい。職人がそばで一つずつ手順をご案内します。手作業に慣れていない方も、安心して指輪作りをお楽しみください。","keywords":"初めて,はじめて,初心者,不器用,未経験,初めてでも","destination":"handmade"},"draft":null,"at":"2026-12-17 09:00","by":"デモ管理者"},{"id":"QA-004","live":{"category":"費用・納期","question":"見積もりはいつ確認できますか？","answer":"ご希望の素材やデザイン、加工内容を伺い、制作に入る前にお見積もりをご案内します。具体的な金額はスタッフにご相談ください。","keywords":"見積,料金,価格,費用,金額,いくら,予算,値段","destination":"consultation"},"draft":null,"at":"2026-12-17 09:00","by":"デモ管理者"},{"id":"QA-005","live":{"category":"婚約指輪","question":"一人で婚約指輪の相談に行けますか？","answer":"おひとりでもご相談いただけます。お相手の雰囲気や普段の装いを伺いながら、指輪をご提案します。","keywords":"一人で婚約,ひとりで婚約,婚約指輪の相談,プロポーズの相談","destination":"consultation"},"draft":null,"at":"2026-12-17 09:00","by":"デモ管理者"},{"id":"QA-006","live":null,"draft":{"category":"手作り","question":"制作中に写真を撮れますか？","answer":"ご自身のカメラやスマートフォンで、指輪を作る様子を撮影していただけます。","keywords":"写真,撮影,カメラ","destination":"none"},"at":"2026-12-17 09:00","by":"デモ管理者"}]},"jobs":[{"id":"J-0001","bookingId":"R-1001","title":"原型制作","worker":"w3","date":"2026-12-10","start":"10:00","end":"12:00","done":true,"version":1},{"id":"J-0002","bookingId":"R-1001","title":"石留め","worker":"w1","date":"2026-12-17","start":"10:00","end":"11:30","done":false,"version":1},{"id":"J-0004","bookingId":"R-1002","title":"刻印","worker":"w2","date":"2026-12-17","start":"13:00","end":"14:00","done":false,"version":1},{"id":"J-0006","bookingId":"R-1003","title":"原型制作","worker":"w3","date":"2026-12-17","start":"15:00","end":"17:00","done":false,"version":1},{"id":"J-0005","bookingId":"R-1002","title":"仕上げ・検品","worker":"w4","date":"2026-12-18","start":"10:00","end":"11:00","done":false,"version":1},{"id":"J-0003","bookingId":"R-1001","title":"仕上げ・検品","worker":"w2","date":"2026-12-19","start":"13:00","end":"14:00","done":false,"version":1},{"id":"J-0007","bookingId":"R-1003","title":"磨き","worker":"w1","date":"2026-12-20","start":"11:00","end":"12:00","done":false,"version":1}],"deliveries":[{"id":"R-1001","estimate":"12月20日ごろ","owner":"d2","status":"要返信","ready":"2026-12-20","date":"","time":"","host":"","version":1,"choices":[{"date":"2026-12-20","time":"14:00"},{"date":"2026-12-21","time":"11:00"},{"date":"2026-12-22","time":"15:00"}],"messages":[{"at":"2026-12-16 11:03","by":"木原","incoming":false,"body":"山口 千尋 様\n\nご注文の指輪は12月20日以降にお渡しできます。ご来店の希望日時を第3希望までお知らせいただけますか。\n\nrenri　木原"},{"at":"2026-12-17 11:03","by":"山口 千尋","incoming":true,"body":"ご連絡ありがとうございます。以下の日時で来店を希望します。\n\n第1希望　12月20日 14:00\n第2希望　12月21日 11:00\n第3希望　12月22日 15:00\n\nよろしくお願いいたします。"}]},{"id":"R-1002","estimate":"12月19日ごろ","owner":"d3","status":"返信待ち","ready":"2026-12-19","date":"","time":"","host":"","version":1,"choices":[],"messages":[{"at":"2026-12-16 11:03","by":"夏目","incoming":false,"body":"林 直樹 様\n\nご注文の指輪は12月19日以降にお渡しできます。ご来店の希望日時を第3希望までお知らせいただけますか。\n\nrenri　夏目"}]},{"id":"R-1003","estimate":"12月21日ごろ","owner":"d1","status":"連絡待ち","ready":"2026-12-21","date":"","time":"","host":"","version":1,"choices":[],"messages":[]},{"id":"R-1000","estimate":"1月7日ごろ","owner":"d5","status":"納期未確定","ready":"","date":"","time":"","host":"","version":1,"choices":[],"messages":[]}],"links":[],"logs":[{"at":"2026-12-16 21:16:00","by":"システム","target":"R-1010","text":"Webフォームから手作り制作の予約申込みを受信"},{"at":"2026-12-16 18:40:00","by":"システム","target":"R-1009","text":"Webフォームからオーダー相談の予約申込みを受信"},{"at":"2026-12-16 14:15:00","by":"システム","target":"R-1008","text":"Webフォームから手作り相談の予約申込みを受信"},{"at":"2026-12-16 13:00:00","by":"北原","target":"R-1000","text":"予約確定 → 成約 ／ 生産管理表に登録"},{"at":"2026-12-16 10:28:00","by":"春野 美月","target":"R-1007","text":"予約申込み → 日程調整中"},{"at":"2026-12-14 17:36:00","by":"システム","target":"R-1007","text":"Webフォームからオーダー相談の予約申込みを受信"},{"at":"2026-12-13 10:00:00","by":"橘","target":"R-1006","text":"予約申込み → 予約確定 2026-12-18 11:00 ／ 顧客登録 C-0006"},{"at":"2026-12-12 14:22:00","by":"システム","target":"R-1006","text":"Webフォームから手作り相談の予約申込みを受信"},{"at":"2026-12-10 10:00:00","by":"木原","target":"R-1005","text":"予約申込み → 予約確定 2026-12-17 14:00 ／ 顧客登録 C-0005"},{"at":"2026-12-09 17:00:00","by":"システム","target":"R-1005","text":"Webフォームから手作り制作の予約申込みを受信"},{"at":"2026-12-09 15:00:00","by":"春野 美月","target":"R-1003","text":"予約確定 → 成約 ／ 生産管理表に登録"},{"at":"2026-12-08 10:00:00","by":"春野 美月","target":"R-1004","text":"予約申込み → 予約確定 2026-12-17 10:00 ／ 顧客登録 C-0004"},{"at":"2026-12-07 18:00:00","by":"システム","target":"R-1004","text":"Webフォームからオーダー相談の予約申込みを受信"},{"at":"2026-12-05 10:00:00","by":"夏目","target":"R-1002","text":"予約確定 → 成約 ／ 生産管理表に登録"},{"at":"2026-11-30 10:00:00","by":"春野 美月","target":"R-1003","text":"予約申込み → 予約確定 2026-12-09 15:00 ／ 顧客登録 C-0003"},{"at":"2026-11-29 18:20:00","by":"システム","target":"R-1003","text":"Webフォームからオーダー相談の予約申込みを受信"},{"at":"2026-11-28 10:00:00","by":"夏目","target":"R-1002","text":"予約申込み → 予約確定 2026-12-05 10:00 ／ 顧客登録 C-0002"},{"at":"2026-11-27 13:00:00","by":"木原","target":"R-1001","text":"予約確定 → 成約 ／ 生産管理表に登録"},{"at":"2026-11-27 09:15:00","by":"システム","target":"R-1002","text":"Webフォームから手作り制作の予約申込みを受信"},{"at":"2026-11-22 10:00:00","by":"木原","target":"R-1001","text":"予約申込み → 予約確定 2026-11-27 13:00 ／ 顧客登録 C-0001"},{"at":"2026-11-21 15:20:00","by":"システム","target":"R-1001","text":"Webフォームからオーダー相談の予約申込みを受信"},{"at":"2026-11-20 10:00:00","by":"北原","target":"R-1000","text":"予約申込み → 予約確定 2026-12-16 13:00 ／ 顧客登録 C-0007"},{"at":"2026-11-19 18:15:00","by":"システム","target":"R-1000","text":"Webフォームからオーダー相談の予約申込みを受信"}]};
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

function makeSupport(today){
  const samples=[
    ['ご予約','どの予約を選べばいいですか？','手作り結婚指輪の制作がお決まりでしたら「手作り制作」をお選びください。まず相談したい方や、婚約指輪・オーダーメイドをご検討の方は「相談・打ち合わせ」からお申し込みください。','予約,来店方法,申し込み,打ち合わせ','booking'],
    ['手作り','手作りとオーダーの違いは？','手作りは、職人がそばでサポートしながらお客様ご自身で指輪を形にします。オーダーメイドは、デザイナーと一緒に考えたデザインをもとに職人が制作します。','違い,ちがい,どちら,比較,迷って','consultation'],
    ['手作り','初めてでも指輪を作れますか？','はい。職人がそばで一つずつ手順をご案内します。手作業に慣れていない方も、安心して指輪作りをお楽しみください。','初めて,はじめて,初心者,不器用,未経験,初めてでも','handmade'],
    ['費用・納期','見積もりはいつ確認できますか？','ご希望の素材やデザイン、加工内容を伺い、制作に入る前にお見積もりをご案内します。具体的な金額はスタッフにご相談ください。','見積,料金,価格,費用,金額,いくら,予算,値段','consultation'],
    ['婚約指輪','一人で婚約指輪の相談に行けますか？','おひとりでもご相談いただけます。お相手の雰囲気や普段の装いを伺いながら、指輪をご提案します。','一人で婚約,ひとりで婚約,婚約指輪の相談,プロポーズの相談','consultation'],
    ['手作り','制作中に写真を撮れますか？','ご自身のカメラやスマートフォンで、指輪を作る様子を撮影していただけます。','写真,撮影,カメラ','none']
  ];
  return {version:1,sequence:samples.length,items:samples.map(([category,question,answer,keywords,destination],i)=>{
    const c={category,question,answer,keywords,destination};
    const staged=i===samples.length-1;
    return {id:'QA-'+String(i+1).padStart(3,'0'),live:staged?null:c,draft:staged?c:null,at:today+' 09:00',by:'デモ管理者'};
  })};
}
function updateSupport(desk,payload,actor,at,log){
  faqGuard(actor.role==='管理者','お客様向けAIの管理は管理者のみ行えます。',403);
  faqGuard(payload.version===desk.version,'他の操作でQ&Aが更新されました。画面を更新し、内容を確認してください。',409);
  const op=payload.operation;
  let target=desk.items.find(r=>r.id===payload.id);
  const event=(row,label)=>{
    row.by=actor.name;row.at=at;
    log(row.id,'サイトAI ／ '+label+' ／ '+(row.draft||row.live).question);
  };
  const save=(row,data)=>{
    const content=cleanFaq(data);
    const key=faqNormalize(content.question);
    faqGuard(!desk.items.some(r=>r!==row&&[r.live,r.draft].some(x=>x&&faqNormalize(x.question)===key)),
      '同じ質問が登録されています。既存のQ&Aを編集してください。');
    if(!row){
      faqGuard(desk.items.length<40,'この試作ではQ&Aを40件まで登録できます。');
      row={id:'QA-'+String(++desk.sequence).padStart(3,'0'),live:null};
      desk.items.unshift(row);
    }
    row.draft=content;
    if(op==='publish'){
      row.live=content;row.draft=null;
      event(row,'回答を公開');
    }else event(row,'下書きを保存');
  };
  if(op==='import'){
    faqGuard(Array.isArray(payload.rows)&&payload.rows.length>0&&payload.rows.length<=40,'貼り付ける行を確認してください。');
    for(const row of [...payload.rows].reverse())save(null,row);
  }else{
    faqGuard(target||(!payload.id&&['save','publish'].includes(op)),'対象の質問が見つかりません。',404);
    if(op==='save'||op==='publish')save(target,payload.fields);
    else if(op==='pause'&&target.live){
      target.draft=target.draft||target.live;target.live=null;
      event(target,'公開を停止して下書きに変更');
    }else if(op==='discard'&&target.draft){
      event(target,'下書きを破棄');
      if(target.live)target.draft=null;
      else desk.items=desk.items.filter(x=>x!==target);
    }else faqGuard(false,'操作内容を確認してください。');
  }
  desk.version++;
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

'use strict';
// The editor never calls OpenAI. The separate chat service only sees reviewed releases.
let faqWidget,faqRoot,faqKey='',tryDrafts=false;
function clearSupport(){
  faqWidget?.destroy();
  faqRoot=faqWidget=null;faqKey='';tryDrafts=false;
}
function supportView(){
  const {items}=state.support;
  const counts={'すべて':items.length,'公開中':items.filter(x=>x.live).length,'下書き':items.filter(x=>x.draft).length};
  const tabs=Object.entries(counts).map(([k,n])=>`<button data-faq="filter" data-key="${k}" aria-pressed="${k===(filter||'すべて')}">${k} <span>${n}</span></button>`).join('');
  return `<div class="faq-head">${title('WEBSITE CHAT','お客様向けAIチャット',`<div class="faq-cta">
    <button class="more" data-faq="visitor">お客様表示 ${icon('arrow')}</button>
    <button class="outline" data-faq="import">一括登録</button>
    <button class="primary" data-faq="new">${icon('plus')} Q&Aを追加</button></div>`)}
    <p>サイトでよく聞かれる質問と、AIがお客様にご案内する回答を管理します。</p></div>
    <button class="more faq-jump" data-faq="jump">チャットを試す ${icon('arrow')}</button>
    <div class="faq-grid">
      <section class="panel faq-catalog">
        <div class="panel-head"><h2>回答一覧</h2><button class="more" data-faq="export">公開用データを書き出す ${icon('arrow')}</button></div>
        <div class="toolbar"><div class="options">${tabs}</div>${search('質問・回答を検索')}</div>
        <div id="faq-rows">${faqRows()}</div>
        <div class="faq-foot">Q&Aを選ぶと、編集や公開の停止ができます。<br>公開中に下書きを保存しても、お客様への回答は変わりません。</div>
      </section>
      <section class="faq-preview" id="faq-preview">
        <div class="faq-bar"><h2>回答テスト</h2>
          <label><input id="test-drafts" type="checkbox" ${tryDrafts?'checked':''}>下書きも試す</label>
        </div>
        <div id="faq-mount"></div>
        <p class="note" id="faq-preview-note"></p>
        <button hidden id="faq-learn" class="more" data-faq="learn">この質問の回答を登録する ${icon('plus')}</button>
      </section>
    </div>`;
}
function faqRows(){
  const included=state.support.items.filter(r=>(filter==='公開中'?r.live:filter==='下書き'?r.draft:true)&&
    [r.draft,r.live].some(x=>x&&match(x.question,x.answer,x.category,x.keywords,r.id)));
  if(!included.length)return empty('該当するQ&Aはありません');
  return included.map(r=>{
    const v=filter==='公開中'?r.live:r.draft||r.live;
    return `<div class="faq-entry">
      <button class="faq-open" data-faq="edit" data-id="${r.id}">
        <span class="faq-kicker">${esc(v.category)} ${r.live?'<span class="badge confirmed">公開中</span>':''}${r.draft?'<span class="badge new">'+(r.live?'変更案あり':'下書き')+'</span>':''}</span>
        <strong>${esc(v.question)}</strong>
        <span class="faq-blurb">${esc(v.answer)}</span>
      </button>
      <button class="more faq-try" data-faq="test" data-id="${r.id}" aria-label="${esc(v.question)} の回答を試す">試す ${icon('arrow')}</button>
    </div>`;
  }).join('');
}
function refreshFaqRows(){
  $('#faq-rows').innerHTML=faqRows();
}
function mountTest(){
  const key=[user,state.support.version,tryDrafts].join('/');
  const remember=(msg,q='')=>{
    faqRoot.lastFeedback={msg,q};
    showFeedback();
  };
  function showFeedback(){
    const {msg,q}=faqRoot.lastFeedback;
    $('#faq-preview-note').textContent=msg;
    const button=$('#faq-learn');
    button.dataset.question=q;
    button.hidden=!q;
  }
  const initial=tryDrafts?'下書きを含むテストです。公開中の回答には影響しません。':'公開中の回答をキーワードで試せます。実際のサイトへの反映やOpenAIへの送信はありません。';
  if(key!==faqKey){
    faqWidget?.destroy();
    faqKey=key;
    faqRoot=document.createElement('div');
    faqRoot.className='faq-simulator';
    const faqs=faqContent(state.support,tryDrafts);
    const reset=()=>{
      remember(initial);
    };
    const ask=async q=>{
      reset();
      const guard=checkQuestion(q);
      if(guard)return guard;
      const selected=matchFaq(q,faqs);
      if(selected)remember('参照したQ&A　'+selected.question);
      else remember('該当する回答がないため、お問い合わせフォームをご案内します。',q);
      return replyFor(selected);
    };
    faqWidget=mountCustomerChat(faqRoot,{ask,suggestions:faqs.slice(0,3).map(x=>x.question),logo:'./logo.png',mode:'demo'});
    $('.rnc-clear',faqRoot).addEventListener('click',reset);
    remember(initial);
  }else showFeedback();
  $('#faq-mount').replaceChildren(faqRoot);
}
function setupSupport(){
  mountTest();
  $('#test-drafts').addEventListener('change',e=>{
    tryDrafts=e.target.checked;mountTest();
  });
}
function faqEditor(row,question=''){
  const source=row?.draft||row?.live||{question,answer:'',category:faqCategories[0],keywords:'',destination:'none'};
  const exists=!!row?.live;
  const notice=exists?'下書きを保存すると、公開中の回答を残したまま変更案を試せます。':'まず下書きに保存すると、公開前に回答を試せます。';
  show('WEBSITE CHAT　／　'+(row?.id||'NEW'),row?'Q&Aを編集':'Q&Aを追加',`
    <form id="faq-editor" data-id="${row?.id||''}" data-version="${state.support.version}" autocomplete="off">
      <div class="faq-pair">
        <label>カテゴリー<select name="category">${faqCategories.map(c=>opt(c,c,source.category)).join('')}</select></label>
        <label>回答に添えるリンク<select name="destination">${Object.entries(faqLinks).map(([k,v])=>opt(k,v[0],source.destination)).join('')}</select></label>
      </div>
      <label>お客様の質問<input name="question" maxlength="120" required value="${esc(source.question)}" placeholder="例　制作中に写真を撮れますか？"></label>
      <label>お客様に表示する回答<textarea name="answer" maxlength="600" rows="5" required placeholder="そのままご案内できる文章を入力してください。">${esc(source.answer)}</textarea></label>
      <label>キーワード（任意）<input name="keywords" maxlength="100" value="${esc(source.keywords)}" placeholder="例　写真、撮影、カメラ"></label>
      ${row?.draft&&exists?`<details class="faq-before"><summary>公開中の回答を確認</summary><strong>${esc(row.live.question)}</strong><p>${esc(row.live.answer)}</p><small>${esc(faqLinks[row.live.destination][0])}</small></details>`:''}
      <p class="note">${notice}<br>個人情報や社外秘の内容は含めないでください。公開操作は試作内に限ります。</p>
      <div class="buttons"><button type="submit" class="outline" value="save">下書き保存</button>
        <button type="submit" class="primary" value="publish">${exists?'更新して公開':'公開する'} ${icon('arrow')}</button></div>
    </form>
    ${row?`<div class="faq-meta"><small>最終更新　${esc(row.at.slice(0,16))}　${esc(row.by)}</small>
      <div>${row.draft?`<button class="more" data-faq="discard" data-id="${row.id}">下書きを破棄</button>`:''}
      ${exists?`<button class="more" data-faq="pause" data-id="${row.id}">公開を停止</button>`:''}</div></div>`:''}`);
}
function faqBulk(){
  show('WEBSITE CHAT','Q&Aを一括登録',`<form id="faq-import" data-version="${state.support.version}">
    <p class="note">スプレッドシートの「質問」「回答」「キーワード（任意）」の列を、見出しを除いてコピーし貼り付けてください。1行に1件、全て下書きになります。</p>
    <label>表から貼り付け<textarea name="rows" rows="7" required placeholder="質問　　回答　　キーワード"></textarea></label>
    <label>カテゴリー<select name="category">${faqCategories.map(c=>opt(c,c,'その他')).join('')}</select></label>
    <p class="note">あと${40-state.support.items.length}件登録できます。個人情報や社外秘の内容は含めないでください。</p>
    <div class="buttons"><button type="button" class="outline" data-action="close">キャンセル</button><button type="submit" class="primary">一括で下書き保存</button></div></form>`);
}
function faqSave(payload){
  const op=payload.operation;
  const messages={save:'下書きを保存しました',publish:'試作内で回答を公開しました',pause:'公開を停止しました',discard:'下書きを破棄しました',import:'下書きを一括登録しました'};
  return change({action:'support',...payload},messages[op],()=>{
    keyword=filter='';
    tryDrafts=op==='save'||op==='import';
  });
}
function submitFaq(form,values,operation='save'){
  const version=+form.dataset.version;
  if(form.id==='faq-import'){
    const cells=values.rows.replace(/^[\r\n]+|[\r\n]+$/g,'').split(/\r?\n/).map(line=>line.split('\t'));
    if(cells.some(r=>r.length<2||r.length>3)){
      $('#dialog-error').textContent='各行を質問と回答の2列、またはキーワードを含めた3列にしてください。';
      return;
    }
    const rows=cells.map(([question,answer,keywords=''])=>({question,answer,keywords,category:values.category,destination:'none'}));
    return faqSave({operation:'import',version,rows});
  }
  return faqSave({id:form.dataset.id,version,operation,fields:values});
}
function handleFaq(d){
  if(page!=='support'||me().role!=='管理者')return;
  const desk=state.support,row=desk.items.find(r=>r.id===d.id);
  const jump=()=>$('#faq-preview').scrollIntoView({block:'nearest'});
  switch(d.faq){
    case 'visitor':{
      const content=faqContent(desk);
      show('WEBSITE CHAT　／　公開中の回答のみ','お客様表示','<div class="faq-customer"></div>');
      mountCustomerChat($('.faq-customer',modal),{
        mode:'demo',logo:'./logo.png',suggestions:content.slice(0,3).map(x=>x.question),
        ask:async q=>demoReply(q,content)
      });
      return;
    }
    case 'new':return faqEditor();
    case 'edit':return faqEditor(row);
    case 'import':return faqBulk();
    case 'learn':{
      const q=d.question;
      faqEditor(null,q.slice(0,120));
      if(q.length>120)$('#dialog-error').textContent='長い質問のため、先頭120文字を転記しました。内容をご確認ください。';
      return;
    }
    case 'export':{
      if(!faqContent(desk).length)return toast('公開中のQ&Aはありません。');
      const release={faqs:parseRelease({faqs:faqContent(desk)})};
      const url=URL.createObjectURL(new Blob([JSON.stringify(release,null,2)],{type:'application/json'}));
      const a=document.createElement('a');
      a.href=url;a.download='renri-chat-v'+desk.version+'.json';a.click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
      return toast('公開中のQ&Aだけを書き出しました');
    }
    case 'jump':return jump();
    case 'filter':filter=d.key;return render();
    case 'test':{
      const draft=filter!=='公開中'&&row.draft;
      tryDrafts=!!draft;
      $('#test-drafts').checked=tryDrafts;
      mountTest();jump();
      return faqWidget.send((draft||row.live).question);
    }
    case 'pause':
    case 'discard':{
      const pause=d.faq==='pause';
      const warning=pause?'試作のお客様向け回答から外し、下書きとして残します。':row.live?'公開中の回答を残して、変更案を破棄します。':'この下書きを削除します。この操作は取り消せません。';
      return show('WEBSITE CHAT　／　'+row.id,pause?'この回答の公開を停止しますか？':'下書きを破棄しますか？',
        `<p>${esc((pause?row.live:row.draft).question)}</p><p class="note">${warning}</p>
         <div class="buttons"><button class="outline" data-faq="edit" data-id="${row.id}">戻る</button><button class="primary" data-faq="confirm" data-op="${d.faq}" data-id="${row.id}" data-version="${desk.version}">${pause?'公開を停止する':'下書きを破棄する'}</button></div>`);
    }
    case 'confirm':return faqSave({id:d.id,operation:d.op,version:+d.version});
  }
}

'use strict';

// One business calendar. The assignee is a whole name on its own line,
// optionally prefixed with 担当：. Never use a substring to identify staff.
const sharedEvents = (() => {
  const memo = name => '担当：' + name;
  const normalize = value => value.normalize('NFKC').replace(/\s/gu, '').toLowerCase();
  function person(note, users) {
    if (typeof note !== 'string' || !note.trim()) return null;
    let found = null;
    for (const raw of note.split(/[\r\n]+/)) {
      const line = normalize(raw);
      if (!line) continue;
      const name = line.replace(/^担当者?:/, '');
      const matches = users.filter(user => normalize(user.name) === name);
      if (!matches.length && name === line) continue;
      if (matches.length !== 1 || (found && found !== matches[0])) return null;
      found = matches[0];
    }
    return found;
  }

  const stamp = (day, time) => Date.parse(day + 'T' + time + ':00Z');
  function conflict(events, users, host, date, time, end) {
    const from = stamp(date, time);
    const until = end ? stamp(date, end) : from + 3600000;
    return events.some(event => from < stamp(event.date, event.end) && until > stamp(event.date, event.start)
      && person(event.memo, users)?.id === host.id);
  }
  return { memo, person, conflict, normalize };
})();

if (typeof module !== 'undefined') module.exports = sharedEvents;

'use strict';
// One calendar for the atelier. A staff name in the event memo identifies
// who is occupied. Reception notes never become calendar descriptions.
const visitStamp=(date,time)=>Date.parse(date+'T'+time+':00Z');
const visitHour=3600000;
function atelierEvents(){
  const fromMemo=e=>({...e,person:sharedEvents.person(e.memo,state.users),
    from:visitStamp(e.date,e.start),until:visitStamp(e.date,e.end)});
  const list=(state.sharedEvents||[]).map(fromMemo);
  function add(date,start,title,person,end='',ref='',job=null){
    const from=visitStamp(date,start);
    const until=end?visitStamp(date,end):from+visitHour;
    list.push({date,start,end:end||new Date(until).toISOString().slice(11,16),title,ref,job,
      memo:sharedEvents.memo(person?.name||'未定'),person,from,until});
  }
  for(const b of state.bookings){
    if(!pending(b))add(b.date,b.time,b.service==='手作り制作'?'手作り':'相談',state.users.find(u=>u.name===b.by),'',b.id);
  }
  for(const d of deliveryRows()){
    if(d.date)add(d.date,d.time,'納品',state.users.find(u=>u.id===d.host),'',d.id);
  }
  for(const j of state.jobs)add(j.date,j.start,'制作',state.users.find(u=>u.id===j.worker),j.end,j.title,j);
  return list.sort((a,b)=>a.from-b.from);
}

function calendarEventTag(e,slot,label=e.title){
  const kind={'相談':'visit','手作り':'visit','納品':'pickup','制作':'work'}[e.title]||'other';
  const name=e.person?.name||'担当未確認';
  const info=[e.start+'–'+e.end,e.title,e.memo,e.ref].filter(Boolean).join('　');
  const interval=e.start!==slot.time||e.until-e.from!==visitHour?
    `<time>${esc(e.start)}–${esc(e.end)}</time>`:'';
  return `<span class="visit-event ve-${kind}" title="${esc(info)}">${interval}${esc(label)} <span>${esc(name)}</span></span>`;
}
function drawAtelierGrid(form,days,selectedDate,slots,cell){
  const start=days[0],grid=$('.visit-grid',form);
  const last=days.at(-1);
  const label=d=>+d.slice(5,7)+'/'+ +d.slice(8);
  $('#visit-range',form).textContent=start.slice(0,4)+'年 '+label(start)+' – '+(start.slice(0,4)!==last.slice(0,4)?last.slice(0,4)+'年 ':'')+label(last);
  const times=new Set(Array.from({length:9},(_,i)=>(10+i)+':00'));
  for(const item of slots)if(item&&days.includes(item.date)&&item.time)times.add(item.time);
  grid.innerHTML=`<table aria-label="renri 共有カレンダー"><thead><tr><th scope="col">時間</th>${days.map(date=>`<th scope="col" class="${date===selectedDate?'chosen-day':''}">${label(date)}<span>${dayOf(date)}${date===state.today?'・今日':''}</span></th>`).join('')}</tr></thead>
    <tbody>${[...times].sort().map(time=>`<tr><th scope="row">${time}</th>${days.map(date=>cell(date,time)).join('')}</tr>`).join('')}</tbody></table>`;
}

function openVisitCalendar(b,delivery=null){
  const people=state.users.filter(u=>u.status==='利用中'&&['デザイナー','職人兼デザイナー'].includes(u.role));
  const events=atelierEvents();
  const adjusting=b.status==='日程調整中';
  const requests=delivery?delivery.choices:[{date:b.date,time:b.time}];
  const same=(a,c)=>a?.date===c.date&&a?.time===c.time;
  const at=({date,time})=>visitStamp(date,time);
  const collisions=s=>{
    const from=at(s);
    return events.filter(e=>e.from<from+visitHour&&from<e.until);
  };
  const ready=s=>!delivery||(s.date>=delivery.ready&&!state.jobs.some(j=>j.bookingId===b.id&&!j.done&&visitStamp(j.date,j.end)>at(s)));
  const onDuty=(person,rows)=>!rows.some(e=>e.person?.id===person.id);
  const available=s=>{
    const rows=collisions(s);
    return ready(s)?people.filter(p=>onDuty(p,rows)):[];
  };
  const first=delivery?requests.find(c=>available(c).length):requests[0];
  const initial=first||requests[0];
  const preferred=delivery?delivery.owner:people.find(p=>p.name===b.by)?.id||user;
  const compact=matchMedia('(max-width: 665px)');
  const dayCount=()=>compact.matches?3:7;
  const startFor=date=>{
    if(compact.matches&&delivery&&requests.every(c=>c.date>=requests[0].date&&c.date<shiftDate(requests[0].date,3)))return requests[0].date;
    return date>=state.today&&date<shiftDate(state.today,dayCount())?state.today:shiftDate(date,compact.matches?-1:-2);
  };
  let start=startFor(initial.date);
  const choices=delivery?`<div class="visit-choices">${requests.map((c,i)=>{
    const n=available(c).length;
    return `<label><input required type="radio" name="choice" value="${i}" ${c===first?'checked':''} ${n?'':'disabled'}>
        <span>第${i+1}希望</span><strong>${md(c.date)} ${c.time}</strong><small>${n?n+'名対応可':ready(c)?'空きなし':'工程を確認'}</small></label>`;
  }).join('')}</div>`:`<button type="button" class="visit-wish" data-return-wish>
      <span>${adjusting?'調整中の候補':'お客様の希望'}</span><strong>${md(b.date)} ${b.time}</strong>${icon('refresh')}</button>
    <div class="visit-inputs"><label>来店日<input name="date" type="date" required value="${b.date}"></label>
      <label>開始時間<input name="time" type="time" required value="${b.time}"></label></div>`;
  const actions=delivery?`<button type="button" class="outline" data-mail-edit="reaskDelivery" data-id="${b.id}">別の候補日を伺う</button>
    <button type="submit" class="primary">${icon('mail')}確定して送信（デモ）</button>`:
    `<button class="outline" type="submit" value="adjust">日程調整中にする</button>
    <button class="primary" type="submit" value="confirm">${icon('mail')}予約を確定して送信</button>`;
  const body=`<form class="visit-form" id="${delivery?'delivery-form':'confirm-form'}" data-id="${b.id}" data-version="${(delivery||b).version}" ${delivery?'data-action="confirmDelivery"':''}>
    <div class="visit-layout">
      <section class="visit-schedule">
        <div class="visit-top"><h3>${icon('bookings')} renri 共有カレンダー</h3><span class="badge">見本</span></div>
        <div class="visit-nav">
          <button type="button" data-period="-1" aria-label="前の期間">${icon('right')}</button>
          <strong id="visit-range"></strong>
          <button type="button" data-period="1" aria-label="次の期間">${icon('right')}</button>
          <button type="button" data-period="0">今日</button>
          <label>担当で絞る<select id="visit-filter" aria-label="接客担当で絞り込み"><option value="">全員の予定</option>
            ${people.map(p=>opt(p.id,p.name,'')).join('')}</select></label>
        </div>
        <div class="visit-grid"></div>
        <div class="visit-legend"><span>相談・手作り</span><span>納品</span><span>制作</span><span>その他</span></div>
        <p class="visit-hint">${delivery?'お客様の希望日時から選べます。':'枠を選ぶと来店日時に反映します。'} 予定のメモから担当者名を読み取ります。<br>担当で絞ると、当日の接客担当も切り替わります。</p>
      </section>
      <section class="visit-side">
        <h3>${delivery?'お客様の来店希望':'ご予約内容'}</h3>
        ${choices}
        <label class="visit-host">当日の接客担当<select name="host" required></select></label>
        <div class="visit-selection" aria-live="polite">
          <strong id="meeting"></strong><div id="visit-memo"></div><div id="slot"></div>
        </div>
        <details class="visit-copy" open><summary>確定メールのプレビュー</summary>
          <small>宛先　${esc(b.email)}<br>差出人　renri 代表　／　操作　${esc(me().name)}</small>
          <p id="confirm-copy"></p>
        </details>
        ${delivery?contactNotice(b):`<div class="visit-hint">受付　${esc(b.received)}　／　${b.customerId?'登録済み':'初回の確定時に顧客登録'}<br>${b.route==='相談'?'確定時に予約確定リストと相談予約メモを作成します。':'手作り制作は確定後、来店アンケートへ進みます。'}</div>`}
      </section>
    </div>
    <div class="visit-footer"><span>接客は仮に60分です。Googleカレンダーへの書き込みやメール送信は行いません。</span>
      <div class="buttons">${actions}</div></div>
  </form>`;
  show((delivery?'納品の来店日時':'予約日時の確認')+'　／　'+b.id+'　／　'+b.item,
    b.name+' 様　'+(delivery?'お渡し':b.service),body,true);
  modal.classList.add('visit-dialog');
  const form=$('.visit-form',modal),el=form.elements;
  const grid=$('.visit-grid',form),limit=$('#visit-filter',form);
  const current=()=>delivery?requests[el.choice.value]:
    el.date.value.length===10&&el.time.value.length===5?{date:el.date.value,time:el.time.value}:null;
  function draw(){
    const days=Array.from({length:dayCount()},(_,i)=>shiftDate(start,i)),s=current();
    const cell=(date,time)=>{
      const slot={date,time};
      const request=requests.findIndex(c=>same(c,slot)),wanted=request>=0;
      const selected=same(s,slot);
      const rows=collisions(slot);
      const shown=rows.filter(e=>!limit.value||!e.person||e.person.id===limit.value);
      const free=ready(slot)?people.filter(p=>onDuty(p,rows)):[];
      const allowed=free.filter(p=>!limit.value||p.id===limit.value);
      const selectable=(!delivery||wanted)&&allowed.length>0;
      const text=wanted?(delivery?'第'+(request+1)+'希望':adjusting?'候補日時':'希望日時'):selected?'選択中':'';
      const badge=text?`<span class="visit-pick">${selected?'✓ ':''}${text}</span>`:'';
      const className='visit-slot'+(wanted?' is-wish':'')+(selected&&selectable?' is-picked':'');
      const hint=md(date)+' '+time+' '+text+'　'+(ready(slot)?allowed.length+'名対応可':'お渡し前')+'　'+shown.map(e=>e.start+'–'+e.end+' '+e.title+' '+e.memo).join('、');
      return `<td><button type="button" class="${className}" data-visit-date="${date}" data-visit-time="${time}" aria-label="${esc(hint)}" title="${esc(hint)}" aria-pressed="${selected}" ${selectable?'':'disabled'}>
        ${badge}${shown.map(e=>calendarEventTag(e,slot)).join('')}${!text&&!shown.length&&selectable?'<span class="visit-plus">＋</span>':''}</button></td>`;
    };
    drawAtelierGrid(form,days,s?.date,[s,...requests,...events.map(e=>({date:e.date,time:e.start}))],cell);
  }
  function update(reveal=true){
    const s=current(),rows=s?collisions(s):[];
    const free=s?available(s):[];
    const filterPerson=people.find(p=>p.id===limit.value);
    const previous=limit.value||el.host.value||preferred;
    const host=free.find(p=>p.id===previous)||(!filterPerson&&(free.find(p=>p.id===preferred)||free[0]));
    el.host.innerHTML=(!host?'<option value="">'+(free.length?'別の担当を選択':'対応できるスタッフがいません')+'</option>':'')+
      people.map(p=>{
        const event=rows.find(e=>e.person?.id===p.id);
        return `<option value="${esc(p.id)}" ${host===p?'selected':''} ${free.includes(p)?'':'disabled'}>${esc(p.name)}${event?'　（'+esc(event.title)+'）':''}</option>`;
      }).join('');
    if(delivery)$$('[name=choice]',form).forEach((input,i)=>{
      const allowed=available(requests[i]);
      const disabled=!allowed.some(p=>!filterPerson||p===filterPerson);
      input.disabled=disabled;
      $('small',input.parentElement).textContent=!ready(requests[i])?'工程を確認':disabled?'空きなし':filterPerson?'対応可':allowed.length+'名対応可';
    });
    const canConfirm=!!host&&!!s;
    $('button.primary',form).disabled=!canConfirm;
    if(!delivery)$('[value=adjust]',form).disabled=!host;
    const meeting=s?jpDate(s.date)+' '+s.time:'';
    $('#meeting',form).textContent=meeting||'日時を確認してください';
    $('#visit-memo',form).textContent=host?'共有カレンダーのメモ　'+sharedEvents.memo(host.name):'';
    const prior=people.find(p=>p.id===previous);
    const changed=host&&prior&&host!==prior;
    $('#slot',form).textContent=!host?(filterPerson?filterPerson.name+'はこの枠に対応できません。日時か担当を変更してください。':'対応できる日時と担当者を選んでください。'):
      (changed?prior.name+'は予定あり。担当を変更しました。 ':'')+
      (rows.some(e=>!e.person)?'担当が不明な予定があります。ご確認ください。':free.length+'名対応可　／　'+host.name+'は空いています');
    $('.visit-selection',form).classList.toggle('has-warning',!!changed||!host||rows.some(e=>!e.person));
    const sign=me().id==='a1'?'横浜アトリエ':me().name;
    $('#confirm-copy',form).textContent=!canConfirm?'日時と担当者が決まると、ここに文面が表示されます。':delivery?
      `${b.name} 様\n\nご希望の日時をお知らせいただき、ありがとうございます。\n${meeting} に横浜アトリエでのお渡しを承りました。当日は${host.name}がご案内いたします。\nご来店を心よりお待ちしております。\n\nrenri　${sign}`:
      `【renri】ご来店予約の確定\n\n${b.name} 様\nご予約いただき、ありがとうございます。\n以下の内容でご予約を承りました。\n\n${meeting}\n横浜アトリエ　／　${b.service}（${b.item}）\n担当　${host.name}\n\nご来店を心よりお待ちしております。\nrenri　${sign}`;
    $('#confirm-copy',form).scrollTop=0;
    if(reveal&&s&&(s.date<start||s.date>=shiftDate(start,dayCount())))start=startFor(s.date);
    draw();
  }
  form.addEventListener('click',e=>{
    if(e.target.name==='choice')return update();
    const button=e.target.closest('button');
    if(!button||button.disabled||busy)return;
    const data=button.dataset;
    if('period' in data){
      start=+data.period?shiftDate(start,dayCount()*+data.period):state.today;
      return draw();
    }
    if('returnWish' in data||data.visitDate){
      const date=data.visitDate||b.date,time=data.visitTime||b.time;
      if(delivery)el.choice.value=requests.findIndex(c=>same(c,{date,time}));
      else{el.date.value=date;el.time.value=time;}
      update();
      if(data.visitDate)grid.querySelector('.is-picked')?.focus({preventScroll:true});
    }
  });
  form.addEventListener('input',e=>{
    if(e.target.name==='date'||e.target.name==='time')update();
  });
  form.addEventListener('change',e=>{
    if(e.target===limit)return update();
    if(e.target.name==='host'&&limit.value)limit.value=e.target.value;
    if(e.target.name==='host')update();
  });
  compact.onchange=()=>{
    if(form.isConnected){start=startFor((current()||initial).date);draw();}
  };
  modal.addEventListener('close',()=>{compact.onchange=null;},{once:true});
  update();
}

'use strict';

function showOrder(id){
  const b=booking(id);
  if(!b||artisan()||b.status!=='成約'||jobsFor(id).length)return;
  const base=b.date>state.today?b.date:state.today;
  const sample=[['原型制作','w1',1,'13:00','15:00'],['石留め','w2',4,'11:00','12:00'],['仕上げ・検品','w3',6,'14:00','15:00']];
  openProductionCalendar(b,sample.map(([title,worker,offset,start,end])=>({
    title,worker,date:shiftDate(base,offset),start,end
  })));
}

function editProductionJob(id){
  const job=state.jobs.find(j=>j.id===id);
  if(!job||artisan()||deliveryFor(job.bookingId)?.status==='納品完了')return;
  const {title,worker,date,start,end}=job;
  openProductionCalendar(booking(job.bookingId),[{title,worker,date,start,end}],job);
}

function openProductionCalendar(b,steps,original=null){
  const people=workers(),d=deliveryFor(b.id);
  const due=d?.date?visitStamp(d.date,d.time):Infinity;
  const target=original||b;
  // Keep the saved version untouched until every draft step is valid.
  const saved=atelierEvents().filter(e=>!original||e.job?.id!==original.id);
  const caption=original?'工程の変更':'工程の登録';
  const info=d?.date?'納品予約　'+md(d.date)+' '+d.time:
    d?.ready?'お渡し可能日　'+md(d.ready):'納期の目安　'+(d?.estimate||b.production?.estimate||'未定');
  const body=`<form class="craft-form" id="${original?'edit-form':'order-form'}" data-id="${target.id}" data-version="${target.version}">
    <div class="visit-layout craft-layout">
      <section class="craft-steps">
        <div class="visit-top"><h3>${original?'変更する工程':'制作工程'}</h3>
          ${original?'':`<button type="button" class="more" data-action="add-step">${icon('plus')} 工程を追加</button>`}
        </div>
        <div id="steps" aria-label="編集する工程"></div>
      </section>
      <section class="visit-schedule">
        <div class="visit-top"><h3>${icon('bookings')} renri 共有カレンダー</h3><span class="badge">見本</span></div>
        <div class="visit-nav">
          <button type="button" data-period="-1" aria-label="前の期間">${icon('right')}</button>
          <strong id="visit-range"></strong>
          <button type="button" data-period="1" aria-label="次の期間">${icon('right')}</button>
          <button type="button" data-period="0">今日</button>
          <label>担当を選ぶ<select id="craft-filter" aria-label="担当職人を選択して絞り込み">
            <option value="craft">職人全員の予定</option><option value="all">全員の予定</option>
            ${people.map(p=>opt(p.id,p.name,'')).join('')}
          </select></label>
        </div>
        <div class="visit-grid"></div>
        <div class="visit-legend craft-legend"><span>選択中</span>${original?'':'<span>ほかの仮工程</span>'}<span>登録済みの工程</span><span>共有予定</span><span>開始不可</span></div>
        <p class="visit-hint" id="craft-hint"></p>
      </section>
      <section class="craft-editor">
        <div class="craft-line"><strong id="craft-number"></strong>
          ${original?'':`<button type="button" data-action="remove-step" class="more">${icon('close')}この工程を外す</button>`}
        </div>
        <div class="craft-inputs">
          <label>工程名<input name="title" type="text" placeholder="工程名" required maxlength="60"></label>
          <label>担当職人<select name="worker" required></select></label>
          <label class="craft-date">作業日<input name="date" type="date" required></label>
          <label>開始<input name="start" type="time" required></label>
          <label>終了<input name="end" type="time" required></label>
        </div>
        <div class="visit-selection" aria-live="polite"><strong id="craft-check"></strong><div id="craft-memo"></div></div>
        <details class="craft-spec"><summary>${esc(info)}　／　制作内容</summary>${productionSummary(b)}</details>
      </section>
    </div>
    <div class="visit-footer"><span>見本の予定です。Googleカレンダーへの書き込みは行いません。</span>
      <div class="buttons">
        <button type="button" class="outline" ${original?'data-job="'+original.id+'"':'data-production="'+b.id+'"'}>戻る</button>
        <button type="submit" class="primary"></button>
      </div>
    </div>
  </form>`;
  show('生産管理　／　'+caption+'　／　'+b.id,(b.survey?.name||b.name)+' 様　'+b.item,body,true);
  modal.classList.add('visit-dialog','craft-dialog');
  const form=$('.craft-form',modal),el=form.elements;
  const limit=$('#craft-filter',form),grid=$('.visit-grid',form),list=$('#steps',form);
  const compact=matchMedia('(max-width: 665px)');
  const count=()=>compact.matches?3:7;
  const startFor=date=>date>=state.today&&date<shiftDate(state.today,count())?state.today:shiftDate(date,compact.matches?-1:-2);
  let index=0,first=startFor(steps[0].date);
  const validDay=day=>/^\d{4}-\d{2}-\d{2}$/.test(day);
  const validTime=time=>/^\d\d:\d\d$/.test(time);
  const ready=s=>validDay(s.date)&&validTime(s.start)&&validTime(s.end)&&s.start<s.end;
  const minutes=time=>Number(time.slice(0,2))*60+Number(time.slice(3));
  const length=s=>validTime(s.start)&&validTime(s.end)&&s.end>s.start?minutes(s.end)-minutes(s.start):60;
  const finish=(time,duration)=>{
    const n=minutes(time)+duration;
    return n>=1440?'':String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
  };
  const single=()=>people.some(p=>p.id===limit.value);
  const worker=id=>people.find(p=>p.id===id);
  function draft(s,i){
    return {...s,person:worker(s.worker),number:i+1,from:visitStamp(s.date,s.start),until:visitStamp(s.date,s.end)};
  }
  function issue(s,events){
    if(!ready(s))return '作業日と開始・終了時刻を確認してください。';
    if(!worker(s.worker))return '担当職人を選んでください。';
    const from=visitStamp(s.date,s.start),until=visitStamp(s.date,s.end);
    if(until>due)return '納品予約の日時までに作業を終えてください。';
    const clash=events.find(e=>e.person?.id===s.worker&&from<e.until&&until>e.from);
    if(!clash)return '';
    const name=clash.number?'工程'+clash.number+' '+clash.title:clash.job?.title||clash.title;
    return staffName(s.worker)+'は'+clash.start+'–'+clash.end+'に「'+name+'」の予定があります。';
  }
  function details(s,i,warning){
    const title=s.title.trim()||'工程名を入力';
    const date=validDay(s.date)?md(s.date):'日付未定';
    const range=(s.start||'--:--')+'–'+(s.end||'--:--');
    return `<button type="button" class="craft-step${warning?' needs-fix':''}" data-step="${i}" aria-pressed="${index===i}" title="${esc(warning||title)}">
      ${original?'':`<span class="craft-count">${i+1}</span>`}<span class="craft-caption"><strong>${esc(title)}</strong>
      <span>${date} <span>${range}</span></span></span><span class="craft-person">${esc(staffName(s.worker))}${warning?'<small>要確認</small>':''}</span>
    </button>`;
  }
  function draw(s,events){
    const days=Array.from({length:count()},(_,i)=>shiftDate(first,i));
    const duration=length(s);
    const visible=events.filter(e=>!e.person||limit.value==='all'||
      (limit.value==='craft'?worker(e.person.id)||e.job:e.person.id===limit.value));
    const times=[...visible,s].map(e=>({date:e.date,time:e.start}));
    function cell(date,time){
      const next={...s,date,start:time,end:finish(time,duration)};
      const reason=issue(next,events);
      const stamp=visitStamp(date,time);
      const rows=visible.filter(e=>e.from<=stamp&&stamp<e.until);
      const selected=s.date===date&&s.start===time;
      const span=ready(s)&&date===s.date&&s.start<time&&time<s.end;
      const mark=selected?(original?'選択中':'工程'+(index+1))+'　'+s.start:span?'～'+s.end:'';
      const tag=mark?`<span class="visit-pick">${mark}</span>`:'';
      const labels=rows.map(e=>e.number?`<span class="visit-event draft-event">${e.number}　${esc(e.title||'仮工程')} <span>${esc(e.person?.name)}</span></span>`:
        calendarEventTag(e,{time},e.job?.title||e.title)).join('');
      const hint=md(date)+' '+time+'　'+(reason||staffName(s.worker)+'で'+next.end+'まで')+
        rows.map(e=>'　'+e.start+'–'+e.end+' '+(e.job?.title||e.title)+' '+(e.person?.name||'担当未確認')).join('');
      return `<td><button type="button" class="visit-slot${selected?' is-picked':''}${span?' craft-span':''}"
        data-craft-date="${date}" data-craft-time="${time}" aria-pressed="${selected}" title="${esc(hint)}" aria-label="${esc(hint)}" ${reason?'disabled':''}>
        ${tag}${labels}${!mark&&!labels?`<span class="visit-plus">${reason?'–':'＋'}</span>`:''}</button></td>`;
    }
    drawAtelierGrid(form,days,s.date,times,cell);
  }
  function update(reveal=true){
    const s=steps[index];
    const drafts=steps.map(draft).filter(ready);
    const others=i=>saved.concat(drafts.filter(e=>e.number!==i+1));
    const events=others(index);
    const warnings=steps.map((step,i)=>issue(step,others(i))||
      (!step.title.trim()||/[<>\p{Cc}]/u.test(step.title)?'工程名を確認してください。':''));
    const warning=warnings[index];
    const late=!d?.date&&d?.ready&&s.date>d.ready&&!original?.done;
    const invalid=warnings.filter(Boolean).length;
    if(reveal&&validDay(s.date)&&(s.date<first||s.date>=shiftDate(first,count())))first=startFor(s.date);
    const oldScroll=list.scrollTop,oldLeft=list.scrollLeft;
    list.innerHTML=steps.map((step,i)=>details(step,i,warnings[i])).join('');
    list.scrollTop=oldScroll;
    list.scrollLeft=oldLeft;
    if(!original){
      $('[data-action="add-step"]',form).disabled=steps.length>=50;
      $('[data-action="remove-step"]',form).disabled=steps.length===1;
    }
    $('#craft-number',form).textContent=original?'登録内容を変更':'工程 '+(index+1)+' を編集';
    const field=el.namedItem('worker');
    field.innerHTML=(worker(s.worker)?'':'<option value="">職人を選択</option>')+people.map(p=>{
      const blocked=ready(s)&&events.some(e=>e.person?.id===p.id&&visitStamp(s.date,s.start)<e.until&&visitStamp(s.date,s.end)>e.from);
      return opt(p.id,p.name+(blocked?'　予定あり':''),s.worker);
    }).join('');
    const unknown=ready(s)&&events.some(e=>!e.person&&visitStamp(s.date,s.start)<e.until&&visitStamp(s.date,s.end)>e.from);
    $('#craft-check',form).textContent=warning||(late?'お渡し可能日を過ぎています':unknown?'担当未確認の予定あり':staffName(s.worker)+'　'+length(s)+'分確保できます');
    $('#craft-memo',form).textContent=warning?'入力内容を変更してください。':late?'納品連絡で日程を確認してください。':unknown?'予定のメモを確認してください。':'共有カレンダーのメモ　'+sharedEvents.memo(staffName(s.worker));
    $('.visit-selection',form).classList.toggle('has-warning',!!warning||unknown||!!late);
    $('#craft-hint',form).textContent='職人名を選ぶとこの工程の担当が変わります。枠を選ぶと作業時間（'+length(s)+'分）を保って移動します。';
    const submit=$('button.primary',form);
    submit.disabled=invalid>0;
    submit.innerHTML=(invalid?'要確認の工程　'+invalid+'件':original?'変更を保存':steps.length+'工程を登録')+icon('arrow');
    $('#dialog-error').textContent='';
    draw(s,events);
  }
  function select(i,focus=false){
    index=i;
    const s=steps[i];
    for(const key of ['title','date','start','end'])el.namedItem(key).value=s[key];
    if(single())limit.value=worker(s.worker)?s.worker:'craft';
    update();
    const selected=$('[aria-pressed=true]',list);
    if(focus){
      selected.focus({preventScroll:true});
      selected.scrollIntoView({block:'nearest',inline:'nearest'});
    }
  }
  function syncField(e){
    const input=e.target;
    if(!input.name)return;
    steps[index][input.name]=input.value;
    if(input.name==='worker'&&single())limit.value=input.value;
    update(input.name!=='title');
  }
  form.addEventListener('input',e=>{if(e.target.matches('input'))syncField(e);});
  form.addEventListener('change',e=>{
    if(e.target===limit){
      if(single())steps[index].worker=limit.value;
      update(false);
    }else if(e.target.name==='worker')syncField(e);
  });
  form.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if(!button||button.disabled||busy)return;
    const data=button.dataset;
    if('period' in data){
      first=+data.period?shiftDate(first,count()*+data.period):state.today;
      return update(false);
    }
    if('step' in data)return select(+data.step,true);
    if(data.action==='add-step'&&steps.length<50){
      const last=steps.at(-1);
      steps.push({...last,title:'',date:shiftDate(validDay(last.date)?last.date:state.today,1)});
      select(steps.length-1,true);
      return el.namedItem('title').focus();
    }
    if(data.action==='remove-step'&&steps.length>1){
      steps.splice(index,1);
      return select(Math.min(index,steps.length-1),true);
    }
    if(data.craftDate){
      const s=steps[index];
      Object.assign(s,{date:data.craftDate,start:data.craftTime,end:finish(data.craftTime,length(s))});
      select(index);
      $('.is-picked',grid)?.focus({preventScroll:true});
    }
  });
  form.addEventListener('submit',e=>{
    e.preventDefault();
    e.stopPropagation();
    if(busy||$('button.primary',form).disabled)return;
    const {id,version}=target;
    if(original)return change({action:'editJob',id,version,...steps[0]},'制作予定を更新しました',()=>{
      if(page==='jobs'&&weekStart)weekStart=startFor(steps[0].date);
      if(page==='jobs'&&keyword&&keyword!==steps[0].worker)keyword='';
      if(page==='jobs'&&filter==='本日'&&steps[0].date!==state.today)filter='';
    });
    return change({action:'planJobs',id,version,jobs:steps},'生産管理に'+steps.length+'工程を登録しました（デモ）',()=>{
      if(page==='bookings'&&!desk.sheet)return;
      page='jobs';orderId=id;filter=keyword='';
      if(weekStart)weekStart=startFor(steps[0].date);
      window.scrollTo(0,0);
    });
  });
  compact.onchange=()=>{
    if(!form.isConnected)return;
    first=startFor(validDay(steps[index].date)?steps[index].date:state.today);
    update();
  };
  modal.addEventListener('close',()=>{compact.onchange=null;},{once:true});
  select(0);
}

'use strict';
// One local delivery conversation per order, keyed by reservation ID, never by name.
const deliveryRows=()=>state.deliveries||[];
const deliveryFor=id=>deliveryRows().find(x=>x.id===id);
const dueNow=d=>d.status==='要返信'||d.status==='連絡待ち';
const handovers=()=>deliveryRows().filter(d=>d.status==='納品予約確定'&&d.date===state.today);
const servicePeople=()=>state.users.filter(u=>u.role!=='職人'&&u.status!=='停止中');
const stageOrder=['要返信','連絡待ち','納期未確定','返信待ち','納品予約確定','納品完了'];
const mailTag=s=>`<span class="badge ${{要返信:'adjust',連絡待ち:'new',返信待ち:'order',納品予約確定:'confirmed',納品完了:'confirmed'}[s]||''}">${s}</span>`;
const mailLink=(id,label)=>`<button class="more" data-thread="${id}">${label} ${icon('arrow')}</button>`;
function inboxSummary(){
  const list=deliveryRows().filter(dueNow);
  return `<section class="panel mail-summary">${panelTitle(pages.inbox,'inbox','一覧を見る')}
    ${list.slice(0,3).map(d=>`<button class="row mail-task" data-thread="${d.id}"><span><strong>${esc(booking(d.id).name)} 様</strong>
      <small>${esc(staffName(d.owner))} 担当</small></span><span>${d.status==='要返信'?'来店希望の確認':'お渡し可能日のご案内'}</span>${mailTag(d.status)}${icon('right')}</button>`).join('')||empty('返信・ご案内が必要な案件はありません')}</section>`;
}
function handoverRow(d){
  return `<button class="row book" data-thread="${d.id}"><span><strong>${esc(booking(d.id).name)} 様</strong><small>${d.id}</small></span>
    <span>納品<small>${esc(booking(d.id).item)}</small></span><span class="date">${md(d.date)} ${d.time}<small>担当　${esc(staffName(d.host))}</small></span>
    ${mailTag('納品予約確定')} ${icon('right')}</button>`;
}
function inbox(){
  const list=deliveryRows().filter(d=>{
    const b=booking(d.id);
    const ok=filter==='要対応'?dueNow(d):filter==='自分の担当'?d.owner===user:filter==='予約確定'?d.status==='納品予約確定':
      !filter||filter==='すべて'||filter===d.status;
    return ok&&match(b.name,d.id,b.email,staffName(d.owner));
  }).sort((a,b)=>stageOrder.indexOf(a.status)-stageOrder.indexOf(b.status));
  const current=list.find(d=>d.id===orderId)||list[0];
  const filters=['すべて','要対応','返信待ち','予約確定','自分の担当'];
  const item=d=>{
    const b=booking(d.id);
    const next= d.date?`${md(d.date)} ${d.time}　${staffName(d.host)}`:
      d.status==='要返信'?`来店希望　${d.choices.length}件`:
      d.status==='返信待ち'?'お客様からの返信待ち':
      d.ready?`${md(d.ready)} からお渡し可`:d.estimate||'納期を確認';
    return `<button class="thread-row" data-thread="${d.id}" aria-pressed="${current===d}">
      <span><strong>${esc(b.name)} 様</strong>${mailTag(d.status)}</span>
      <small>${esc(b.item)}　／　${esc(staffName(d.owner))}</small><small>${esc(next)}</small></button>`;
  };
  return title('PICKUP ARRANGEMENTS',pages.inbox,`<span class="inbox-from">${icon('mail')} renri 代表アドレス</span>`)+
    `<div class="panel inbox-tools"><div class="toolbar">${options(filters,'filter',filter||'すべて')}${search('お名前・担当・ID')}</div></div>
      <div class="panel mailbox ${current&&orderId===current.id?'thread-open':''}">
      <div class="threads">${list.map(item).join('')||empty('該当する案件はありません')}</div>
      <div class="mail-detail">${current?threadView(current):empty('検索条件を変更してください')}</div></div>
      <p class="note">架空の予約とメールで試せます。代表アドレスや Google カレンダーへの接続、実際の送受信は行いません。</p>`;
}
function contactNotice(b){
  const s=b.survey;
  if(!s||(s.name===b.name&&(!s.email||s.email===b.email)))return '';
  return `<p class="notice contact-notice">予約時と来店アンケートで氏名またはメールが異なります。この試作では予約時の宛先を使います。</p>`;
}
function threadView(d){
  const b=booking(d.id),jobs=state.jobs.filter(j=>j.bookingId===d.id);
  const history=d.messages.map(m=>`<article class="message ${m.incoming?'in':'out'}">
    <div class="message-head"><span>${m.incoming?'受信　'+esc(b.name)+' 様':'送信　renri 代表　／　'+esc(m.by)}</span><time>${esc(m.at)}</time></div>
    <p>${esc(m.body)}</p></article>`).join('');
  const canEdit=['納期未確定','連絡待ち'].includes(d.status);
  const done=jobs.filter(j=>j.done).length;
  return `<button class="back-threads more" data-mail-back>← 案件一覧へ</button>
    <div class="mail-top"><div><div class="eyebrow">${b.id}　/　${esc(b.item)}</div>
    <h2>${esc(b.name)} 様　${mailTag(d.status)}</h2><small>${esc(b.email)}</small></div>
    <button class="more" data-booking="${b.id}">受付の詳細 ${icon('right')}</button></div>
    ${contactNotice(b)}
    <div class="mail-facts"><div>連絡担当<strong>${esc(staffName(d.owner))}
    ${d.status!=='納品完了'?`<button class="more" data-mail-edit="assignDelivery" data-id="${d.id}">変更</button>`:''}</strong></div>
    <div>納期の目安<strong>${esc(d.estimate||'未入力')}</strong></div>
    <div>お渡し可能日<strong>${d.ready?md(d.ready)+'〜':'未確定'}
    ${d.ready&&canEdit?`<button class="more" data-mail-edit="setReady" data-id="${d.id}">変更</button>`:''}</strong></div></div>
    ${jobs.length?mailNext(d,jobs.length-done):`<section class="mail-next"><span>制作工程が未登録です。</span><button class="primary" data-order="${d.id}">工程を登録 ${icon('arrow')}</button></section>`}
    <div class="thread-heading"><h3>メール履歴　${d.messages.length}通</h3><small>制作工程　${done} / ${jobs.length} 完了</small></div>
    <div class="correspondence">${history||empty('ご案内を送ると、ここに履歴が残ります')}</div>`;
}
function mailNext(d,left){
  const edit=(a,label)=>`<button class="primary" data-mail-edit="${a}" data-id="${d.id}">${label}${icon('arrow')}</button>`;
  const run=(a,label)=>`<button class="outline" data-mail-action="${a}" data-id="${d.id}" data-version="${d.version}">${label}</button>`;
  let step,action;
  switch(d.status){
    case '納期未確定':
      step='制作予定を確認し、お渡し可能日を決めます。';
      action=edit('setReady','お渡し可能日を設定');break;
    case '連絡待ち':
      step='お渡しできる日を伝え、来店希望を伺います。';
      action=edit('notifyDelivery','ご案内を作成');break;
    case '返信待ち':
      step='来店希望の返信を待っています。';
      action=run('receiveDelivery','返信を受信する（デモ）');break;
    case '要返信':
      step='ご希望の日時と接客担当の予定を照合します。';
      action=edit('confirmDelivery','希望日時を確認');break;
    default:
      step=`${jpDate(d.date)} ${d.time}　納品担当　${esc(staffName(d.host))}`;
      action=d.status==='納品完了'?'お渡し済み':left?`<button class="more" data-for-order="${d.id}">制作中　残り${left}工程 ${icon('right')}</button>`:run('completeDelivery','お渡し完了を記録');
  }
  return `<section class="mail-next"><span>${step}</span>${action}</section>`;
}
function openThread(id){
  if(!deliveryFor(id))return;
  if(page!=='inbox'){filter=keyword='';}
  modal.close();$('#toast').hidden=true;weekStart='';page='inbox';orderId=id;render();window.scrollTo(0,0);
}
function mailAction(action,id,version,fields={}){
  const messages={
    assignDelivery:'連絡担当を変更しました',setReady:'お渡し可能日を設定しました',
    notifyDelivery:'ご案内を送信しました（デモ）',receiveDelivery:'来店希望を受け取りました（デモ）',
    confirmDelivery:'納品予約を確定しました（デモ）',reaskDelivery:'再調整のお願いを記録しました（デモ）',
    completeDelivery:'お渡し完了を記録しました'
  };
  return change({action,id,version,...fields},messages[action],()=>{
    filter=keyword='';page='inbox';orderId=id;window.scrollTo(0,0);
  });
}
function mailComposer(action,id){
  const d=deliveryFor(id),b=booking(id);
  const jobs=state.jobs.filter(j=>j.bookingId===id);
  const last=jobs.map(j=>j.date).sort().at(-1)||state.today;
  const start=last<state.today?state.today:shiftDate(last,1);
  const intro=`<p class="note">差出人　renri 代表アドレス　／　操作　${esc(me().name)}<br>宛先　${esc(b.name)} 様　${esc(b.email)}</p>${contactNotice(b)}`;
  const submit=label=>`<div class="buttons"><button type="button" data-action="close" class="outline">キャンセル</button><button type="submit" class="primary">${label}</button></div>`;
  let heading,body;
  if(action==='assignDelivery'){
    heading='連絡担当の変更';
    body=`<label>担当者<select name="owner" required>${servicePeople().map(u=>opt(u.id,u.name+'　'+u.role,d.owner)).join('')}</select></label>
      <p class="note">代表アドレスは変わりません。担当の変更を履歴に記録し、これまでのメールを引き継ぎます。</p>${submit('担当を変更')}`;
  }else if(action==='setReady'){
    heading='お渡し可能日の設定';
    body=`<p class="notice">最終工程の予定　${jpDate(last)}</p>
      <label>お伝えした納期の目安<input name="estimate" maxlength="80" value="${esc(d.estimate)}" placeholder="例　1月中旬ごろ"></label>
      <label>お渡し可能日<input type="date" name="ready" value="${d.ready||start}" required></label>
      <p class="note">保存後、メールの内容を確認してからご案内します。</p>${submit('日付を保存')}`;
  }else if(action==='confirmDelivery'){
    return openVisitCalendar(b,d);
  }else{
    const request=action==='reaskDelivery';
    heading=request?'別の候補日のお願い':'お渡し日のご案内';
    const content=request?
      'ご希望の日時をお知らせいただき、ありがとうございます。あいにく、ご希望の枠でのご案内が難しい状況です。恐れ入りますが、ほかにご都合のよい日時をお知らせいただけますでしょうか。':
      `ご注文いただいた${b.item}は、${jpDate(d.ready)}からお渡しできる予定です。\nご来店のご希望日時を、可能でしたら第3希望までお知らせいただけますでしょうか。`;
    body=intro+`<label>メール本文<textarea name="body" maxlength="4000" rows="9" required>${esc(b.name)} 様\n\n${esc(content)}\n\nお返事をお待ちしております。\nrenri　${me().id==='a1'?'横浜アトリエ':esc(me().name)}</textarea></label>
      ${submit('代表アドレスから送信（デモ）')}`;
  }
  show(id+'　／　'+b.name+' 様',heading,`<form class="mail-form" id="delivery-form" data-action="${action}" data-id="${id}" data-version="${d.version}">${body}</form>`);
}
function submitMailForm(form,values){
  const {action,id,version}=form.dataset;
  if(action==='confirmDelivery'){
    const choice=deliveryFor(id).choices[values.choice];
    if(!choice||!values.host)return;
    values={date:choice.date,time:choice.time,host:values.host,body:$('#confirm-copy').textContent};
  }
  return mailAction(action,id,+version,values);
}
function mailSearch(){
  orderId='';
  const updated=document.createElement('div');
  updated.innerHTML=inbox();
  $('.mailbox').replaceWith($('.mailbox',updated));
}

'use strict';

// Both routes share one reservation ID. The consultation sheets are views
// of confirmed bookings, so a later contract cannot duplicate a listing.
const recordSheets = {
  list:{name:'予約確定リスト',columns:['予約者','相談内容','来店日時','接客担当','状況'],hint:'相談予約の確定時に自動で追加します。成約後も一覧に残ります。'},
  memo:{name:'相談予約メモ',columns:['予約者','相談内容','来店日時','接客メモ',''],hint:'相談予約から転記した情報に、当日の準備や打ち合わせ内容を書き足せます。'},
  survey:{name:'来店アンケート',columns:['お客様','予約内容','来店日時','ご希望','回答状況'],hint:'どちらの予約も対象です。回答を予約IDに紐づけ、成約時にお客様情報を参照します。'},
  production:{name:'生産管理表',columns:['お客様','商品・本数','素材・サイズ','納期の目安','制作工程'],hint:'成約した注文を1予約につき1行で表示します。お客様情報は来店アンケートの回答が反映されます。'}
};
const sheetKey=()=>Object.hasOwn(recordSheets,desk.sheet)?desk.sheet:'list';
const jobsFor=id=>state.jobs.filter(j=>j.bookingId===id);
function sampleButtons(){
  return `<div class="record-actions">
    <button class="outline" data-action="ingest" data-route="相談">${icon('mail')}相談予約を試す</button>
    <button class="outline" data-action="ingest" data-route="手作り制作">${icon('mail')}手作り制作予約を試す</button>
  </div>`;
}
function records(){
  const sheet=sheetKey();
  return title('RESERVATIONS & CUSTOMERS','帳票一覧',`<button class="outline" data-sheet="close">← 予約・顧客に戻る</button>`)+`
    <section class="panel record-panel">
      <div class="toolbar">
        <div class="options sheet-tabs">${Object.entries(recordSheets).map(([k,v])=>
          `<button data-sheet="${k}" aria-pressed="${sheet===k}">${v.name} <span>${rowsFor(k).length}</span></button>`).join('')}</div>
        ${search('お名前・予約ID')}
      </div>
      <div class="sheet-hint"><span class="badge">仮設定</span><span>${recordSheets[sheet].hint}</span></div>
      <div id="results">${recordList()}</div>
    </section>
    <p class="note">帳票の項目とレイアウトは仮設定です。各行から該当する受付の情報を確認できます。</p>`;
}
function rowsFor(sheet){
  return state.bookings.filter(b=>{
    if(pending(b))return false;
    if(sheet==='production')return b.status==='成約';
    if(sheet==='survey')return true;
    return b.route==='相談';
  }).sort((a,b)=>{
    if(sheet==='production')return (b.production?.orderedAt||'').localeCompare(a.production?.orderedAt||'')||b.id.localeCompare(a.id);
    if(a.status!==b.status)return a.status==='確定'?-1:1;
    return (a.date+a.time).localeCompare(b.date+b.time);
  });
}
function recordList(){
  const sheet=sheetKey();
  const rows=rowsFor(sheet).filter(b=>match(b.id,b.name,b.survey?.name,b.survey?.partner,b.item,b.service,b.by));
  if(!rows.length)return empty('該当する記録はありません');
  return `<div class="record-grid record-head">${recordSheets[sheet].columns.map(c=>`<span>${c}</span>`).join('')}</div>`+
    rows.map(b=>recordRow(sheet,b)).join('');
}
function recordRow(sheet,b){
  const cell=(top,bottom='')=>`<span>${esc(top)}${bottom?`<small>${esc(bottom)}</small>`:''}</span>`;
  const name=['survey','production'].includes(sheet)&&b.survey?b.survey.name:b.name;
  const customer=`<span><strong>${esc(name)} 様</strong><small>${b.id}</small></span>`;
  const common=customer+cell(b.service,b.item)+cell(md(b.date)+' '+b.time,'担当　'+(b.by||'未定'));
  const summary=(text,fallback)=>`<span class="record-excerpt">${esc(text||fallback)}</span>`;
  let contents;
  if(sheet==='production'){
    const p=b.production,jobs=jobsFor(b.id);
    const done=jobs.filter(j=>j.done).length;
    const progress=!b.survey?'アンケート要確認':jobs.length?done===jobs.length?'完了':done+' / '+jobs.length+' 完了':'工程未登録';
    contents=customer+cell(b.item+'　'+p.quantity+'本',b.service)+cell(p.material||'素材未定',p.size||'サイズ未定')+
      cell(p.estimate||'未定','成約 '+md(p.orderedAt))+
      `<span class="badge ${!jobs.length||!b.survey?'new':done===jobs.length?'confirmed':'order'}">${progress}</span>`;
  }else if(sheet==='survey'){
    contents=common+summary(b.survey?.request,'—')+`<span class="badge ${b.survey?'confirmed':'new'}">${b.survey?'回答済み':'未回答'}</span>`;
  }else if(sheet==='memo'){
    contents=common+summary(b.memo?.note,'予約情報を転記済み')+`<span class="more">メモを開く</span>`;
  }else{
    contents=customer+cell(b.service,b.item)+`<span>${md(b.date)} ${b.time}<small class="compact-staff">担当　${esc(b.by||'未定')}</small></span>`+cell(b.by||'未定')+badge(b.status);
  }
  return `<button class="row record-grid sheet-${sheet}" data-${sheet==='list'?'booking':sheet}="${b.id}">${contents}${icon('right')}</button>`;
}


function visitSummary(b){
  return `<div class="detail visit-summary">
    <span>予約者</span><span>${esc(b.name)} 様　／　${esc(b.email)}</span>
    <span>予約内容</span><span>${esc(b.service)}　／　${esc(b.item)}</span>
    <span>来店日時</span><span>${jpDate(b.date)} ${b.time}　担当　${esc(b.by)}</span>
  </div>`;
}
function showMemo(id){
  const b=booking(id);
  show('相談予約　/　'+id+'　・　仮帳票','相談予約メモ',
    `<div class="preview"><div class="eyebrow">予約から自動記入</div>${visitSummary(b)}</div>
    <form class="record-form" id="memo-form" data-id="${id}" data-version="${b.version}">
      <label>接客メモ<textarea rows="5" maxlength="2000" name="note" placeholder="準備するサンプルや、打ち合わせで決まったこと">${esc(b.memo.note)}</textarea></label>
      <div class="buttons"><button type="submit" class="outline" value="save">メモを保存</button>
      <button type="submit" class="primary" value="next">保存して来店アンケートへ ${icon('arrow')}</button></div>
    </form>`);
}
function showSurvey(id){
  const b=booking(id), s=b.survey||{name:b.name,email:b.email};
  const ordered=b.status==='成約';
  const activeOrder=$('#contract-form');
  const draft=activeOrder?.dataset.id===id?Object.fromEntries(new FormData(activeOrder)):null;
  show(b.route+'予約　/　'+id+'　・　仮帳票','来店アンケート',
    `${visitSummary(b)}
    <div class="notice">${b.survey?ordered?'回答の変更は生産管理表にも反映されます。':'回答済みです。内容を確認してから成約登録へ進めます。':
      '未回答です。予約時の氏名とメールを仮入力しています。来店時の回答に合わせて修正してください。'}</div>
    <form class="record-form" id="survey-form" data-id="${id}" data-version="${b.version}">
      <div class="record-pair">
        <label>お名前（必須）<input name="name" required maxlength="80" value="${esc(s.name)}"></label>
        <label>お連れ様のお名前<input name="partner" maxlength="80" value="${esc(s.partner)}"></label>
        <label>メールアドレス<input name="email" type="email" maxlength="254" value="${esc(s.email)}"></label>
        <label>電話番号<input name="phone" type="tel" maxlength="40" value="${esc(s.phone)}"></label>
      </div>
      <label>ご希望・ご相談内容<textarea rows="3" name="request" maxlength="2000" placeholder="ご希望の素材やデザインなど">${esc(s.request)}</textarea></label>
      <small>この試作では架空のお客様情報でお試しください。</small>
      <div class="buttons">
        ${draft?'<button class="outline" type="button" data-action="back-to-contract">変更せず戻る</button>':'<button class="outline" type="submit" value="save">回答を保存</button>'}
        <button class="primary" type="submit" value="next">保存して${ordered?'生産管理表へ':draft?'成約入力に戻る':'成約入力へ'} ${icon('arrow')}</button></div>
    </form>`);
  // Retain unsaved specifications only while reviewing this survey.
  $('#survey-form').contractDraft=draft;
}
function surveyPreview(b){
  const s=b.survey;
  if(!s)return `<div class="notice">アンケート要確認　<button class="more" data-survey="${b.id}">回答を登録 ${icon('right')}</button></div>`;
  return `<div class="preview">
    <div class="record-subhead"><span class="eyebrow">来店アンケートから参照</span>
      <button class="more" data-survey="${b.id}">回答を編集 ${icon('right')}</button></div>
    <div class="detail visit-summary"><span>お客様</span><span>${esc(s.name)} 様${s.partner?'　／　'+esc(s.partner)+' 様':''}</span>
      <span>連絡先</span><span>${esc([s.email,s.phone].filter(Boolean).join('　／　')||'未記入')}</span>
      <span>ご希望</span><span class="record-text">${esc(s.request||'未記入')}</span></div>
  </div>`;
}
function showContract(id,draft){
  const b=booking(id);
  show(b.service+'　/　'+id+'　・　仮帳票','成約登録　／　'+b.item,
    `${surveyPreview(b)}
    <form class="record-form" id="contract-form" data-id="${id}" data-version="${b.version}">
      <div class="record-pair">
        <label>本数<select name="quantity">${[1,2].map(n=>opt(n,n+'本',b.item==='結婚指輪'?2:1)).join('')}</select></label>
        <label>素材<input maxlength="80" name="material" placeholder="例　Pt950"></label>
        <label>サイズ<input maxlength="80" name="size" placeholder="例　9号・15号"></label>
        <label>お伝えした納期の目安<input maxlength="80" name="estimate" placeholder="例　1月中旬ごろ"></label>
      </div>
      <label>制作仕様<textarea rows="3" maxlength="2000" name="spec" placeholder="形状、幅、石、仕上げなど（職人にも表示）"></textarea></label>
      <small>成約を登録すると、生産管理表に自動記入します。工程と担当職人は後から決められます。</small>
      <div class="buttons"><button class="outline" type="button" data-action="close">今回は見送る</button>
        <button type="submit" class="primary">成約を登録 ${icon('arrow')}</button></div>
    </form>`);
  if(draft){
    const form=$('#contract-form');
    for(const [key,value] of Object.entries(draft))form.elements.namedItem(key).value=value;
  }
}

function productionSummary(b){
  const p=b.production;
  if(!p)return '';
  return `<div class="notice record-text">制作内容　${esc([p.quantity+'本',p.material,p.size].filter(Boolean).join('　／　'))}${p.spec?'<br>'+esc(p.spec):''}</div>`;
}
function planButton(id){
  return jobsFor(id).length?
    `<button class="primary" data-for-order="${id}">制作工程を見る ${icon('arrow')}</button>`:
    `<button class="primary" data-order="${id}">工程を登録 ${icon('arrow')}</button>`;
}
function unplannedOrders(){
  if(artisan())return '';
  const waiting=rowsFor('production').filter(b=>(!orderId||orderId===b.id)&&!jobsFor(b.id).length);
  if(!waiting.length)return '';
  return `<div class="notice"><span class="badge new">工程未登録　${waiting.length}件</span>${waiting.map(b=>
    `<button class="more awaiting-plan" data-order="${b.id}">${icon('bookings')} ${b.id}　${esc(b.survey?.name||b.name)} 様　工程を登録 ${icon('right')}</button>`).join('')}</div>`;
}
function showProduction(id){
  const b=booking(id),p=b.production,d=deliveryFor(id);
  show('生産管理表　/　'+id+'　・　仮帳票',b.item+'　／　'+b.service,
    `${surveyPreview(b)}
    <div class="detail">
      <span>成約日</span><span>${jpDate(p.orderedAt)}　${esc(p.orderedBy)}</span>
      <span>素材・本数</span><span>${esc(p.material||'素材未定')}　／　${p.quantity}本</span>
      <span>サイズ</span><span>${esc(p.size||'未定')}</span>
      <span>制作仕様</span><span class="record-text">${esc(p.spec||'未記入')}</span>
      <span>納期の目安</span><span>${esc(p.estimate||'未定')}</span>
    </div>
    ${d?`<div class="notice">納品　${mailTag(d.status)}　${mailLink(id,'納品連絡を開く')}</div>`:''}
    <div class="buttons"><button class="outline" data-booking="${id}">受付の詳細</button>${planButton(id)}</div>`);
}
function saveRecord(form,id,version,values,step){
  if(form==='memo-form'){
    if(step==='next'&&booking(id).memo.note===values.note)return showSurvey(id);
    return change({action:'saveMemo',id,version,note:values.note},'相談予約メモを保存しました',()=>{
      if(step==='next')showSurvey(id);
    });
  }
  if(form==='survey-form'){
    const draft=$('#survey-form').contractDraft;
    const next=()=>booking(id).status==='成約'?showProduction(id):showContract(id,draft);
    const existing=booking(id).survey;
    if(step==='next'&&existing&&Object.keys(values).every(k=>values[k]===existing[k]))return next();
    return change({action:'saveSurvey',id,version,survey:values},'来店アンケートを保存しました',()=>{
      if(step==='next')next();
    });
  }
  return change({action:'contract',id,version,production:{...values,quantity:Number(values.quantity)}},
    '生産管理表に記入しました',()=>{
      if(desk.sheet||page!=='bookings')openCase(id);
    });
}

'use strict';

// One working selection across the intake, visit and production stages.
// Customer identity is independent of the state of each request.
let desk;
const caseScopes=['受付一覧','確認待ち','本日の来店','納品予約','登録顧客'];
const caseStatuses=['すべて','予約申込み','日程調整中','予約確定','成約','納品済'];
function initDesk(scope='',id='',sheet=''){
  scope=({本日:'本日の来店',納品:'納品予約'})[scope]||scope;
  desk={scope:caseScopes.includes(scope)?scope:'受付一覧',active:id||'',open:!!id,
    sheet:Object.hasOwn(recordSheets,sheet)?sheet:'',savedSearch:'',scroll:0};
}
initDesk();
function switchSheet(sheet){
  if(page!=='bookings'){
    navigate('bookings');
  }
  if(sheet==='close'){
    desk.sheet='';
    keyword=desk.savedSearch;
  }else if(Object.hasOwn(recordSheets,sheet)){
    if(!desk.sheet){
      desk.savedSearch=keyword;
      desk.scroll=$('#case-list')?.scrollTop||0;
      keyword='';
    }
    desk.sheet=sheet;
  }
  render();
  window.scrollTo(0,0);
}
const caseStatus=b=>deliveryFor(b.id)?.status==='納品完了'?'納品済':
  b.status==='未確定'?'予約申込み':b.status==='確定'?'予約確定':b.status;
function caseBadge(b){
  const status=caseStatus(b);
  const tone={'予約申込み':'new','日程調整中':'adjust','予約確定':'confirmed','成約':'order','納品済':'confirmed'};
  return `<span class="badge ${tone[status]||''}">${esc(status)}</span>`;
}
const contactVisits=b=>state.bookings.filter(other=>other.contactId===b.contactId);
const isHandover=b=>deliveryFor(b.id)?.status==='納品予約確定';
const isHandoverToday=b=>isHandover(b)&&deliveryFor(b.id).date===state.today;
function listScope(b){
  switch(desk.scope){
    case '登録顧客':return !!b.customerId;
    case '本日の来店':return todayVisit(b)||isHandoverToday(b);
    case '納品予約':return isHandover(b);
    case '確認待ち':return pending(b);
    default:return true;
  }
}
function matchesCase(b){
  return match(b.id,b.name,b.email,b.customerId,b.survey?.name,b.survey?.partner,b.survey?.email,b.survey?.phone,
    b.service,b.item,b.by,b.memo?.note,b.survey?.request,deliveryFor(b.id)?.host&&staffName(deliveryFor(b.id).host));
}
function caseRows(){
  let rows=state.bookings.filter(b=>listScope(b)&&matchesCase(b));
  if(desk.scope==='本日の来店'||desk.scope==='納品予約'){
    const when=b=>isHandover(b)?deliveryFor(b.id):b;
    rows.sort((a,b)=>(when(a).date+when(a).time).localeCompare(when(b).date+when(b).time));
  }
  if(desk.scope==='登録顧客'){
    const groups=new Map();
    for(const b of rows){
      if(!groups.has(b.customerId)||desk.active===b.id)groups.set(b.customerId,b);
    }
    rows=[...groups.values()];
  }
  return rows;
}
const caseMatch=b=>!filter||filter==='すべて'||caseStatus(b)===filter;
function focusCase(id){
  const b=booking(id);
  if(!b)return;
  desk.active=id;desk.open=true;
  // Keep an item on screen after a change even if it left the current queue.
  if(!listScope(b))desk.scope='受付一覧';
  if(!caseMatch(b))filter='';
  if(!matchesCase(b))keyword='';
}
function openCase(id){
  if(artisan()||!booking(id))return;
  if(page!=='bookings')return navigate('bookings','',id);
  modal.close();
  if(desk.sheet){desk.sheet='';keyword=desk.savedSearch;}
  focusCase(id);
  render();
  if(matchMedia('(max-width: 760px)').matches)window.scrollTo(0,0);
  else if($('.case-work').getBoundingClientRect().top<0)$('.case-work').scrollIntoView({block:'start'});
}
function backToList(){
  desk.open=false;
  render();
  window.scrollTo(0,0);
}
function filterCases(status){
  filter=status==='すべて'?'':status;
  desk.active='';desk.open=false;desk.scroll=0;
  render();
}
function setScope(value){
  desk.scope=value;
  filterCases('すべて');
}
function restoreDeskScroll(top){
  const el=$('#case-list');
  if(!el)return;
  el.scrollTop=top||desk.scroll;
  const current=$('[aria-current="true"]',el);
  if(current&&el.clientHeight){
    const bounds=el.getBoundingClientRect(),row=current.getBoundingClientRect();
    if(row.top<bounds.top||row.bottom>bounds.bottom){
      const previous=current.previousElementSibling;
      const start=previous&&el.clientHeight>row.height*2?previous:current;
      el.scrollTop+=start.getBoundingClientRect().top-bounds.top;
    }
  }
  desk.scroll=el.scrollTop;
}
function searchCases(){
  if(desk.sheet){$('#results').innerHTML=recordList();return;}
  desk.active='';desk.open=false;desk.scroll=0;
  const rows=caseRows();
  $('#case-filters').innerHTML=caseFilters(rows);
  $('#case-body').innerHTML=caseBody(rows);
}
function caseFilters(rows){
  if(desk.scope==='登録顧客')return `<button class="people-back" data-action="all-intakes">← 受付一覧へ</button><span class="people-count">${icon('customers')} 登録顧客　${rows.length}名</span>`;
  const choices=caseStatuses;
  return choices.map(status=>{
    const count=status==='すべて'?rows.length:rows.filter(b=>caseStatus(b)===status).length;
    return `<button data-case-status="${status}" aria-pressed="${(filter||'すべて')===status}">${status}<span>${count}</span></button>`;
  }).join('');
}
function bookings(){
  if(desk.sheet)return records();
  const rows=caseRows();
  return title('RESERVATIONS & CUSTOMERS','予約・顧客管理',`<div class="case-actions">
    <button class="more" data-sheet="list">${icon('records')}帳票一覧</button>${sampleButtons()}</div>`)+
    `<section class="panel case-panel">
      <div class="case-tools"><div id="case-filters" class="options">${caseFilters(rows)}</div>
        ${search('お名前・メール・ID')}</div>
      <div id="case-body">${caseBody(rows)}</div>
    </section>`;
}
function caseBody(rows){
  const list=rows.filter(caseMatch);
  const current=list.find(b=>b.id===desk.active)||list[0];
  if(current)desk.active=current.id;
  const people=desk.scope==='登録顧客';
  const unit=people?'名':'件';
  const label=desk.scope==='受付一覧'?'すべての受付':desk.scope;
  return `<div class="case-work ${current&&desk.open?'is-active':''}">
    <div class="case-index">
      <div class="case-list-head">
        <select id="case-scope" aria-label="一覧の切り替え">${caseScopes.map(k=>opt(k,k==='登録顧客'?'登録顧客（人別）':k,desk.scope)).join('')}</select>
        <span>${list.length}${unit}</span></div>
      <div id="case-list" aria-label="${label}">${list.map(b=>caseRow(b,b===current)).join('')||empty('該当する記録がありません')}</div>
      ${!current?'<button class="more clear-cases" data-action="clear-cases">検索と絞り込みを解除</button>':''}
    </div>
    <article class="case-detail">${current?caseDetail(current):empty('ほかの条件で検索してください')}</article>
  </div>`;
}
function caseRow(b,active){
  const handover=isHandover(b),when=handover?deliveryFor(b.id):b;
  const visits=desk.scope==='登録顧客'?contactVisits(b).length:0;
  const sub=visits?b.customerId+'　／　受付 '+visits+'件':b.service+'　／　'+b.item;
  const date=(handover?'納品　':pending(b)?'希望　':'来店　')+md(when.date)+' '+when.time;
  return `<button class="thread-row case-row" data-booking="${b.id}" aria-current="${active}">
    <span><strong>${esc(b.name)} 様</strong>${caseBadge(b)}</span>
    <small>${esc(sub)}</small><small>${date}</small>
    ${b.survey&&b.survey.name!==b.name?`<small>回答者　${esc(b.survey.name)} 様</small>`:''}
  </button>`;
}


function caseProgress(b,jobs,d){
  const finished=d?.status==='納品完了';
  const ready=jobs.length>0&&jobs.every(j=>j.done);
  const stage=pending(b)?0:b.status==='確定'?1:ready?4:jobs.length?3:2;
  return `<ol class="case-progress" aria-label="受付から納品まで">
    ${['予約申込み','予約確定','成約','制作','納品'].map((step,i)=>{
      const past=i<stage||finished;
      return `<li class="${past?'past':i===stage?'current':''}" ${i===stage?'aria-current="step"':''}>
        <span>${past?icon('check'):i+1}</span>${step}</li>`;
    }).join('')}</ol>`;
}
function caseNext(b,jobs,d){
  const action=(hint,text,key)=>`<div class="case-next">
      <div><small>次の対応</small><span>${esc(hint)}</span></div>
      <button class="primary" data-${key}="${b.id}">${text} ${icon('arrow')}</button></div>`;
  if(pending(b))return action(b.status==='日程調整中'?'候補日時を確認して予約を確定します。':'来店希望日時と担当者の予定を照合します。','日程を確認','check-date');
  if(!b.survey)return action(b.status==='成約'?'アンケートの回答を確認してください。':'ご来店時にアンケートの回答を記録します。','アンケートを記入','survey');
  if(b.status==='確定')return action('ご注文が決まったら、制作内容を登録します。','成約を登録','contract');
  if(!jobs.length)return action('生産管理表に転記済みです。職人と日時を決めます。','工程を登録','order');
  if(d?.status==='納品完了')return `<div class="record-banner">${icon('check')}お渡しが完了しました。</div>`;
  const hints={'要返信':'お客様から来店希望が届いています。','連絡待ち':'お渡し可能日をご案内します。','返信待ち':'お客様からの来店希望を待っています。',
    '納期未確定':'制作予定を確認してお渡し可能日を設定します。','納品予約確定':'納品のご来店　'+(d?.date?md(d.date)+' '+d.time:'')};
  return action(hints[d?.status]||'納品の予定を確認します。',d?.status==='要返信'?'希望日時を確認':'納品連絡へ','thread');
}
function caseDocs(b,jobs,d){
  if(pending(b))return '';
  const row=(title,summary,key,action)=>`<button class="case-doc" data-${key}="${b.id}">
    <span>${title}</span><span>${esc(summary)}</span><span class="more">${action} ${icon('right')}</span></button>`;
  const p=b.production;
  return `<section class="case-docs">
    <div class="case-subheading"><h3>接客記録</h3><small>${b.memo?'予約確定リスト・メモに転記済み':'手作り制作予約'}　／　仮帳票</small></div>
    ${b.memo?row('相談予約メモ',b.memo.note||'来店日時・予約内容を転記済み','memo',b.memo.note?'編集':'追記'):''}
    ${row('来店アンケート',b.survey?(b.survey.request||b.survey.name+' 様　回答済み'):'未回答','survey',b.survey?'確認':'記入')}
    ${p?row('生産管理表',[b.item,p.quantity+'本',p.material,p.size].filter(Boolean).join('　'),'production','詳細'):''}
    ${p?row('制作工程',jobs.length?jobs.filter(j=>j.done).length+' / '+jobs.length+' 完了':'未登録',jobs.length?'for-order':'order',jobs.length?'予定':'登録'):''}
    ${d?row('納品連絡',[d.status,d.date?md(d.date)+' '+d.time:d.estimate].filter(Boolean).join('　'),'thread','開く'):''}
  </section>`;
}
function caseHistory(b,jobs){
  const targets=new Set([b.id,...jobs.map(j=>j.id)]);
  const history=state.logs.filter(log=>targets.has(log.target));
  if(!history.some(l=>l.target===b.id&&/受け付け|受信|予約申込み受付|問い合わせ受付/.test(l.text)&&l.at.slice(0,16)===b.received)){
    history.push({at:b.received,by:'システム',text:b.service+'の予約申込みを受け付け'});
  }
  const entry=l=>{
    // The former demo logged every first contact as a customer. Preserve
    // the audit log verbatim, with the previous rule labelled on this page.
    const legacy=/顧客台帳に/.test(l.text);
    return `<li><span>${legacy?'旧試作の受付記録　':''}${esc(l.text)}</span><small>${esc(l.at.slice(0,16))}　${esc(l.by)}</small></li>`;
  };
  return `<section class="case-history"><div class="case-subheading"><h3>対応履歴</h3><small>受付番号　${b.id}</small></div>
    <ol>${history.slice(0,3).map(entry).join('')}</ol>
    ${history.length>3?`<details><summary>以前の履歴を表示（${history.length-3}件）</summary><ol>${history.slice(3).map(entry).join('')}</ol></details>`:''}
  </section>`;
}
function caseDetail(b){
  const jobs=jobsFor(b.id),d=deliveryFor(b.id),visits=contactVisits(b);
  const prior=visits.filter(v=>v.id!==b.id);
  const info=b.customerId?'顧客ID　'+b.customerId:'顧客登録前';
  const survey=b.survey;
  const changed=survey&&(survey.name!==b.name||(survey.email&&survey.email!==b.email));
  return `<div class="case-mobile-tools"><button class="more back-cases" data-action="case-list">← 一覧に戻る</button>
      <button class="more" data-action="mobile-sheets">${icon('records')}帳票一覧</button></div>
    <div class="case-top"><div><div class="eyebrow">${b.id}　／　${esc(b.service)}</div>
      <h2>${esc(b.name)} 様　${caseBadge(b)}</h2>
      <small>${changed?'予約時　':''}${esc(b.email)}${survey?.phone&&!changed?`　<span class="case-phone">${esc(survey.phone)}</span>`:''}</small></div>
      <div class="case-identity">${esc(info)}
        <small>${b.customerId?'受付履歴　'+visits.length+'件':'予約確定時に登録'}</small></div></div>
    ${changed?`<div class="survey-difference">アンケート回答者　${esc([survey.name+' 様',survey.email,survey.phone].filter(Boolean).join('　'))}</div>`:''}
    ${prior.length?`<div class="return-visits"><span>ほかの受付</span>${prior.map(v=>`<button class="more" data-booking="${v.id}">${v.id}　${esc(v.service)}　${caseStatus(v)} ${icon('right')}</button>`).join('')}</div>`:''}
    ${caseProgress(b,jobs,d)}
    <div class="case-facts"><div>${pending(b)?'来店希望':'来店日時'}<strong>${md(b.date)} ${b.time}</strong></div>
      <div>ご相談内容<strong>${esc(b.item)}</strong></div><div>接客担当<strong>${esc(b.by||'未定')}</strong></div></div>
    ${caseNext(b,jobs,d)}
    ${caseDocs(b,jobs,d)}
    ${caseHistory(b,jobs)}`;
}

'use strict';

// Work on the caller's private copy. A failed action discards the entire copy,
// including any earlier steps in the same production plan and their history.
function previewAction(db, actor, payload) {
  const { action, id, date, time } = payload;
  const { bookings, deliveries, jobs, users, links, today } = db;
  const hour = 3600000;
  const now = today + ' ' + new Date(Date.now() + 9 * hour).toISOString().slice(11, 19);
  const log = (target, text) => db.logs.unshift({ at: now, by: actor.name, target, text });
  const employee = key => users.find(u => u.id === key);
  const stamp = (day, clock) => Date.parse(day + 'T' + clock + ':00Z');
  const stage = s => s === '未確定' ? '予約申込み' : s === '確定' ? '予約確定' : s;

  function check(ok, message) {
    if (!ok) throw new Error(message);
  }
  function nextId(rows, prefix, key = 'id', base = 0) {
    const max = rows.reduce((n, row) => Math.max(n, Number(row[key]?.slice(2)) || 0), base);
    return prefix + '-' + String(max + 1).padStart(4, '0');
  }
  function original(rows) {
    check(typeof id === 'string', '対象を選択してください。');
    const row = rows.find(item => item.id === id);
    check(row, '対象のデータが見つかりません。');
    check(row.version === payload.version, '他の操作で更新されました。再読み込みして内容をご確認ください。');
    return row;
  }
  function validDate(value) {
    const error = '日付を確認してください。';
    check(typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value), error);
    const day = new Date(stamp(value, '00:00'));
    check(Number.isFinite(day.valueOf()) && day.toISOString().slice(0, 10) === value, error);
  }
  function validTime(value) {
    check(typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value), '時刻を確認してください。');
  }
  function plusDays(day, n) {
    const result = new Date(stamp(day, '00:00') + n * 24 * hour).toISOString();
    check(!result.startsWith('+'), '候補日時を設定できる日付を指定してください。');
    return result.slice(0, 10);
  }
  function field(value = '', label, limit = 80) {
    check(typeof value === 'string' && value.length <= limit && !/[<>\p{Cc}]/u.test(value),
      label + 'は' + limit + '文字以内で入力してください。');
    return value.trim();
  }
  function paragraph(value = '', label) {
    check(typeof value === 'string' && value.length <= 2000 && !/\p{Cc}/u.test(value.replace(/[\n\r\t]/g, '')),
      label + 'は2,000文字以内で入力してください。');
    return value.trim();
  }
  function surveyFields(input) {
    const name = field(input?.name, 'お名前');
    check(name, '来店アンケートにお名前を入力してください。');
    const email = field(input.email, 'メールアドレス', 254);
    check(!email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 'メールアドレスをご確認ください。');
    return { name, email, partner: field(input.partner, 'パートナーのお名前'),
      phone: field(input.phone, '電話番号', 40), request: paragraph(input.request, 'ご要望') };
  }
  function customerStaff(key) {
    const person = employee(key);
    check(person && person.role !== '職人' && person.status !== '停止中', '接客可能な担当者を選択してください。');
    return person;
  }
  // Shared calendar for visits, handovers and workshop tasks. Back-to-back
  // appointments are allowed, including when the previous slot ends at midnight.
  function checkSchedule(person, day, start, end, excludeJob) {
    check(!sharedEvents.conflict(db.sharedEvents, users, person, day, start, end),
      person.name + 'の共有カレンダーの予定が重なっています。担当者または日時を変更してください。');
    const from = stamp(day, start);
    const until = end ? stamp(day, end) : from + hour;
    const overlaps = (d, s, e) => {
      const a = stamp(d, s);
      return a < until && from < (e ? stamp(d, e) : a + hour);
    };
    const busy = bookings.some(b => b.by === person.name && ['確定', '成約'].includes(b.status) && overlaps(b.date, b.time))
      || deliveries.some(d => d.date && d.host === person.id && overlaps(d.date, d.time))
      || jobs.some(j => j.id !== excludeJob && j.worker === person.id && overlaps(j.date, j.start, j.end));
    check(!busy, person.name + 'の予定が重なっています。担当者または日時を変更してください。');
  }
  function editableDelivery(bookingId) {
    const delivery = deliveries.find(d => d.id === bookingId);
    check(delivery && delivery.status !== '納品完了', '納品済みの工程は変更できません。');
    return delivery;
  }
  function jobFields(input, delivery, excludeJob) {
    check(typeof input?.title === 'string' && input.title.trim() && input.title.length <= 60
      && !/[<>\p{Cc}]/u.test(input.title), '工程名を1〜60文字で入力してください。');
    const { worker, date, start, end } = input;
    const person = employee(worker);
    check(['職人', '職人兼デザイナー'].includes(person?.role) && person.status !== '停止中', '担当可能な職人を指定してください。');
    validDate(date);
    validTime(start);
    validTime(end);
    check(start < end, '終了時刻は開始時刻より後にしてください。');
    checkSchedule(person, date, start, end, excludeJob);
    check(!delivery.date || date < delivery.date || (date === delivery.date && end <= delivery.time),
      '確定した納品日時までに作業が終わるようにしてください。');
    return { title: input.title.trim(), worker, date, start, end };
  }
  const describe = job => [job.title, employee(job.worker).name, job.date, job.start + '–' + job.end].join(' ');
  function sortJobs() {
    jobs.sort((a, b) => (a.date + a.start + a.id).localeCompare(b.date + b.start + b.id));
  }
  function planJobs(steps) {
    const delivery = editableDelivery(id);
    check(!jobs.some(j => j.bookingId === id), 'この案件はすでに工程登録済みです。');
    check(Array.isArray(steps) && steps.length > 0 && steps.length <= 50, '工程を1〜50件登録してください。');
    for (const input of steps) {
      const fields = jobFields(input, delivery);
      const jobId = nextId(jobs, 'J');
      jobs.push({ id: jobId, bookingId: id, ...fields, done: false, version: 1 });
      log(jobId, id + ' ／ 工程登録 ' + describe(fields));
    }
    sortJobs();
    return '生産カレンダーに' + steps.length + '工程を登録（デモ）';
  }

  function outgoing(body) {
    check(typeof body === 'string' && body.trim() && body.length <= 4000, 'メールの本文を1〜4,000文字で入力してください。');
    return { at: now.slice(0, 16), by: actor.name, incoming: false, body: body.trim() };
  }
  function mockReply(thread, name) {
    // Each previous reply offered three consecutive days. Recover the next
    // available day from the history without adding a private server field.
    let first = thread.ready;
    for (const message of thread.messages) {
      if (message.incoming) first = plusDays([first, message.at.slice(0, 10)].sort()[1], 3);
    }
    if (first < today) first = today;
    thread.choices = ['14:00', '11:00', '15:00'].map((time, i) => ({ date: plusDays(first, i), time }));
    const lines = thread.choices.map(({ date, time }, i) =>
      '第' + (i + 1) + '希望　' + Number(date.slice(5, 7)) + '月' + Number(date.slice(-2)) + '日 ' + time);
    thread.messages.push({ at: now.slice(0, 16), by: name, incoming: true,
      body: 'ご連絡ありがとうございます。以下の日時で来店を希望します。\n\n' + lines.join('\n') + '\n\nよろしくお願いいたします。' });
    thread.status = '要返信';
  }
  function deliveryAction() {
    const thread = original(deliveries);
    const { status } = thread;
    const { owner, host, ready, body } = payload;
    const booking = bookings.find(b => b.id === id);
    const steps = jobs.filter(j => j.bookingId === id);
    const pending = steps.filter(j => !j.done);
    const allowed = (...states) => check(states.includes(status), '現在の納品状況ではこの操作はできません。');
    const checkReady = day => check(pending.every(j => day >= j.date), 'お渡し可能日は未完了の最終工程日以降にしてください。');
    let description;
    switch (action) {
      case 'assignDelivery': {
        check(status !== '納品完了', '納品完了後は担当を変更できません。');
        const next = customerStaff(owner);
        description = 'メール担当変更 ／ ' + employee(thread.owner).name + ' → ' + next.name;
        thread.owner = owner;
        break;
      }
      case 'setReady':
        allowed('納期未確定', '連絡待ち');
        validDate(ready);
        checkReady(ready);
        thread.estimate = field(payload.estimate ?? thread.estimate, '納期の目安');
        booking.production.estimate = thread.estimate;
        description = 'お渡し可能日 ／ ' + (thread.ready || '未確定') + ' → ' + ready;
        thread.ready = ready;
        thread.status = '連絡待ち';
        break;
      case 'notifyDelivery':
      case 'reaskDelivery':
        if (action === 'notifyDelivery') {
          allowed('連絡待ち');
          checkReady(thread.ready);
          description = 'お渡し可能日 ' + thread.ready + ' をご案内';
        } else {
          allowed('要返信');
          thread.choices = [];
          description = '納品日の再調整を依頼';
        }
        thread.messages.push(outgoing(body));
        thread.status = '返信待ち';
        description += ' ／ 代表メール送信（デモ）';
        break;
      case 'receiveDelivery':
        allowed('返信待ち');
        mockReply(thread, booking.name);
        description = '代表メールでご来店希望を受信（デモ）';
        break;
      case 'confirmDelivery': {
        allowed('要返信');
        validDate(date);
        validTime(time);
        check(thread.choices.some(slot => slot.date === date && slot.time === time), 'ご希望の候補日時から選択してください。');
        check(date >= thread.ready && pending.every(j => date > j.date || (date === j.date && time >= j.end)),
          'お渡し可能日と未完了の最終工程をご確認ください。');
        const person = customerStaff(host);
        checkSchedule(person, date, time);
        thread.messages.push(outgoing(body));
        Object.assign(thread, { status: '納品予約確定', date, time, host });
        description = date + ' ' + time + ' 担当 ' + person.name + ' ／ 代表メール送信（デモ）';
        break;
      }
      case 'completeDelivery':
        allowed('納品予約確定');
        check(steps.length, '先に制作工程を登録してください。');
        check(!pending.length, '未完了の制作工程があります。作業状況を確認してください。');
        thread.status = '納品完了';
        description = 'お渡しを記録';
        break;
    }
    thread.version++;
    log(id, (status === thread.status ? '' : status + ' → ' + thread.status + ' ／ ') + description);
  }

  function postLink(input) {
    validDate(date);
    check(typeof input === 'string' && input.length <= 2048, 'リンク先URLを確認してください。');
    let url;
    try {
      url = new URL(input);
    } catch {
      throw new Error('リンク先URLを確認してください。');
    }
    check(['https://renri.jp', 'https://www.renri.jp'].includes(url.origin)
      && url.protocol === 'https:' && !url.username && !url.password,
      'https://renri.jp/ または https://www.renri.jp/ のURLを指定してください。');
    const clickId = /^(?:gclid|gclsrc|gbraid|wbraid|dclid|fbclid|msclkid|ttclid|twclid|yclid|srsltid|gad_source|gad_campaignid|_gl|igshid|igsh)$/i;
    for (const key of [...url.searchParams.keys()]) {
      if (/^utm_/i.test(key) || clickId.test(key)) url.searchParams.delete(key);
    }
    let suffix = '';
    for (let n = links.filter(link => link.date === date).length + 1; n > 0; n = Math.floor((n - 1) / 26)) {
      suffix = String.fromCharCode(97 + (n - 1) % 26) + suffix;
    }
    const campaign = 'post_' + date.replaceAll('-', '') + '_' + suffix;
    url.searchParams.set('utm_source', 'ig');
    url.searchParams.set('utm_medium', 'social');
    url.searchParams.set('utm_campaign', campaign);
    const createdLink = { id: nextId(links, 'L'), date, url: url.href, campaign, by: actor.name };
    links.unshift(createdLink);
    log(createdLink.id, 'Instagram投稿URLを発行 ／ ' + campaign);
    return { createdLink };
  }

  const craftsman = actor.role === '職人';
  check(!craftsman || action === 'toggleJob', 'この操作の権限がありません。');
  switch (action) {
    case 'ingest': {
      const { route = '相談' } = payload;
      check(['相談', '手作り制作'].includes(route), '相談または手作り制作を選んでください。');
      const number = new Set(bookings.filter(b => b.name.startsWith('サンプル ')).map(b => b.contactId)).size + 1;
      const contactId = nextId(bookings, 'P', 'contactId');
      const createdBookingId = nextId(bookings, 'R', 'id', 1000);
      const service = route === '相談' ? 'オーダー相談' : '手作り制作';
      bookings.unshift({
        id: createdBookingId, contactId, customerId: null, name: 'サンプル ' + String(number).padStart(2, '0'),
        email: contactId.toLowerCase() + '@example.invalid', route, service, item: '結婚指輪',
        date: plusDays(today, 5 + number), time: '13:00', received: now.slice(0, 16),
        status: '未確定', by: '', version: 1, memo: null, survey: null, production: null,
      });
      log(createdBookingId, 'Webフォームから' + service + 'の予約申込みを模擬受信');
      return { createdBookingId };
    }
    case 'adjust':
    case 'confirm': {
      const b = original(bookings);
      check(['未確定', '日程調整中'].includes(b.status), 'この予約はすでに確定済みです。');
      validDate(date);
      validTime(time);
      const host = payload.host === undefined ? actor : employee(payload.host);
      if (payload.host !== undefined) {
        check(host?.status === '利用中' && ['デザイナー', '職人兼デザイナー'].includes(host.role),
          '接客可能な担当者を選択してください。');
      }
      const status = action === 'confirm' ? '確定' : '日程調整中';
      let text = stage(b.status) + ' ' + b.date + ' ' + b.time + ' → ' + stage(status) + ' ' + date + ' ' + time
        + ' ／ 接客担当 ' + host.name;
      if (action === 'confirm') {
        checkSchedule(host, date, time);
        // A repeat visit keeps the original customer ID, even if the survey
        // gives a different name or address than the original inquiry.
        const visits = bookings.filter(other => other.contactId === b.contactId);
        const existing = visits.find(other => other.customerId)?.customerId;
        const customerId = existing || nextId(bookings, 'C', 'customerId');
        for (const visit of visits) visit.customerId = customerId;
        text += (existing ? ' ／ 既存顧客 ' : ' ／ 顧客登録 ') + customerId + ' ／ 確定メール送信（デモ）';
        if (b.route === '相談') {
          b.memo = { note: '' };
          text += ' ／ 予約確定リスト・相談予約メモに自動記入';
        }
      }
      Object.assign(b, { date, time, status, by: host.name });
      b.version++;
      log(id, text);
      break;
    }
    case 'saveMemo':
    case 'saveSurvey': {
      const b = original(bookings);
      check(['確定', '成約'].includes(b.status), '先に予約を確定してください。');
      if (action === 'saveMemo') {
        check(b.route === '相談', '相談予約のみメモを編集できます。');
        b.memo = { note: paragraph(payload.note, '相談予約メモ') };
        log(id, '相談予約メモを更新');
      } else {
        const previous = b.survey;
        b.survey = surveyFields(payload.survey);
        const labels = { name: '氏名', email: 'メール', partner: 'パートナー', phone: '電話', request: 'ご要望' };
        const changes = Object.keys(labels).filter(key => previous?.[key] !== b.survey[key]).map(key => labels[key]);
        log(id, '来店アンケートを' + (previous ? '更新' : '登録')
          + (previous && changes.length ? '（' + changes.join('・') + '）' : '')
          + (b.status === '成約' ? ' ／ 生産管理表に反映' : ''));
      }
      b.version++;
      break;
    }
    case 'contract':
    case 'order': {
      const b = original(bookings);
      check(b.status === '確定', '確定済みの予約からのみ成約できます。');
      const legacy = action === 'order';
      check(legacy || b.survey, '成約前に来店アンケートを登録してください。');
      const input = legacy ? { quantity: b.item === '結婚指輪' ? 2 : 1, estimate: payload.estimate } : payload.production;
      check([1, 2].includes(input?.quantity), '本数は1本または2本を指定してください。');
      const estimate = field(input.estimate, '納期の目安');
      b.production = { material: field(input.material, '素材'), size: field(input.size, 'サイズ'),
        quantity: input.quantity, spec: paragraph(input.spec, '制作仕様'), orderedAt: today, orderedBy: actor.name, estimate };
      b.status = '成約';
      b.version++;
      const owner = users.find(person => person.name === b.by)?.id ?? 'a1';
      deliveries.push({ id, estimate, owner, status: '納期未確定', ready: '', date: '', time: '',
        host: '', version: 1, choices: [], messages: [] });
      const result = b.survey ? '来店アンケートを参照して生産管理表に自動記入' : '生産管理表に登録（アンケート要確認）';
      const calendar = legacy ? ' ／ ' + planJobs(payload.jobs) : '';
      log(id, '予約確定 → 成約 ／ ' + result + calendar);
      break;
    }
    case 'planJobs': {
      const b = original(bookings);
      check(b.status === '成約', '先に成約を登録してください。');
      log(id, planJobs(payload.jobs));
      b.version++;
      break;
    }
    case 'editJob':
    case 'toggleJob': {
      const job = original(jobs);
      check(!craftsman || job.worker === actor.id, '担当工程のみ操作できます。');
      const delivery = editableDelivery(job.bookingId);
      if (action === 'editJob') {
        const fields = jobFields(payload, delivery, id);
        log(id, describe(job) + ' → ' + describe(fields));
        Object.assign(job, fields);
        sortJobs();
      } else {
        log(id, job.title + (job.done ? ' ／ 完了 → 未完了' : ' ／ 未完了 → 完了'));
        job.done = !job.done;
      }
      job.version++;
      break;
    }
    case 'assignDelivery':
    case 'setReady':
    case 'notifyDelivery':
    case 'receiveDelivery':
    case 'reaskDelivery':
    case 'confirmDelivery':
    case 'completeDelivery':
      deliveryAction();
      break;
    case 'link':
      return postLink(payload.url);
    default:
      throw new Error('操作を確認してください。');
  }
  return {};
}

// Browser-only walkthrough. Keep every change in this page's memory.
function startPreview(initial) {
  const dayNumber = value => Date.parse(value+'T00:00:00Z') / 86400000;
  const today = new Date(Date.now()+9*3600000).toISOString().slice(0,10);
  const offset = dayNumber(today)-dayNumber(initial.today);
  const adjust = day => new Date((dayNumber(day)+offset)*86400000).toISOString().slice(0,10);
  const seedYear=Number(initial.today.slice(0,4));
  const changeDay = (label,m,d) => {
    const tail=String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0');
    const day=[seedYear-1,seedYear,seedYear+1].map(y=>y+'-'+tail)
      .sort((a,b)=>Math.abs(dayNumber(a)-dayNumber(initial.today))-Math.abs(dayNumber(b)-dayNumber(initial.today)))[0];
    const shifted=adjust(day);
    return Number(shifted.slice(5,7))+'月'+Number(shifted.slice(8))+'日';
  };
  return JSON.parse(JSON.stringify(initial).replace(/\d{4}-\d{2}-\d{2}/g,adjust).replace(/(\d{1,2})月(\d{1,2})日/g,changeDay));
}
let previewData=startPreview(previewSeed);
function previewStaff(db,actor,payload){
  if(actor.role!=='管理者')throw new Error('社員の登録・変更は管理者が行います。');
  const {action,id,role}=payload;
  let target;
  if(action==='registerStaff'){
    const name=payload.name.normalize('NFKC').trim();
    if(!name||[...name].length>40||/[<>\p{Cc}\p{Cf}]/u.test(name))throw new Error('見本の氏名を40文字以内で入力してください。');
    const key=sharedEvents.normalize(name);
    if(key==='システム'||db.users.some(u=>sharedEvents.normalize(u.name)===key))throw new Error('同じ氏名が登録済みです。別の見本名をお試しください。');
    target={id:'RN'+String(db.users.length).padStart(4,'0'),name,role,status:'利用中',demo:false};
    db.users.push(target);
  }else{
    target=db.users.find(u=>!u.demo&&u.id===id&&u.id!==actor.id&&u.status!=='停止中');
    if(!target)throw new Error('この社員は変更できません。');
    if(action==='disableStaff')target.status='停止中';
  }
  const text={registerStaff:'社員を登録',disableStaff:'社員の利用を停止',resetStaff:'仮パスワードを再発行'}[action];
  const at=new Date(Date.now()+9*3600000).toISOString().slice(0,19).replace('T',' ');
  db.logs.unshift({at,by:actor.name,target:target.id,text:text+'（デモ）'});
  if(action==='disableStaff')return {};
  return {credential:{...target,code:'DEMO-'+String(db.logs.length).padStart(4,'0')}};
}
async function api(payload){
  const db=structuredClone(previewData);
  const actor=db.users.find(u=>u.id===user&&u.status!=='停止中');
  if(!actor)throw new Error('デモを再読み込みしてください。');
  let extra={};
  if(payload){
    if (payload.action==='support') {
      const at=new Date(Date.now()+9*3600000).toISOString().slice(0,19).replace('T',' ');
      updateSupport(db.support,payload,actor,at,(target,text)=>db.logs.unshift({at,target,text,by:actor.name}));
    } else extra=['registerStaff','disableStaff','resetStaff'].includes(payload.action)?
      previewStaff(db,actor,payload):previewAction(db,actor,payload);
    previewData=db;
  }
  const view=structuredClone(db);
  if(actor.role!=='管理者'){
    delete view.support;
    view.logs=view.logs.filter(row=>!row.target.startsWith('QA-'));
  }
  if(actor.role==='職人'){
    view.bookings=view.bookings.filter(b=>b.status==='成約').map(b=>{
      const {material,size,quantity,spec}=b.production;
      return {...b,name:'',email:'',customerId:'',contactId:'',memo:null,survey:null,production:{material,size,quantity,spec}};
    });
    view.sharedEvents=[];view.deliveries=[];view.logs=[];view.links=[];
  }
  return {...view,...extra};
}
function showPreviewHelp(){
  show('ATELIER DESK　／　体験版','デモの使い方',`
    <p>お客様とスタッフはすべて架空の例です。個人情報は入力せず、見本のままお試しください。</p>
    <div class="preview walkthrough"><p>1　「予約・顧客」から「相談予約を試す」を選びます。</p>
      <p>2　「日程を確認」で予約を確定します。ここで顧客IDを発行し、相談メモを作成します。</p>
      <p>3　アンケートを保存すると成約登録へ進めます。制作の担当者と日時は後から決められます。</p>
      <p>4　管理者は「サイトAI管理」で回答を追加し、チャットでお客様への案内を試せます。公開操作はこのタブ内だけに反映されます。</p></div>
    <p class="note">右上で担当者を切り替えられます。メールやGoogleへの送信、外部AIとの通信はありません。操作内容はこのタブだけに反映され、再読み込みで初期状態に戻ります。</p>
    <div class="buttons"><button class="outline" data-action="close">閉じる</button><button class="primary" data-go="bookings">予約・顧客を開く ${icon('arrow')}</button></div>`);
}
function showCredential(c){
  show('社員管理　／　デモ',c.name+' さんの登録情報',`
    <p>社員IDと仮パスワードの発行例です。実際のログインには使用できません。</p>
    <div class="detail"><span>役割</span><span>${esc(c.role)}</span>
      <span>社員ID</span><span>${esc(c.id)}</span>
      <span>仮パスワード</span><span>${esc(c.code)} （見本）</span></div>
    <div class="buttons"><button class="outline" data-action="close">閉じる</button>
      <button class="primary" data-simulate="${esc(c.id)}">この社員で試す ${icon('right')}</button></div>`);
}
function switchUser(id){
  if(!previewData.users.some(u=>u.id===id&&u.status!=='停止中'))return;
  clean(); user=id; load();
}

'use strict';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iconPaths = {
  staffAdmin:'M12 3l8 3v6c0 4-4 8-8 10-4-2-8-6-8-10V6z M8 12l3 3 5-6',
  home:'M3 10 12 3l9 7v10H3z M9 20v-7h6v7',
  bookings:'M3 5h18v16H3z M7 3v5m10-5v5M3 11h18 M7 15h2m3 0h2m3 0h1',
  records:'M8 5H4v16h16V5h-4 M8 3h8v4H8z M8 12h8 M8 16h6',
  customers:'M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M2 20c0-8 14-8 14 0 M16 5a3 3 0 0 1 0 6m2 3q4 1 4 6',
  jobs:'M6 4h12l4 6-10 11L2 10z M2 10h20 M12 4l-4 6 4 11 4-11z',
  support:'M2 5h20v13H12l-5 4v-4H2z M2 9h20 M5 7h.1m3 0h.1 M9 13h.1m3 0h.1m3 0h.1',
  chat:'M21 11v6a2 2 0 0 1-2 2H9l-6 3V7a2 2 0 0 1 2-2h6 M17 2q0 5-5 5 5 0 5 5 0-5 5-5-5 0-5-5Z M7 14h7',
  links:'M10 13a5 5 0 0 0 7 .5l4-4a5 5 0 0 0-7-7L12 5 M14 11a5 5 0 0 0-7-.5l-4 4a5 5 0 0 0 7 7l2-2.5',
  logs:'M3 11a9 9 0 1 1 2 7 M3 5v6h5 M12 7v5l4 2',
  right:'M9 5l7 7-7 7', arrow:'M3 12h18m-7-7 7 7-7 7',
  refresh:'M20 10A8 8 0 0 0 5 8L3 11 M3 5v6h6 M4 14a8 8 0 0 0 15 2l2-3m0 6v-6h-6',
  close:'M5 5l14 14M19 5 5 19',plus:'M4 12h16M12 4v16', check:'M4 12l5 5L20 6',
  inbox:'M2 5h20v14H2z M2 6l10 8L22 6',
  mail:'M2 5h20v14H2z M2 6l10 8L22 6',copy:'M8 8h13v13H8zM4 16H3V3h13v1',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6'
};
const icon = key => `<svg width="19" height="19" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="${iconPaths[key]}"/></svg>`;
const pages = {home:'ホーム',bookings:'予約・顧客',inbox:'納品連絡',jobs:'生産管理',chat:'制作相談AI',support:'サイトAI管理',links:'Instagram URL',logs:'変更履歴',staffAdmin:'社員管理'};
const modal = $('#modal');
const initialView=new URLSearchParams(location.search);
let state, user = 'a1', page=['support','inbox','jobs'].includes(initialView.get('view'))?initialView.get('view'):['bookings','records','customers'].includes(initialView.get('view'))?'bookings':'home', filter='', keyword='', orderId='', agenda='すべて';
if(page==='inbox')orderId=initialView.get('id')||'';
let calendarRequested=initialView.get('calendar')==='1';
if(page==='bookings')initDesk(initialView.get('view')==='customers'?'登録顧客':'',initialView.get('id'),initialView.get('sheet'));
let weekStart='';
let busy=false, generation=0, timer, chat=[], lastUrl='', postDate='', lastLink=null;
const me=()=>state.users.find(x=>x.id===user);
const artisan=()=>me().role==='職人';
const staffName=id=>state.users.find(x=>x.id===id)?.name || '未定';
const workers=()=>state.users.filter(x=>['職人','職人兼デザイナー'].includes(x.role)&&x.status!=='停止中');
const booking=id=>state.bookings.find(b=>b.id===id);
const pending=b=>['未確定','日程調整中'].includes(b.status);
const todayVisit=b=>b.status==='確定' && b.date===state.today;
const dayOf=s=>'日月火水木金土'[new Date(s+'T00:00Z').getUTCDay()];
const md=s=>`${+s.slice(5,7)}/${+s.slice(-2)}（${dayOf(s)}）`;
const jpDate=s=>`${s.slice(0,4)}年${+s.slice(5,7)}月${+s.slice(-2)}日（${dayOf(s)}）`;
const shiftDate=(s,n)=>new Date(Date.parse(s+'T00:00Z')+n*86400000).toISOString().slice(0,10);
const empty=s=>`<div class="empty">${esc(s)}</div>`;
const badge=s=>`<span class="badge ${{未確定:'new',日程調整中:'adjust',確定:'confirmed',成約:'order',完了:'confirmed'}[s]||''}">${esc(s)}</span>`;
const opt=(v,label,selected)=>`<option value="${esc(v)}" ${v===selected?'selected':''}>${esc(label)}</option>`;
const search=hint=>`<label class="search">${icon('search')}<input id="query" aria-label="${hint}" type="search" placeholder="${hint}" value="${esc(keyword)}"></label>`;
const match=(...fields)=>fields.join(' ').toLowerCase().replace(/\s/g,'').includes(keyword.toLowerCase().replace(/\s/g,''));
const title=(en,ja,action='')=>`<div class="title"><div><div class="eyebrow">${en}</div><h1>${ja}</h1></div>${action}</div>`;
const panelTitle=(name,to,label='すべて見る')=>`<div class="panel-head"><h2>${name}</h2>${to?`<button class="more" data-go="${to}">${label} ${icon('arrow')}</button>`:''}</div>`;
const options=(items,key,selected)=>`<div class="options">${items.map(v=>`<button data-${key}="${v}" aria-pressed="${selected===v}">${v}</button>`).join('')}</div>`;
function toast(msg){
  clearTimeout(timer);
  $('#toast').textContent=msg; $('#toast').hidden=false;
  timer=setTimeout(()=>$('#toast').hidden=true,3300);
}
async function load(quiet=false){
  if(busy||modal.open||!user)return;
  const g=++generation;
  try{
    const data=await api();
    if(g!==generation || modal.open || (quiet && /^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName)))return;
    if(!quiet || JSON.stringify(state)!==JSON.stringify(data)){state=data;render();}
  }catch(e){
    if(g!==generation)return;
    if(!state)$('#view').innerHTML=empty(e.message)+'<button data-action="refresh" class="outline">再読み込み</button>';
    else if(!quiet)toast(e.message);
  }
}
async function change(payload,msg,next){
  if(busy)return;
  busy=true; generation++;
  if($('#staff'))$('#staff').disabled=true;
  const error=modal.open?$('#dialog-error'):null;
  if(error)error.textContent='';
  try{
    const data=await api(payload);
    const {credential,createdLink,createdBookingId,...safeState}=data;
    state=safeState;
    if(modal.open)modal.close();
    if(next)next(data);
    if(page==='bookings'&&payload.id&&booking(payload.id)&&!desk.sheet)focusCase(payload.id);
    render();
    if(credential)showCredential(credential);else if(!modal.open)toast(msg);
  }catch(e){if(error && modal.open)error.textContent=e.message;else toast(e.message);}
  finally{busy=false; if($('#staff'))$('#staff').disabled=false;}
}
function navigate(to,f='',id=''){
  $('#toast').hidden=true;weekStart='';modal.close();page=to;filter=f;keyword='';orderId=id;agenda='すべて';
  if(to==='bookings'){initDesk(f,id);filter='';}
  render();window.scrollTo(0,0);
}
function render(){
  const entries=Object.keys(pages).filter(k=>['staffAdmin','support'].includes(k)?me().role==='管理者':!artisan()||['jobs','chat'].includes(k));
  const shortNames={home:'ホーム',bookings:'予約・顧客',inbox:pages.inbox,jobs:'生産',chat:'AI相談',support:'サイトAI',links:'URL',logs:'履歴',staffAdmin:'社員'};
  if(!entries.includes(page))page='jobs';
  const count=state.bookings.filter(pending).length;
  const mailCount=deliveryRows().filter(dueNow).length;
  $('#menu').innerHTML=entries.map(k=>`<button data-go="${k}" aria-label="${pages[k]}" class="${k===page?'selected':''}" ${k===page?'aria-current="page"':''}>${icon(k)}<span>${pages[k]}</span><span class="short">${shortNames[k]}</span>${k==='bookings'&&count?`<b>${count}</b>`:k==='inbox'&&mailCount?`<b>${mailCount}</b>`:''}</button>`).join('');
  $('#top').innerHTML=`<div class="crumb">横浜アトリエ<span>/</span>${pages[page]}</div>
    <span class="trial">体験版 <span>・ 見本データのみ</span></span>
    <button class="more sign" data-action="guide">デモの使い方</button>
    <label class="profile"><span class="avatar">${esc(me().name.slice(0,1))}</span><select id="staff" aria-label="デモ社員切替" title="デモ社員切替">${state.users.filter(u=>u.status!=='停止中').map(u=>opt(u.id,u.id==='a1'?u.name:u.name+'　'+u.role,user)).join('')}</select></label>`;
  const scrollTop=$('#case-list')?.scrollTop||0;
  $('#view').innerHTML=({home,bookings,inbox,jobs,chat:chatView,support:supportView,links,logs,staffAdmin})[page]();
  if(calendarRequested){
    calendarRequested=false;
    const id=initialView.get('id');
    const b=booking(id);
    if(b&&page==='bookings'&&pending(b))showConfirmation(id);
    if(b&&page==='inbox'&&deliveryFor(id)?.status==='要返信')mailComposer('confirmDelivery',id);
    if(page==='jobs'&&!artisan()){
      if(b&&b.status==='成約'&&!jobsFor(id).length)showOrder(id);
      else if(state.jobs.some(j=>j.id===id))editProductionJob(id);
    }
  }
  if(page==='support')setupSupport();
  if(page==='bookings')restoreDeskScroll(scrollTop);
  document.title=pages[page]+' | renri アトリエ業務';
  if(page==='chat')$('#messages').scrollTop=$('#messages').scrollHeight;
}
function home(){
  const waiting=state.bookings.filter(pending);
  const visits=state.bookings.filter(todayVisit);
  const tasks=state.jobs.filter(j=>j.date===state.today);
  const stats=[['確認待ちの受付',waiting.length,'bookings','確認待ち','件'],['本日のご来店',visits.length+handovers().length,'bookings','本日','組'],['本日の制作',tasks.length,'jobs','本日','工程']];
  const events=[...visits.map(b=>({t:b.time,id:b.id,kind:'来店',title:b.name+' 様',detail:b.service+'　／　'+(b.by||'未定')})),
    ...handovers().map(d=>({t:d.time,id:d.id,kind:'来店',delivery:true,title:booking(d.id).name+' 様',detail:'納品　／　'+staffName(d.host)})),
    ...tasks.map(j=>({t:j.start,id:j.id,kind:'制作',title:j.title,detail:j.bookingId+'　／　'+staffName(j.worker),done:j.done}))].filter(e=>agenda==='すべて'||e.kind===agenda).sort((a,b)=>a.t.localeCompare(b.t));
  return `<section class="hero"><div class="hero-photo"></div><div class="hero-content"><div class="eyebrow">TODAY &nbsp; / &nbsp; ${jpDate(state.today)}</div><h1>本日の業務</h1>
    <div class="stats">${stats.map(([label,n,k,f,unit])=>`<button data-go="${k}" data-initial="${f}"><span>${label}</span><strong>${n}</strong>${unit} ${icon('right')}</button>`).join('')}</div></div></section>
    <div class="dashboard"><div class="left-col"><section class="panel">
    ${panelTitle('確認待ちの受付','bookings','受付一覧')}
    <div class="rows">${waiting.slice(0,5).map(b=>bookRow(b,true)).join('')||empty('確認待ちの受付はありません')}</div>
    ${waiting.length>5?`<button class="more bottom" data-go="bookings" data-initial="確認待ち">残り${waiting.length-5}件を見る ${icon('arrow')}</button>`:''}
    </section>${inboxSummary()}<section class="panel activity">${panelTitle('最近の変更','logs','変更履歴')}${logList(state.logs.slice(0,3),true)}</section></div>
    <section class="panel plan">${panelTitle('本日の予定')}${options(['すべて','来店','制作'],'agenda',agenda)}
    <div class="events">${events.map(e=>`<button data-${e.delivery?'thread':e.kind==='来店'?'booking':'job'}="${e.id}" class="event ${e.kind==='来店'?'visit':'make'}"><time>${e.t}</time><span class="dot"></span><span><span class="kind">${e.kind}</span>${esc(e.title)}<small>${esc(e.detail)}${e.done?'　✓ 完了':''}</small></span>${icon('right')}</button>`).join('')||empty('本日の予定はありません')}</div>
    </section></div>`;
}
function bookRow(b,short=false){
  return `<button class="row book ${short?'compact':''}" data-booking="${b.id}">
    <span><strong>${esc(b.name)} 様</strong><small>${short?esc(b.service):b.id}</small></span>
    ${short?'':`<span>${esc(b.service)}<small>${esc(b.item)}</small></span>`}
    <span class="date">${md(b.date)} ${b.time}<small>${short?esc(b.item):'担当　'+esc(b.by||'未定')}</small></span>
    ${caseBadge(b)} ${icon('right')}</button>`;
}
function logs(){return title('ACTIVITY','変更履歴')+`<section class="panel"><div class="toolbar">操作日時・担当者・変更内容${search('社員名・ID・内容')}</div><div id="results">${logList(state.logs)}</div></section>`;}
function logList(list,short=false){
  return list.filter(l=>short||match(l.by,l.target,l.text,l.at)).map(l=>`<div class="log"><time>${esc(l.at.slice(short?5:0,short?16:19))}</time><span>${esc(l.by)}</span><span><b>${esc(l.target)}</b>　${esc(l.text)}</span></div>`).join('')||empty('該当する履歴はありません');
}

function show(label,heading,body,wide=false){
  $('#toast').hidden=true;
  modal.className=wide?'wide':'';
  modal.innerHTML=`<div class="modal-head"><div><div class="eyebrow">${esc(label)}</div><h2 id="modal-title">${esc(heading)}</h2></div><button class="icon" aria-label="閉じる" data-action="close">${icon('close')}</button></div>
    <div class="modal-content">${body}</div><div id="dialog-error" role="alert"></div>`;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
function showConfirmation(id){
  const b=booking(id);
  if(!pending(b))return openCase(id);
  openVisitCalendar(b);
}
function jobs(){
  if(weekStart)return weeklyView();
  const d=deliveryFor(orderId);
  return title('PRODUCTION','生産管理',`<div class="record-actions">${artisan()?'':'<button class="outline" data-sheet="production">生産管理表</button>'}<button class="outline" data-week="open">${icon('bookings')}週間カレンダー</button></div>`)+`<section class="panel">
    ${unplannedOrders()}
    ${d?`<div class="notice">納品　${mailTag(d.status)}　${mailLink(d.id,'納品連絡を開く')}　<button class="more" data-booking="${d.id}">受付の詳細 ${icon('right')}</button></div>`:''}
    <div class="toolbar">${options(['すべて','本日','未完了','完了'],'filter',filter||'すべて')}
    <select id="worker" aria-label="担当職人で絞り込み">${opt('','すべての職人',keyword)}${workers().map(u=>opt(u.id,u.name,keyword)).join('')}</select></div>
    ${orderId?`<div class="notice">${orderId} の工程　<button class="more" data-go="jobs">絞り込みを解除 ${icon('close')}</button></div>`:''}
    <div class="rows production">${jobList()}</div></section>
    <p class="note">工程を選ぶと、担当職人と日時、完了状況を確認できます。共有カレンダーには見本の予定を表示しています。</p>`;
}
function jobList(){
  const list=state.jobs.filter(j=>(!keyword||j.worker===keyword)&&(!orderId||orderId===j.bookingId)&&
    (filter==='本日'?j.date===state.today:filter==='完了'?j.done:filter==='未完了'?!j.done:true));
  return list.map((j,i)=>`${i===0||list[i-1].date!==j.date?`<div class="day">${jpDate(j.date)}${j.date===state.today?'　・ 本日':''}</div>`:''}${jobRow(j)}`).join('')||empty('該当する工程はありません');
}
function jobRow(j){
  return `<button class="row job" data-job="${j.id}"><span class="time">${j.start} – ${j.end}<small>${md(j.date)}</small></span>
    <span><strong>${esc(j.title)}</strong><small>${j.bookingId}　${esc(booking(j.bookingId).item)}</small></span>
    <span>${esc(staffName(j.worker))}</span>${badge(j.done?'完了':'未完了')}${icon('right')}</button>`;
}
function showJob(id){
  const j=state.jobs.find(x=>x.id===id);
  const d=deliveryFor(j.bookingId);
  const locked=d?.status==='納品完了';
  const canChange=!locked&&(!artisan()||j.worker===user);
  show('生産管理　/　'+id,j.title,`<p>${badge(j.done?'完了':'未完了')}　${j.bookingId}　／　${esc(booking(j.bookingId).item)}</p>
    ${productionSummary(booking(j.bookingId))}
    <div class="preview">${jpDate(j.date)}　${j.start} – ${j.end}　／　担当　${esc(staffName(j.worker))}</div>
    <div class="buttons"><button data-for-order="${j.bookingId}" class="outline">ほかの工程を見る</button>
    ${artisan()||locked?'':`<button type="button" class="outline" data-edit-job="${id}">${icon('bookings')}共有カレンダーで変更</button>`}
    ${canChange?`<button class="primary" data-toggle="${id}" data-version="${j.version}">${icon('check')}${j.done?'未完了に戻す':'完了にする'}</button>`:''}</div>
    ${d?`<p class="note">納品　${mailTag(d.status)}　${mailLink(d.id,'納品連絡を開く')}　<button class="more" data-booking="${d.id}">受付の詳細 ${icon('right')}</button></p>`:''}
    `,!artisan());
}
function links(){
  const url=lastUrl||'https://renri.jp/';
  return title('INSTAGRAM','投稿用URLの作成')+`<section class="panel content">
    <form autocomplete="off" class="link-form" id="link-form"><label>リンク先URL<input type="url" name="url" id="dest" required value="${esc(url)}" maxlength="2048"></label>
    <label>投稿日<input name="date" id="post-date" type="date" value="${postDate||state.today}" required></label>
    <button class="primary" type="submit">${icon('links')}URLを発行</button></form>
    <p class="note">renri.jp の通常投稿用です。既存のUTMと広告の識別子を外し、投稿日ごとに a、b、c… の順で発行します。</p>
    ${lastLink?`<div class="preview latest"><span>${esc(lastLink.url)}</span><button class="outline" data-copy="${lastLink.id}">${icon('copy')}コピー</button></div>`:
    `<div class="preview">計測項目　　utm_source=ig　／　utm_medium=social　／　utm_campaign=post_年月日_連番</div>`}
    </section><section class="panel">${panelTitle('発行履歴')}
    ${state.links.map(l=>`<div class="link-row"><span>${jpDate(l.date)}　${esc(l.by)}<small>${esc(l.url)}</small></span><button class="more" data-copy="${l.id}">${icon('copy')}コピー</button></div>`).join('')||empty('発行したURLはここから再コピーできます')}</section>`;
}
const cases=[
  {id:'01',q:'内側に手書きの刻印を入れたい',pattern:/刻印|手書き|文字/,name:'手書き刻印のご相談',answer:'ご希望の文字と原稿をお預かりし、内側の石や既存の刻印の位置も記録します。例では原稿と希望位置を一緒に渡しました。入る文字数や加工可否は職人に確認してください。'},
  {id:'02',q:'つや消しの違いをどう説明する？',pattern:/マット|鏡面|つや|艶|ヘアライン/,name:'仕上げの比較',answer:'この例では、同じ素材の鏡面とつや消しの見本を隣に並べて、光の映り方を比べていただきました。お気に入りの見本番号と、加工する面を接客メモに残します。'},
  {id:'03',q:'持ち込みの石の相談で確認することは？',pattern:/持ち込み|持込|宝石|ダイヤ|石留め/,name:'お持ち込みの石',answer:'この例では、石が枠に付いた状態か、鑑定書があるか、ご希望のデザインを伺いました。現物を見ずに加工可否をお約束せず、職人に確認してください。'}
];
function chatView(){
  return title('ATELIER NOTES','制作相談AI')+`<section class="panel content chat"><div class="notice">回答例のデモです。架空の事例をキーワードで検索します。個人情報は入力しないでください。</div>
    <div id="messages" role="log">${!chat.length?`<div class="welcome">${icon('chat')}<h2>どんなご相談ですか？</h2><p>質問例を選ぶか、下の欄に入力してください。</p></div>`:''}
    ${chat.map(({q,ref})=>`<div class="ask">${esc(q)}</div><div class="answer">${ref?`${ref.answer}<small>参照　サンプル事例 ${ref.id}　／　${ref.name}</small>`:'一致するサンプル事例がありません。素材・形状・希望する加工をまとめて、職人にご相談ください。'}</div>`).join('')}</div>
    <div class="suggest">${cases.map(c=>`<button class="outline" data-suggest="${c.id}">${c.q}</button>`).join('')}</div>
    <form autocomplete="off" id="chat-form"><input id="ask" name="question" type="text" placeholder="制作について質問する" aria-label="相談内容" required maxlength="300" autocomplete="off">
    <button class="primary" type="submit">相談する ${icon('arrow')}</button></form></section>`;
}

function ask(q){
  q=q.trim(); if(!q)return;
  chat.push({q,ref:cases.find(c=>c.pattern.test(q))});
  render();$('#ask').focus();
}
async function copy(id){
  const url=state.links.find(l=>l.id===id).url;
  try{await navigator.clipboard.writeText(url); toast('URLをコピーしました');}
  catch{show('Instagram','URLを選択してコピー',`<textarea readonly rows="5">${esc(url)}</textarea>`);$('textarea',modal).select();}
}
document.addEventListener('click', e=>{
  const button=e.target.closest('button');
  if(!button||busy)return;
  const d=button.dataset;
  if(d.simulate)return switchUser(d.simulate);
  if(d.action==='guide')return showPreviewHelp();
  if(d.action==='registerStaff')return showStaffForm();
  if(d.action==='resetStaff'||d.action==='disableStaff')return confirmStaffAction(d.action,d.id);
  if(d.issue)return change({action:d.issue,id:d.id},'社員の利用を停止しました');
  if(d.action==='refresh')return load();
  if(!state)return;
  if(d.faq)return handleFaq(d);
  if(d.thread)return openThread(d.thread);
  if('mailBack' in d){orderId='';render();return;}
  if(d.mailEdit)return mailComposer(d.mailEdit,d.id);
  if(d.mailAction)return mailAction(d.mailAction,d.id,+d.version);
  if(d.go)return navigate(d.go,d.initial);
  if(d.booking)return openCase(d.booking);
  if(d.checkDate)return showConfirmation(d.checkDate);
  if(d.sheet)return switchSheet(d.sheet);
  if(d.caseStatus)return filterCases(d.caseStatus);
  if(d.action==='case-list')return backToList();
  if(d.action==='mobile-sheets')return switchSheet('list');
  if(d.action==='all-intakes')return setScope('受付一覧');
  if(d.action==='clear-cases')return navigate('bookings');
  if(d.order)return showOrder(d.order);
  if(d.memo)return showMemo(d.memo);
  if(d.survey)return showSurvey(d.survey);
  if(d.contract)return showContract(d.contract);
  if(d.production)return showProduction(d.production);
  if(d.editJob)return editProductionJob(d.editJob);
  if(d.week){
    if(d.week==='open')weekStart=(orderId&&state.jobs.find(j=>j.bookingId===orderId)?.date)||state.today;
    else if(d.week==='close')weekStart='';
    else if(d.week==='today')weekStart=state.today;
    else weekStart=shiftDate(weekStart,+d.week);
    return render();
  }
  if(d.job)return showJob(d.job);
  if(d.forOrder)return navigate('jobs','',d.forOrder);
  if(d.toggle)return change({action:'toggleJob',id:d.toggle,version:+d.version},'工程の状態を更新しました');
  if(d.copy)return copy(d.copy);
  if(d.suggest)return ask(cases.find(c=>c.id===d.suggest).q);
  if(d.filter){filter=d.filter;if(page==='inbox')orderId='';return render();}
  if(d.agenda){agenda=d.agenda;return render();}
  switch(d.action){
    case 'close':return modal.close();
    case 'back-to-contract':{
      const survey=$('#survey-form');
      return showContract(survey.dataset.id,survey.contractDraft);
    }
    case 'ingest':return change({action:'ingest',route:d.route},'予約申込みを受け付けました',data=>{
      page='bookings';keyword=filter=orderId=weekStart='';
      initDesk('',data.createdBookingId);
      window.scrollTo(0,0);
    });
  }
});
document.addEventListener('change',e=>{
  if(e.target.id==='staff')return switchUser(e.target.value);
  if(e.target.id==='case-scope')return setScope(e.target.value);
  if(e.target.id==='worker'){keyword=e.target.value;render();}
});
document.addEventListener('input',e=>{
  if(e.target.id==='query'){
    keyword=e.target.value;
    if(page==='inbox')return mailSearch();
    if(page==='support')return refreshFaqRows();
    if(page==='bookings')return searchCases();
    $('#results').innerHTML=logList(state.logs);
  }
  if(e.target.id==='dest')lastUrl=e.target.value;
  if(e.target.id==='post-date')postDate=e.target.value;
});
document.addEventListener('submit',e=>{
  e.preventDefault(); if(busy)return;
  const form=e.target, values=Object.fromEntries(new FormData(form));
  const id=form.dataset.id, version=+form.dataset.version;
  switch(form.getAttribute('id')){
    case 'faq-editor':
    case 'faq-import':return submitFaq(form,values,e.submitter?.value);
    case 'delivery-form':return submitMailForm(form,values);
    case 'staff-form':return change({action:'registerStaff',...values},'社員を登録しました');
    case 'confirm-form':{
      const action=e.submitter?.value||'adjust';
      const isNew=!booking(id).customerId;
      const result=isNew?'顧客登録・予約確定が完了しました':'予約を確定しました';
      return change({action,id,version,...values},action==='confirm'?result+'（送信はデモ）':'日程調整中として保存しました');
    }
    case 'memo-form':
    case 'survey-form':
    case 'contract-form':return saveRecord(form.id,id,version,values,e.submitter?.value);
    case 'link-form':return change({action:'link',...values},'投稿用URLを発行しました',data=>{lastLink=data.createdLink;});
    case 'chat-form':return ask(values.question);
  }
});
modal.addEventListener('close',()=>{if(!modal.open)modal.replaceChildren();});
load();

function staffAdmin(){
  const demo=state.users.filter(u=>u.demo&&u.id!=='a1');
  const added=state.users.filter(u=>!u.demo).reverse();
  const workerCount=demo.filter(u=>u.role==='職人').length;
  const rows=arr=>arr.map(u=>`<div class="employee">
    <span><strong>${esc(u.name)}</strong><small>${u.demo?'体験用':esc(u.id)}</small></span>
    <span>${esc(u.role)}</span>
    ${u.demo?'<span class="badge">デモ</span>':badge(u.status)}
    <div class="employee-buttons">${u.demo?`<button class="more" data-simulate="${u.id}">この画面を試す ${icon('right')}</button>`:
       u.status!=='停止中'&&u.id!==user?`<button class="more" data-action="resetStaff" data-id="${u.id}">仮パスワード再発行</button><button class="more stop" data-action="disableStaff" data-id="${u.id}">利用停止</button>`:''}</div>
    </div>`).join('');
  return title('STAFF','社員管理',`<button class="primary" data-action="registerStaff">${icon('plus')}社員を登録</button>`)+
   `<section class="panel">${panelTitle('試作で登録した社員')}
     ${added.length?rows(added):'<p class="note">架空の氏名で社員を登録すると、社員IDと初回用の仮パスワードを発行できます。</p>'}
    </section><section class="panel">${panelTitle('デモスタッフ'+demo.length+'名')}
    <p class="note">デザイナー専任 ${demo.filter(u=>u.role==='デザイナー').length}名　／　職人専任 ${workerCount}名　／　兼務 ${demo.filter(u=>u.role==='職人兼デザイナー').length}名<br>
    架空の氏名と役割を使った操作例です。実際の社員アカウントは未発行です。デモ管理者は別枠です。</p>
    ${rows(demo)}</section>`;
}
function showStaffForm(){
  show('社員管理','社員を登録',`<form autocomplete="off" id="staff-form" class="identity">
    <p class="notice">試作専用です。実在の社員情報は入力しないでください。</p>
    <label>氏名<input name="name" placeholder="例　試作 はな" autocomplete="off" required maxlength="40"></label>
    <label>役割<select name="role">${['デザイナー','職人','職人兼デザイナー','管理者'].map(r=>opt(r,r,'デザイナー')).join('')}</select></label>
    <p class="note">デザイナーは予約と顧客対応、職人は制作予定の確認と担当工程の完了を行えます。兼務者は両方、管理者は社員の登録・利用停止も行えます。</p>
    <div class="buttons"><button type="button" class="outline" data-action="close">キャンセル</button>
    <button class="primary" type="submit">社員IDと仮パスワードを発行</button></div></form>`);
}
function confirmStaffAction(action,id){
  const u=state.users.find(x=>x.id===id),stop=action==='disableStaff';
  show('社員管理　/　'+id,u.name+' さんの'+(stop?'利用停止':'仮パスワード再発行'),
    `<p>${stop?'この社員に切り替えられなくなります。変更履歴と担当済みの工程は残ります。未完了の工程は別の職人に引き継いでください。':'見本用の仮パスワードを再発行します。'}</p>
     <div class="buttons"><button class="outline" data-action="close">キャンセル</button><button class="primary" data-issue="${action}" data-id="${id}">${stop?'利用を停止する':'再発行する'}</button></div>`);
}
function clean(){
  clearSupport();
  generation++;modal.close();modal.replaceChildren();initDesk();
  state=null;user='';weekStart='';page='home';filter=keyword=orderId=postDate=lastUrl='';agenda='すべて';chat=[];lastLink=null;
  $('#top').replaceChildren();$('#menu').replaceChildren();$('#view').replaceChildren();$('#toast').hidden=true;
  window.scrollTo(0,0);
}
function weeklyTable(start){
  const days=Array.from({length:7},(_,i)=>shiftDate(start,i));
  const events=atelierEvents().filter(e=>days.includes(e.date)&&(!artisan()||e.job));
  const people=state.users.filter(u=>workers().includes(u)||events.some(e=>e.job?.worker===u.id));
  const cell=(who,day)=>events.filter(e=>e.person?.id===who&&e.date===day).map(e=>{
    const j=e.job;
    if(!j)return `<div class="shift shared-shift"><span>${e.start}–${e.end}</span>${esc(e.title)}<small>共有予定</small></div>`;
    return `<button data-job="${j.id}" class="shift ${j.done?'done':''}">
      <span>${j.start}–${j.end}</span>${esc(j.title)}${j.done?' ✓':''}<small>${j.bookingId}</small></button>`;
  }).join('');
  return `<div class="calendar-wrap"><table class="calendar">
    <thead><tr><th>担当職人</th>${days.map(d=>`<th class="${d===state.today?'now':''}">${md(d)}</th>`).join('')}</tr></thead>
    <tbody>${people.map(u=>`<tr><th>${esc(u.name)}${u.status==='停止中'?'<small>停止中</small>':''}</th>${days.map(d=>`<td class="${d===state.today?'now':''}">${cell(u.id,d)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
}
function weeklyView(){
  return title('PRODUCTION','生産管理',`<button class="outline" data-week="close">工程一覧に戻る</button>`)+`
    <section class="panel">${unplannedOrders()}<div class="toolbar"><h2>${artisan()?'全員の制作予定':'職人の共有カレンダー'}</h2>
    <div class="week-nav"><button class="more" data-week="-7">← 前の7日</button>
    <button class="outline" data-week="today">今日から</button>
    <button class="more" data-week="7">次の7日 →</button></div></div>
    ${weeklyTable(weekStart)}</section>
    <p class="note">横にスクロールして7日分の予定を確認できます。${artisan()?'':'共有予定には、メモに職人の名前がある打合せや外出、兼務スタッフの接客も表示します。'}</p>`;
}
