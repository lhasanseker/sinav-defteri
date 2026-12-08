const subjects = [
  [116,'Din Kültürü ve Ahlak Bilgisi 6','Din Kültürü 6',2,2,'din'],
  [117,'Din Kültürü ve Ahlak Bilgisi 7','Din Kültürü 7',1,2,'din'],
  [118,'Din Kültürü ve Ahlak Bilgisi 8','Din Kültürü 8',2,2,'din'],
  [126,'Felsefe 4','Felsefe 4',2,2,'felsefe'],
  [138,'Tarih 6','Tarih 6',2,2,'tarih'],
  [141,'T.C. İnkılap Tarihi ve Atatürkçülük 1','İnkılap Tarihi 1',1,2,'inkilap'],
  [142,'T.C. İnkılap Tarihi ve Atatürkçülük 2','İnkılap Tarihi 2',2,2,'inkilap'],
  [500,'İngilizce 6','İngilizce 6',2,4,'ing'],
  [501,'İngilizce 7','İngilizce 7',1,4,'ing'],
  [502,'İngilizce 8','İngilizce 8',2,4,'ing'],
  [544,'Türk Dili ve Edebiyatı 4','Edebiyat 4',2,5,'edebiyat'],
  [547,'Türk Dili ve Edebiyatı 7','Edebiyat 7',1,5,'edebiyat'],
].map(([code,name,short,session,credit,group]) => ({code,name,short,session,credit,group}));
const groups = {
  din:['DK','#5a35a0','#efe6fc'], felsefe:['F','#8b460b','#fff0dc'], tarih:['T','#136650','#e3f5ee'],
  inkilap:['İT','#ad4660','#fceaf1'], ing:['EN','#155c92','#e3f2ff'], edebiyat:['TD','#513ec2','#eee9ff'],
};
const catalog = 'http://aokul.gov.tr/Kitaplar/Kitaplar.aspx?type=2';
const mebArchive = 'https://aol.meb.gov.tr/www/cikmis-sinav-sorulari/icerik/15';
const mebJuly = 'https://odsgm.meb.gov.tr/www/2025-2026-egitim-ogretim-yili-acik-ogretim-kurumlari-3-donem-yazili-sinavi-soru-kitapciklari-ve-cevap-anahtarlari-yayimlandi/icerik/1704/tr';
const notice = 'https://aol.meb.gov.tr/www/onemli-duyuru/icerik/497/tr';
const examNotice = 'https://aol.meb.gov.tr/meb_iys_dosyalar/2026_10/6acccb9c5d7f1256025767_20_Aral%C4%B1k_2026_Tarihinde_Yap%C4%B1lacak_Yaz%C4%B1l%C4%B1_S%C4%B1nav_Duyurusu.pdf';
const tabs = [['ana','⌂','Ana sayfa'],['dersler','▤','Dersler'],['test','◎','Testler'],['plan','▦','Plan'],['arsiv','◷','Çıkmışlar']];
const lessonTabs = [['konu','Konu anlatımı'],['kart','Tekrar kartları'],['soru','Sorular'],['cikmis','Çıkmışlar']];
const plan = [
  [[544,547],'Edebiyatın kapsamını kur','Her derste önce tema veya ünite girişini oku. Bir tür karşılaştırma tablosu çıkar, ardından 10’ar soru çöz.'],
  [[500,501],'İngilizceyi bağlamda çalış','Her ünite için 5 kelimeyi birer cümlede kullan. Diyalog sorularında cevabı seçmeden önce konuşma amacını söyle.'],
  [[141,142],'İnkılap tarihini sıraya koy','Her ünite için olay, sonuç ve dönemin amacı sütunları oluştur. Tarih kartlarını karışık sırada çağır.'],
  [[116,117],'Din kültüründe kavramları ayır','Ünite özetlerini kapatıp her temel kavramı kendi örneğinle açıkla. Vurguyu soran paragraf soruları çöz.'],
  [[118,126],'Kavramları örnekle tanı','İnanç, ahlak ve felsefe terimleri için benzer iki kavramı yan yana karşılaştır. Yanlış seçeneklerin neden yanlış olduğunu yaz.'],
  [[138,502],'Tarih ve İngilizce kapsamını tamamla','Tarih 6’da 219. sayfadan başlayan kapsamı izle. İngilizce 8’de her dil yapısına bir olumlu ve bir soru cümlesi yaz.'],
  [[544,547,126],'Güncel edebiyat ve felsefe tekrarı','Her tema için bir metin ipucu bul. Edebiyat ve felsefenin güncellenen kapsamına ait özgün soruları çöz.'],
  [[138,116,118],'Yeni kapsam ve eski sorular','Tarih 6 ve Din Kültürü 6’da MEB kapsamını temel al. Benzer kazanımları arşivde aç, öteki soruları biçim alıştırması olarak kullan.'],
  [[117,141,501,547],'1. oturum provası','Oturum 1 denemesini tek oturuşta çöz. Sonra yanlışlarını bilgi, yorum ve dikkatsizlik olarak işaretleyip tekrar et.',1],
  [[544,500,502,142],'2. oturum hazırlığı','Önce yanlış defterine dön. Bir edebî parçayı tür ipuçlarıyla, bir İngilizce parçayı bilgi ve çıkarım ayrımıyla çöz.'],
  [[116,118,126,138,142,500,502,544],'2. oturum provası','Oturum 2 denemesini çöz. Her derste boş veya yanlış kalan sorulardan bir tekrar kartı seç.',2],
  [[544,547,500,501,502],'Kritik kısa tekrar','İşaretli ve süresi gelen kartları bitir. Her İngilizce ünite için bir kalıp ve her edebiyat teması için bir ayırt edici ipucu söyle.'],
  [[], 'Sınav öncesi genel tekrar','Yanlış defterini ve kısa özetleri gözden geçir. Sınav giriş belgeni kontrol et ve ağır yeni çalışma yerine dinlenmeye zaman bırak.'],
];
const storageKey = 'sinav-defteri-aol-2026-v1';
const quizKey = storageKey + '-quiz';
const fresh = () => ({units:{},cards:{},results:{},days:{},last:null});
const main = document.querySelector('main');
const toastBox = document.getElementById('toast');
const importer = document.getElementById('import-file');
let state = loadSaved(storageKey, fresh());
let quiz = loadSaved(quizKey, null);
let toastTimeout;
let cardView = {key:'',index:0,revealed:false,mode:'all'};
let listQuery = '';
let listSession = '';
let archiveCode = '544';
let archiveTopic = '';
let bankCode = '';
let bankUnit = '';
let archive = {periods:[],courses:{}};
const courses = new Map(subjects.map(course => [String(course.code),course]));
const unitMap = new Map();
const cardMap = new Map();
const questionMap = new Map();
const examDate = '2026-12-20';
const datePart = value => new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Istanbul'}).format(value);
const today = () => datePart(new Date());
const dayLabel = day => new Intl.DateTimeFormat('tr-TR',{weekday:'long',month:'long',day:'numeric',timeZone:'Europe/Istanbul'}).format(new Date(day+'T12:00:00+03:00'));
const dayDate = index => '2026-12-' + String(index + 7).padStart(2,'0');
const examDays = () => Math.max(0, Math.round((Date.parse(examDate) - Date.parse(today()))/86400000));
const tr = value => String(value).toLocaleLowerCase('tr-TR').normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/ı/g,'i');
const safe = value => String(value ?? '').replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text = safe;
const hash = (...parts) => '#' + parts.join('/');
const attr = safe;
const link = (url,label,kind='secondary') => `<a class="btn ${kind}" href="${attr(url)}" target="_blank" rel="noopener noreferrer">${text(label)}</a>`;
const navLink = (href,label,kind='secondary') => `<a class="btn ${kind}" href="${href}">${text(label)}</a>`;
const button = (act,label,kind='secondary',val='',extra='') => `<button type="button" class="btn ${kind}" data-act="${act}" data-val="${attr(val)}" ${extra}>${text(label)}</button>`;
const pill = (label,kind='') => `<span class="pill ${kind}">${text(label)}</span>`;
const bar = value => `<div class="progress" role="progressbar" aria-label="İlerleme" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="100"><span style="width:${value}%"></span></div>`;
const sectionTitle = (title,sub='') => `<div class="page-head"><h1>${text(title)}</h1>${sub ? `<p class="muted">${text(sub)}</p>` : ''}</div>`;
const badge = course => {
  const [label,tone,tint] = groups[course.group];
  return `<span class="subject-icon" style="--tone:${tone};--tint:${tint}" aria-hidden="true">${label}</span>`;
};
const picks = (items,count) => shuffle(items).slice(0,count);
const qsFor = (course,unit='') => [...questionMap.values()].filter(question => question.code === course.code && (!unit || question.unit === unit));
const coursePct = course => Math.round(100 * course.units.filter(unit => state.units[unit.id]).length / course.units.length);
const wrongIds = () => [...questionMap.keys()].filter(id => state.results[id]?.last === 'wrong');
const due = ids => ids.filter(id => !state.cards[id] || state.cards[id].due <= today());
const todayPlan = () => Math.max(0, Math.min(12, Math.round((Date.parse(today()) - Date.parse(dayDate(0)))/86400000)));

function loadSaved(key,fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    if (quiz) localStorage.setItem(quizKey, JSON.stringify(quiz));
    else localStorage.removeItem(quizKey);
  } catch { toast('Tarayıcı ilerlemeyi kaydedemedi. Kaynaklar bölümünden bu oturumun yedeğini indirebilirsin.'); }
}
function toast(message) {
  toastBox.textContent = message;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { toastBox.textContent=''; },3200);
}
function shuffle(items) {
  const copy = [...items];
  for (let i=copy.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]] = [copy[j],copy[i]];
  }
  return copy;
}
function selectOptions(items,selected) {
  return items.map(([value,label]) => `<option value="${attr(value)}" ${String(value)===String(selected)?'selected':''}>${text(label)}</option>`).join('');
}
function courseOptions(selected,all='Tüm dersler') {
  return selectOptions([['',all],...subjects.map(c=>[c.code,c.name])],selected);
}
function route() {
  return location.hash.slice(1).split('/').map(value=>{try{return decodeURIComponent(value);}catch{return '';}});
}
function navKey(active) {
  if (active==='ders') return 'dersler';
  if (active==='quiz') return 'test';
  return active;
}
function nav(active) {
  const key = navKey(active);
  const links = tabs.map(([id,icon,label])=>`<a class="nav-item ${key===id?'active':''}" ${key===id?'aria-current="page"':''} href="#${id}"><span class="nav-icon" aria-hidden="true">${icon}</span><span>${label}</span></a>`).join('');
  document.getElementById('desktop-nav').innerHTML = links + `<a class="nav-item ${key==='kaynaklar'?'active':''}" href="#kaynaklar"><span class="nav-icon" aria-hidden="true">◎</span><span>Kaynaklar</span></a>`;
  document.getElementById('mobile-nav').innerHTML = links;
  document.getElementById('crumb').textContent = tabs.find(tab=>tab[0]===key)?.[2] ?? 'Kaynaklar';
}
function lessonRow(course) {
  const visited = coursePct(course);
  return `<a class="lesson-row" href="${hash('ders',course.code)}">${badge(course)}<span><strong>${text(course.name)}</strong><small>${course.session}. oturum · ${course.units.length} konu · ${qsFor(course).length} soru</small></span><span class="go">${visited ? '%'+visited : 'Dersi aç'}</span></a>`;
}
function home() {
  const [codes,title] = plan[todayPlan()];
  const items = codes.length ? codes.map(code=>courses.get(String(code))) : subjects.filter(c=>coursePct(c)<100).slice(0,4);
  const complete = [...unitMap.keys()].filter(id=>state.units[id]).length;
  const accuracy = [...questionMap.keys()].filter(id=>state.results[id]?.last==='right').length;
  const history = state.last && courses.get(String(state.last.code));
  const headline = today()<examDate ? `${examDays()} gün kaldı` : today()===examDate ? 'Bugün sınav günü' : 'Sınav hazırlık arşivin';
  return `<section class="hero"><div><span class="eyebrow">AÖL · 2026–2027 / 1. dönem</span><h1>${headline}</h1><p>20 Aralık sınavı için güncel konular, kısa tekrarlar ve sana özel denemeler.</p><div class="buttons">${navLink(history ? hash('ders',history.code,'konu',state.last.unit||'') : '#plan',history?'Kaldığın yerden devam et':'Çalışmaya başla','primary')}${navLink('#dersler','Derslerim')}</div></div><div class="hero-art" aria-hidden="true"><div class="paper-art paper-back"><i></i><i></i><i></i><i></i></div><div class="paper-art"><i></i><i></i><i></i><i></i><i></i></div><span class="paper-check">✓</span></div></section>
  <div class="metrics">
    <div class="metric"><span class="metric-icon" aria-hidden="true">▤</span><div><strong>${subjects.length}</strong><small>Ders · 36 kredi</small></div></div>
    <div class="metric"><span class="metric-icon" aria-hidden="true" style="--tint:#e1f6ec;--tone:#136650">✓</span><div><strong>${complete}/${unitMap.size}</strong><small>Tamamlanan konu</small></div></div>
    <div class="metric"><span class="metric-icon" aria-hidden="true" style="--tint:#fff0dc;--tone:#8b460b">◎</span><div><strong>${questionMap.size}</strong><small>Çözümlü özgün soru</small></div></div>
  </div>
  <div class="dashboard"><section class="panel"><div class="row-title"><h2>Bugünün planı</h2>${navLink('#plan','Planı gör','text')}</div><p class="muted">${text(title)} · ${text(dayLabel(dayDate(todayPlan())))}</p><div class="dash-list">${items.map(lessonRow).join('') || '<p class="muted">Kısa özetlerini ve yanlış defterini aç.</p>'}</div></section>
  <div class="dash-stack"><section class="panel"><div class="row-title"><h2>Sınav oturumları</h2>${pill('20 Aralık','strong')}</div><div class="schedule">${[1,2].map(s=>`<div class="timebox"><div><strong>${s}. oturum</strong><br><small>${subjects.filter(c=>c.session===s).length} ders</small></div><time datetime="2026-12-20T${s===1?'10':'14'}:00:00+03:00">${s===1?'10.00':'14.00'}</time></div>`).join('')}</div><p class="small muted">Sınav giriş belgesi 15 Aralık’tan itibaren AÖL sisteminde.</p>${navLink('#test','Oturum denemeleri','soft')}</section>
  <section class="panel"><div class="row-title"><h3>Soru ilerlemesi</h3>${pill(accuracy+' doğru','good')}</div>${bar(Math.round(100*accuracy/questionMap.size))}<p class="small muted">${wrongIds().length} soru yanlış defterinde · ${cardMap.size} tekrar kartı</p>${navLink('#test/yanlis','Yanlış defteri','text')}</section></div></div>`;
}
function matchingCourses() {
  const query = tr(listQuery.trim());
  return subjects.filter(course => !listSession || course.session===Number(listSession)).map(course=>{
    const matches = query ? course.units.filter(unit=>tr(unit.title+' '+unit.sections.map(section=>section.title+' '+section.text).join(' ')).includes(query)) : [];
    return {course,matches,hasMatch:!query||tr(course.name+' '+course.code).includes(query)||matches.length};
  }).filter(item=>item.hasMatch);
}
function courseCards() {
  return matchingCourses().map(({course,matches}) => {
    const pct = coursePct(course);
    return `<a class="course-card" href="${matches.length?hash('ders',course.code,'konu',matches[0].id):hash('ders',course.code)}">${badge(course)}<h2>${text(course.name)}</h2>${matches.length?`<span class="search-matches">${text(matches[0].title)}${matches.length>1?' ve '+(matches.length-1)+' konu daha':''}</span>`:''}<div class="card-progress"><small>${course.session}. oturum · ${course.credit} kredi · ${course.units.length} konu</small>${bar(pct)}</div></a>`;
  }).join('') || '<div class="empty panel">Aramaya uyan ders veya konu bulunamadı.</div>';
}
function lessonList() {
  return sectionTitle('Derslerim','Ders adına, koduna veya konuya göre ara.') + `<div class="controls"><label class="grow">Ders veya konu ara<input id="course-search" class="field" type="search" placeholder="Ör. destan, Lozan, 501" value="${attr(listQuery)}"></label><label>Oturum<select class="field" id="course-session">${selectOptions([['','Tüm oturumlar'],[1,'1. oturum'],[2,'2. oturum']],listSession)}</select></label></div><div class="card-grid" id="course-cards">${courseCards()}</div>`;
}
function lessonPage(course,tab,requested) {
  if (!course) return sectionTitle('Ders bulunamadı')+navLink('#dersler','Derslerime dön');
  let body;
  if (tab==='kart') body = cardPanel(course,requested);
  else if (tab==='soru') body = bankPanel(course,requested);
  else if (tab==='cikmis') body = `<div id="archive-results">${archivePanel(course)}</div>`;
  else {
    const open = requested && course.units.some(unit=>unit.id===requested) ? requested : course.units.find(unit=>!state.units[unit.id])?.id ?? course.units[0].id;
    body = `<div class="course-grid"><div class="unit-list">${course.units.map(unit=>`<details class="unit" data-unit="${unit.id}" ${open===unit.id?'open':''}><summary>${state.units[unit.id]?'✓ ':''}${text(unit.title)}<small>${unit.questions.length} soru · ${unit.cards.length} kart</small></summary><div class="unit-body"><p class="lead">${text(unit.summary)}</p>${unit.sections.map(part=>`<section class="article-section"><h3>${text(part.title)}</h3><p>${text(part.text)}</p></section>`).join('')}<div class="pills">${link(course.book+'#page='+unit.page,'Kitapta konuyu aç','text')}</div><div class="buttons">${button('unit',state.units[unit.id]?'Tamamlandı ✓':'Konuyu tamamladım',state.units[unit.id]?'soft':'primary',unit.id,'aria-pressed="'+Boolean(state.units[unit.id])+'"')}${navLink(hash('ders',course.code,'kart',unit.id),'Kartlarla tekrarla')}${button('unit-test','Konu testi','secondary',unit.id)}</div></div></details>`).join('')}</div><aside class="study-lane"><section class="panel"><h2>Nasıl çalışılır?</h2><ol>${course.method.map(item=>`<li>${text(item)}</li>`).join('')}</ol>${link(course.book,'MEB ders kitabı','soft')}</section><section class="panel"><h3>Ders ilerlemesi</h3><p class="small muted">${course.units.filter(u=>state.units[u.id]).length} / ${course.units.length} konu tamamlandı</p>${bar(coursePct(course))}</section></aside></div>`;
  }
  return `<header class="course-head">${badge(course)}<div><span class="eyebrow">${course.code} · ${course.session}. oturum · ${course.credit} kredi</span><h1>${text(course.name)}</h1></div></header><p class="muted">${text(course.scope)}</p><nav class="course-nav" aria-label="Ders içi menü">${lessonTabs.map(([key,label])=>`<a href="${hash('ders',course.code,key)}" class="${tab===key?'active':''}" ${tab===key?'aria-current="page"':''}>${label}</a>`).join('')}</nav>${body}`;
}
function cardPanel(course,unit) {
  const key = String(course.code) + '/' + (unit||'');
  if (cardView.key!==key) cardView = {key,index:0,revealed:false,mode:'all'};
  const ids = course.units.filter(u=>!unit||unit===u.id).flatMap(u=>u.cards.map(c=>c.id));
  const relevant = cardView.mode==='due' ? due(ids) : ids;
  const now = cardMap.get(relevant[cardView.index % Math.max(relevant.length,1)]);
  return `<div class="controls"><label class="grow">Konu<select id="card-unit" class="field" data-code="${course.code}">${selectOptions([['','Tüm konular'],...course.units.map(u=>[u.id,u.title])],unit)}</select></label><label>Göster<select id="card-mode" class="field">${selectOptions([['all','Tüm kartlar'],['due','Tekrarı gelenler']],cardView.mode)}</select></label></div>
  <section class="panel question-card"><div class="row-title"><h2>Tekrar kartları</h2>${pill(due(ids).length+' tekrar bekliyor','strong')}</div>${now?`<p class="small muted">${text(now.title)} · ${cardView.index%relevant.length+1}/${relevant.length}</p><button type="button" class="flash ${cardView.revealed?'revealed':''}" data-act="card-flip" aria-pressed="${cardView.revealed}">${text(cardView.revealed?now.back:now.front)}</button><p class="flash-help small muted">${cardView.revealed?'Kendini değerlendir.':'Cevabı görmek için karta dokun.'}</p><div class="q-nav"><div class="buttons">${button('card-step','Önceki','secondary','-1')}${button('card-step','Sonraki','secondary','1')}</div>${cardView.revealed?`<div class="buttons">${button('card-grade','Yarın tekrar','secondary',now.id+'|again')}${button('card-grade','Hatırladım','primary',now.id+'|know')}</div>`:''}</div>`:'<p class="muted">Bugün bu seçim için tekrar kartı kalmadı. Tüm kartlara geçip tekrar çalışabilirsin.</p>'}</section>`;
}
function bankPanel(course,requested) {
  return `<section class="panel"><h2>${text(course.short)} soru havuzu</h2><p class="muted">${qsFor(course).length} özgün soru. Alıştırmada yanıtını hemen kontrol edebilirsin.</p><div class="buttons">${button('course-test','10 soru çöz','primary',course.code)}${button('all-test','Tüm soruları çöz','secondary',course.code)}${button('course-exam','Ders denemesi','soft',course.code)}</div></section><div class="tiles" style="margin-top:13px">${course.units.map(unit=>`<article class="tile" ${unit.id===requested?'aria-current="true"':''}><h3>${text(unit.title)}</h3><p class="muted">${unit.questions.length} soru</p><div class="buttons">${button('unit-test','Konu testini çöz','secondary',unit.id)}</div></article>`).join('')}</div>`;
}

function archivePanel(course) {
  if (!course) return '<p class="panel">Bir ders seç.</p>';
  const rec = archive.courses[course.code];
  if (!rec) return '<p class="panel">Bu dersin arşiv verisi yüklenemedi.</p>';
  const topics = new Map();
  for (const row of rec.rows) {
    for (const item of row.topics) {
      if (item.fit !== 'current') continue;
      const summary = topics.get(item.topic) || {n:0,dates:new Set()};
      summary.n++;
      summary.dates.add(row.period);
      topics.set(item.topic,summary);
    }
  }
  const rank = [...topics].map(([topic,entry])=>[topic,entry.n,entry.dates.size]).filter(row=>row[2]>1).sort((a,b)=>b[2]-a[2]||b[1]-a[1]);
  const selected = archiveTopic && rank.some(([label])=>label===archiveTopic) ? archiveTopic : '';
  const repeated = rank.length ? `<p class="small muted">Bir başlığa dokunarak ilgili sorulara git.</p><div class="chip-grid">${rank.map(([label,n,periods])=>button('archive-topic',label+' · '+n+' soru / '+periods+' sınav',label===selected?'primary':'soft',label,'aria-pressed="'+(label===selected)+'"')).join('')}</div>` : '<p class="note">Güncel kapsamla çakışan soruları aşağıdaki dizinde incele.</p>';
  return `<div class="exam-grid"><section class="panel"><h2>${text(course.short)} · sınav örüntüsü</h2><p>${text(rec.note)}</p><p class="small muted">Etiketler sorunun ağırlıklı konusunu gösterir. Tekrar sayısı, üç kitapçıkta güncel kapsamla eşleşen sorulara dayanır.</p>${repeated}${selected?button('archive-topic','Bütün soruları göster','text'):''}</section>
   ${rec.rows.map(row=>{
     const period=archive.periods.find(item=>item.id===row.period);
     const url=period.links[row.session-1];
     const shown = selected ? row.topics.filter(item=>item.topic===selected && item.fit==='current') : row.topics;
     if (!shown.length) return '';
     return `<details class="exam-entry" ${selected?'open':''}><summary>${text(period.label)} · ${row.session}. oturum · PDF s. ${row.page}</summary><div class="exam-body"><div class="buttons">${link(url+'#page='+row.page,'Ders sorularını aç','primary')}${link(url+'#page='+row.keyPage,'Cevap anahtarına git')}</div><div class="table-wrap"><table class="table"><thead><tr><th>Soru</th><th>Konu</th><th>Durum</th><th>Yanıt</th></tr></thead><tbody>${shown.map(item=>`<tr><td class="num"><a class="sublink" target="_blank" rel="noopener noreferrer" href="${attr(url+'#page='+item.p)}">${item.n} · s. ${item.p}</a></td><td>${text(item.topic)}</td><td>${item.fit==='old'?pill('Önceki kapsam','old'):item.fit==='partial'?pill('Kısmi eşleşme','warn'):pill('Güncel kapsam','good')}</td><td><details><summary class="answer-toggle">Göster</summary><strong>${text(row.answers[item.n-1])}</strong></details></td></tr>`).join('')}</tbody></table></div></div></details>`;
   }).join('')}</div>`;
}
function archivePage() {
  return sectionTitle('Çıkmış sorular','Aralık 2025, Mart 2026 ve Temmuz 2026 yazılı sınavları.')+`<div class="controls"><label class="grow">Ders seç<select class="field" id="archive-course">${courseOptions(archiveCode,'Bir ders seç')}</select></label></div><div id="archive-results">${archivePanel(courses.get(archiveCode))}</div>`;
}
function dailyPage() {
  return sectionTitle('Çalışma planı','7–19 Aralık için günlük konu, tekrar ve prova planı.')+`<div class="plan-list">${plan.map(([codes,title,description,session],i)=>`<details class="day ${state.days[i]?'done':''}" data-day="${i}" ${i===todayPlan()?'open':''}><summary>${text(dayLabel(dayDate(i)))} · ${text(title)} ${state.days[i]?pill('Tamamlandı','good'):i===todayPlan()?pill('Bugün','strong'):''}</summary><div class="day-body"><p>${text(description)}</p><div class="day-courses">${codes.map(code=>navLink(hash('ders',code),courses.get(String(code)).short,'soft')).join('')}</div><div class="buttons">${session?button('session-test',session+'. oturum denemesi','primary',session):''}${button('day',state.days[i]?'Tamamlandı ✓':'Günü tamamladım','secondary',i,'aria-pressed="'+Boolean(state.days[i])+'"')}</div></div></details>`).join('')}</div>`;
}
function testPage(wrong) {
  const misses = wrongIds();
  if (wrong) {
    return sectionTitle('Yanlış defteri','Son yanıtı yanlış olan sorular burada birikir. Bir soruyu doğru yanıtladığında listeden çıkar.')+`<section class="panel"><h2>${misses.length} soru</h2>${misses.length?button('wrong-test','Yanlışları yeniden çöz','primary'):'<p class="muted">Henüz tekrar edilecek bir yanlışın yok.</p>'}<div class="results">${misses.map(id=>{const q=questionMap.get(id);return `<details class="review-item"><summary>${text(courses.get(String(q.code)).short)} · ${text(q.topic)}</summary><div class="result-body"><p>${text(q.prompt)}</p><p><strong>Doğru yanıt</strong> ${text(q.options[0])}</p><p class="muted">${text(q.explain)}</p>${navLink(hash('ders',q.code,'konu',q.unit),'Konuyu aç','text')}</div></details>`;}).join('')}</div></section>`;
  }
  return sectionTitle('Testler ve denemeler','Alıştırmada anlık çözüm, denemede toplu sonuç.')+`${quiz ? `<div class="note">${quiz.finished?'Son denemenin sonucuna dönebilirsin.':'Açık bir test var.'} ${navLink('#quiz',quiz.finished?'Sonucu aç':'Teste devam et','text')}</div>`:''}<div class="tiles">${[1,2].map(session=>{const n=subjects.filter(c=>c.session===session).length;return `<section class="tile"><span class="eyebrow">${session===1?'10.00':'14.00'} · 20 Aralık</span><h2>${session}. oturum denemesi</h2><p class="muted">${n} ders · ${n*10} özgün soru. Her dersten 10 soru.</p><div class="buttons">${button('session-test','Denemeyi başlat','primary',session)}</div></section>`;}).join('')}</div>
  <section class="panel" style="margin-top:13px"><h2>Soru alıştırması</h2><div class="controls"><label class="grow">Ders<select class="field" id="bank-course">${courseOptions(bankCode)}</select></label><label class="grow">Konu<select class="field" id="bank-unit">${selectOptions([['','Tüm konular'],...(courses.get(bankCode)?.units??[]).map(u=>[u.id,u.title])],bankUnit)}</select></label></div><div class="buttons">${button('bank-test','10 soru çöz','primary')}${navLink('#test/yanlis','Yanlış defterim · '+misses.length)}</div></section>`;
}
function resources() {
  return sectionTitle('Kaynaklar ve ilerleme')+`<div class="resource-list">
  <section class="panel"><h2>Resmî kaynaklar</h2><p>7 Aralık 2026’da kontrol edilen AÖL kitap kapsamı ve üç yakın dönem sınavı kullanıldı. Ders sayfalarında ilgili kitap, Çıkmışlar’da PDF sayfası ve cevap anahtarı var.</p><div class="buttons">${link(catalog,'MEB kitap listesi')}${link(mebArchive,'AÖL soru arşivi')}${link(mebJuly,'Temmuz 2026 kitapçıkları')}${link(notice,'20 Aralık sınavı')}${link(examNotice,'Yazılı sınav duyurusu')}</div></section>
  <section class="panel"><h2>Kapsam ve tekrar</h2><p>Felsefe 4, Tarih 6, Din Kültürü 6 ve Edebiyat 4’te MEB’in sayfa sınırları esas alındı. İnkılap Tarihi 1 ve 2’de resmî ünite ayrımı geçerli. Yabancı Dil 6, 7 ve 8’de İngilizce seçildi.</p><p>Çıkmış soruların etiketleri güncel kapsamla tam, kısmi veya eski eşleşmeyi gösterir. Özgün sorular, aynı biçimlerde çalışmak ve güncel konuları denemek için hazırlandı.</p></section>
  <section class="panel"><h2>İlerlemeyi taşı</h2><p>Okunan konular, kartlar, sonuçlar ve plan bu tarayıcıda saklanır. Tünel adresi değişirse veya başka cihaz kullanırsan buradan bir yedek indirip yeni adreste yükleyebilirsin.</p><div class="buttons">${button('export','İlerlemeyi indir','primary')}${button('import','Yedek yükle')}</div></section></div>`;
}
function allocate(items,n) {
  const units = new Map();
  for (const item of shuffle(items)) {
    if (!units.has(item.unit)) units.set(item.unit,[]);
    units.get(item.unit).push(item);
  }
  for (const qs of units.values()) qs.sort((a,b)=>Number(Boolean(state.results[a.id]))-Number(Boolean(state.results[b.id])));
  const out = [];
  while (out.length < Math.min(n, items.length)) {
    for (const qs of units.values()) {
      if (qs.length && out.length<n) out.push(qs.shift());
    }
  }
  return shuffle(out);
}
function startQuiz(items,title,mode='drill',minutes=0) {
  if (!items.length) return toast('Bu seçimde soru yok.');
  if (quiz && !quiz.finished && !window.confirm('Açık testin yerine yeni bir test başlasın mı?')) return;
  quiz = {
    title,mode,end:minutes?Date.now()+minutes*60000:null,index:0,choices:{},done:{},finished:false,
    items:items.map(item=>({id:item.id,order:shuffle([0,1,2,3])})),
  };
  save();
  if (location.hash==='#quiz') render(true);
  else location.hash='#quiz';
}
function record(id,choice) {
  const result = state.results[id] || {attempts:0,correct:0};
  result.attempts++;
  if (choice===0) result.correct++;
  result.last=choice===0?'right':'wrong';
  state.results[id]=result;
}
function finishQuiz() {
  if (!quiz || quiz.finished) return;
  if (quiz.mode==='exam') {
    for (const {id} of quiz.items) {
      if (Number.isInteger(quiz.choices[id])) record(id,quiz.choices[id]);
    }
  }
  quiz.finished=true;
  save();
  render(route()[0]==='quiz');
}
function score(qs) {
  return qs.reduce((acc,id)=>{
    if (quiz.choices[id]===0) acc.right++;
    else if (Number.isInteger(quiz.choices[id])) acc.wrong++;
    else acc.blank++;
    return acc;
  },{right:0,wrong:0,blank:0});
}
function quizResult() {
  const ids = quiz.items.map(item=>item.id);
  const total = score(ids);
  const breakdown = Array.from(new Set(ids.map(id=>questionMap.get(id).code))).map(code=>{
    const set = ids.filter(id=>questionMap.get(id).code===code);
    const part = score(set);
    return `<tr><td>${text(courses.get(String(code)).short)}</td><td>${part.right}/${set.length}</td><td>${part.wrong}</td><td>${part.blank}</td><td>${Math.round(100*part.right/set.length)}</td></tr>`;
  }).join('');
  return sectionTitle('Test sonucu',quiz.title)+`<div class="metrics"><div class="metric"><div><strong>${total.right}/${ids.length}</strong><small>Doğru</small></div></div><div class="metric"><div><strong>${total.wrong}</strong><small>Yanlış</small></div></div><div class="metric"><div><strong>${total.blank}</strong><small>Boş</small></div></div></div><section class="panel"><h2>Ders sonuçları</h2><div class="table-wrap"><table class="table"><thead><tr><th>Ders</th><th>Doğru</th><th>Yanlış</th><th>Boş</th><th>Puan</th></tr></thead><tbody>${breakdown}</tbody></table></div><div class="buttons" style="margin-top:12px">${navLink('#test/yanlis','Yanlış defterini aç','primary')}${navLink('#test','Testlere dön')}</div></section><div class="results">${ids.map((id,i)=>{
    const q=questionMap.get(id);
    const choice=quiz.choices[id];
    return `<details class="review-item"><summary>${i+1}. ${text(q.topic)} · ${choice===0?'Doğru':Number.isInteger(choice)?'Yanlış':'Boş'}</summary><div class="result-body">${q.passage?`<p class="passage">${text(q.passage)}</p>`:''}<p>${text(q.prompt)}</p><p><strong>Yanıtın</strong> ${text(q.options[choice]??'Boş')}</p><p><strong>Doğru yanıt</strong> ${text(q.options[0])}</p><p class="muted">${text(q.explain)}</p>${navLink(hash('ders',q.code,'konu',q.unit),'Konuyu aç','text')}</div></details>`;
  }).join('')}</div>`;
}
function quizPage() {
  if (!quiz) return testPage(false);
  if (quiz.finished) return quizResult();
  const current=quiz.items[quiz.index];
  const q=questionMap.get(current.id);
  const selected=quiz.choices[q.id];
  const checked=Boolean(quiz.done[q.id]);
  const drill=quiz.mode==='drill';
  const count=Object.keys(drill?quiz.done:quiz.choices).length;
  return `<section class="panel question-card"><div class="qstate"><div><span class="eyebrow">${text(quiz.title)}</span><strong>Soru ${quiz.index+1} / ${quiz.items.length}</strong></div>${quiz.end?'<span class="q-clock" id="clock" aria-label="Kalan süre"></span>':''}</div>${bar(Math.round(count/quiz.items.length*100))}<div class="pills">${pill(courses.get(String(q.code)).short,'strong')}${pill(q.type)}${drill?pill(q.topic):''}</div>${q.passage?`<p class="passage">${text(q.passage)}</p>`:''}<h1 class="question-title" id="question-prompt">${text(q.prompt)}</h1><div class="options" role="group" aria-labelledby="question-prompt">${current.order.map((o,index)=>`<button type="button" class="option ${checked&&o===0?'correct':checked&&o===selected?'wrong':o===selected?'selected':''}" data-act="answer" data-val="${o}" aria-pressed="${o===selected}" ${checked?'disabled':''}><span class="letter">${'ABCD'[index]}</span><span>${text(q.options[o])}</span></button>`).join('')}</div>
  ${checked?`<div class="feedback ${selected!==0?'wrong':''}" role="status"><strong>${selected===0?'Doğru yanıt':'Yanlış yanıt'}</strong><p>${text(q.explain)}</p>${navLink(hash('ders',q.code,'konu',q.unit),'Konuyu aç','text')}</div>`:''}
  <div class="q-nav"><div class="buttons">${button('jump','Önceki','secondary',quiz.index-1,quiz.index===0?'disabled':'')}${button('jump','Sonraki','secondary',quiz.index+1,quiz.index===quiz.items.length-1?'disabled':'')}</div><div class="buttons">${drill&&!checked?button('check','Yanıtı kontrol et','primary','',Number.isInteger(selected)?'':'disabled'):''}${button('finish','Testi bitir',quiz.index+1===quiz.items.length?'primary':'soft')}</div></div>
  <details style="margin-top:10px" ${quiz.items.length<=15?'open':''}><summary class="small muted">Soru listesi · ${count} yanıt</summary><div class="jump">${quiz.items.map(({id},index)=>`<button type="button" aria-label="Soru ${index+1}${Number.isInteger(quiz.choices[id])?', işaretli':''}" class="${index===quiz.index?'current':Number.isInteger(quiz.choices[id])?'done':''}" data-act="jump" data-val="${index}">${index+1}</button>`).join('')}</div></details></section>`;
}
function tick() {
  if (!quiz?.end || quiz.finished) return;
  const seconds=Math.max(0,Math.ceil((quiz.end-Date.now())/1000));
  const display=document.getElementById('clock');
  if (display) display.textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
  if (!seconds) finishQuiz();
}
function render(reset=false) {
  let [view,part,tab='konu',unit=''] = route();
  view=view||'ana';
  nav(view);
  const course=courses.get(part);
  const markup={
    ana:home,
    dersler:lessonList,
    ders:()=>lessonPage(course,lessonTabs.some(([id])=>id===tab)?tab:'konu',unit),
    arsiv:archivePage,
    plan:dailyPage,
    test:()=>testPage(part==='yanlis'),
    quiz:quizPage,
    kaynaklar:resources,
  };
  main.innerHTML=(Object.hasOwn(markup,view)?markup[view]:home)();
  main.setAttribute('aria-busy','false');
  if (reset) {
    window.scrollTo(0,0);
    main.focus({preventScroll:true});
  }
  if (view==='quiz') tick();
}
function importState(raw) {
  if (raw?.version!==1 || !raw.data || typeof raw.data!=='object') throw new Error('Yedek biçimi tanınamadı.');
  const next=fresh();
  for (const id of unitMap.keys()) if (raw.data.units?.[id]===true) next.units[id]=true;
  for (const id of cardMap.keys()) {
    const c=raw.data.cards?.[id];
    if (c && /^\d{4}-\d{2}-\d{2}$/.test(c.due) && Number.isInteger(c.streak) && c.streak>=0) next.cards[id]={due:c.due,streak:Math.min(c.streak,99)};
  }
  for (const id of questionMap.keys()) {
    const q=raw.data.results?.[id];
    if (q && ['right','wrong'].includes(q.last) && Number.isInteger(q.attempts) && Number.isInteger(q.correct) && q.attempts>0 && q.correct>=0 && q.correct<=q.attempts) next.results[id]={attempts:q.attempts,correct:q.correct,last:q.last};
  }
  for (let i=0;i<plan.length;i++) if (raw.data.days?.[i]===true) next.days[i]=true;
  const last=raw.data.last;
  if (last && courses.has(String(last.code)) && (!last.unit||unitMap.get(last.unit)?.code===Number(last.code))) next.last={code:Number(last.code),unit:last.unit||''};
  return next;
}
function exportState() {
  const blob = new Blob([JSON.stringify({version:1,data:state},null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const anchor=document.createElement('a');
  anchor.href=url;
  anchor.download='sinav-defteri-'+today()+'.json';
  anchor.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function installEvents() {
  window.addEventListener('hashchange',()=>{
    const [view,code,,unit]=route();
    if (view==='ders' && courses.has(code)) {
      state.last={code:Number(code),unit:unitMap.has(unit)?unit:''};
      save();
    }
    render(true);
  });
  main.addEventListener('input',event=>{
    if (event.target.id==='course-search') {
      listQuery=event.target.value;
      document.getElementById('course-cards').innerHTML=courseCards();
    }
  });
  main.addEventListener('change',event=>{
    const el=event.target;
    if (el.id==='course-session') { listSession=el.value; document.getElementById('course-cards').innerHTML=courseCards(); }
    if (el.id==='card-unit') location.hash=hash('ders',el.dataset.code,'kart',el.value);
    if (el.id==='card-mode') { cardView.mode=el.value; cardView.index=0; cardView.revealed=false; render(); document.getElementById('card-mode')?.focus(); }
    if (el.id==='bank-course') { bankCode=el.value; bankUnit=''; render(); document.getElementById('bank-course')?.focus(); }
    if (el.id==='bank-unit') bankUnit=el.value;
    if (el.id==='archive-course') { archiveCode=el.value; archiveTopic=''; document.getElementById('archive-results').innerHTML=archivePanel(courses.get(archiveCode)); }
  });
  main.addEventListener('toggle',event=>{
    const id=event.target.dataset?.unit;
    if (event.target.open && unitMap.has(id)) {
      const [view,code,,requested] = route();
      if (view==='ders' && !requested) {
        state.last={code:Number(code),unit:id};
        save();
      }
    }
  },true);
  importer.addEventListener('change',async()=>{
    try {
      const file=importer.files[0];
      if (!file) return;
      if (file.size>2000000) throw new Error('Yedek dosyası çok büyük.');
      const next=importState(JSON.parse(await file.text()));
      if (!window.confirm('Bu tarayıcıdaki ilerleme, yüklediğin yedekle değişsin mi?')) return;
      state=next;
      quiz=null;
      save();
      render();
      toast('İlerleme yüklendi.');
    } catch (error) { toast(error.message || 'Yedek okunamadı.'); }
    finally { importer.value=''; }
  });
  main.addEventListener('click',event=>{
    const el=event.target.closest('[data-act]');
    if (!el) return;
    const {act,val}=el.dataset;
    const unit=unitMap.get(val);
    const course=courses.get(val);
    if (act==='archive-topic') {
      archiveTopic=archiveTopic===val?'':val;
      const archiveResults=el.closest('#archive-results');
      const [view,code]=route();
      archiveResults.innerHTML=archivePanel(courses.get(view==='ders'?code:archiveCode));
      const active=[...archiveResults.querySelectorAll('[data-act="archive-topic"]')].find(item=>item.dataset.val===val);
      (active||archiveResults.querySelector('[data-act="archive-topic"]'))?.focus();
    }
    if (act==='unit' && unit) {
      state.units[val]=!state.units[val];
      state.last={code:unit.code,unit:val};
      save();
      el.textContent=state.units[val]?'Tamamlandı ✓':'Konuyu tamamladım';
      el.setAttribute('aria-pressed',String(Boolean(state.units[val])));
      const summary=el.closest('details').querySelector('summary');
      summary.firstChild.textContent=(state.units[val]?'✓ ':'')+unit.title;
      const meter=main.querySelector('.study-lane .progress');
      meter.setAttribute('aria-valuenow',coursePct(courses.get(String(unit.code))));
      meter.firstElementChild.style.width=coursePct(courses.get(String(unit.code)))+'%';
      meter.previousElementSibling.textContent=courses.get(String(unit.code)).units.filter(u=>state.units[u.id]).length+' / '+courses.get(String(unit.code)).units.length+' konu tamamlandı';
      toast(state.units[val]?'Konu tamamlandı.':'Konu yeniden açıldı.');
    }
    if (act==='day') {
      state.days[val]=!state.days[val];
      save();
      render();
      const detail=main.querySelector('[data-day="'+val+'"]');
      detail.open=true;
      detail.querySelector('summary').focus();
    }
    if (act==='card-flip') { cardView.revealed=!cardView.revealed; render(); main.querySelector('.flash')?.focus(); }
    if (act==='card-step') {
      const [,currentCode,,filter]=route();
      const cards=courses.get(currentCode).units.filter(u=>!filter||u.id===filter).flatMap(u=>u.cards.map(c=>c.id));
      const length=(cardView.mode==='due'?due(cards):cards).length;
      cardView.index=(cardView.index+Number(val)+length)%Math.max(length,1);
      cardView.revealed=false;render();main.querySelector('.flash')?.focus();
    }
    if (act==='card-grade') {
      const [id,rating]=val.split('|');
      const prev=state.cards[id];
      const streak=rating==='know'?(prev?.streak||0)+1:0;
      const days=[1,2,4,7,12][Math.min(streak,4)];
      const when=new Date(new Date(today()+'T12:00:00+03:00').getTime()+days*86400000);
      state.cards[id]={streak,due:datePart(when)};
      if (cardView.mode==='all') cardView.index++;
      cardView.revealed=false;save();render();main.querySelector('.flash')?.focus();toast('Tekrar tarihi kaydedildi.');
    }
    if (act==='unit-test' && unit) startQuiz(shuffle(unit.questions),unit.title);
    if (act==='course-test' && course) startQuiz(allocate(qsFor(course),10),course.short+' · Alıştırma');
    if (act==='all-test' && course) startQuiz(shuffle(qsFor(course)),course.short+' · Soru havuzu');
    if (act==='course-exam' && course) startQuiz(allocate(qsFor(course),10),course.short+' · Deneme','exam',15);
    if (act==='session-test') {
      const items=subjects.filter(c=>c.session===Number(val)).flatMap(c=>allocate(qsFor(c),10));
      startQuiz(items,val+'. oturum denemesi','exam',Math.round(items.length*1.25));
    }
    if (act==='bank-test') {
      const course=courses.get(bankCode);
      const items=course ? qsFor(course,bankUnit) : [...questionMap.values()];
      startQuiz(allocate(items,10),course?course.short+' · Alıştırma':'Karma alıştırma');
    }
    if (act==='wrong-test') startQuiz(wrongIds().map(id=>questionMap.get(id)),'Yanlış defteri');
    if (act==='answer' && quiz && !quiz.finished) {
      const id=quiz.items[quiz.index].id;
      if (!quiz.done[id]) { quiz.choices[id]=Number(val);save();render();main.querySelector('.option[data-val="'+val+'"]')?.focus({preventScroll:true}); }
    }
    if (act==='check' && quiz && !quiz.finished) {
      const id=quiz.items[quiz.index].id;
      const choice=quiz.choices[id];
      if (Number.isInteger(choice) && !quiz.done[id]) { quiz.done[id]=true;record(id,choice);save();render();main.querySelector('.feedback')?.scrollIntoView({block:'nearest'}); }
    }
    if (act==='jump' && quiz) {
      const index=Number(val);
      if (index>=0 && index<quiz.items.length) { quiz.index=index;save();render(true); }
    }
    if (act==='finish' && quiz) {
      const finished=Object.keys(quiz.mode==='drill'?quiz.done:quiz.choices).length;
      if (finished===quiz.items.length || window.confirm((quiz.items.length-finished)+' tamamlanmamış soru var. Test bitsin mi?')) {
        if (quiz.mode==='drill') for (const id of Object.keys(quiz.choices)) if (!quiz.done[id]) delete quiz.choices[id];
        finishQuiz();
      }
    }
    if (act==='export') exportState();
    if (act==='import') importer.click();
  });
  setInterval(tick,1000);
}
async function loadJson(url) {
  const response=await fetch(url);
  if (!response.ok) throw new Error(url+' yüklenemedi.');
  return response.json();
}
async function init() {
  try {
    const data=await Promise.all([...subjects.map(c=>loadJson('data/'+c.code+'.json')),loadJson('data/arsiv.json')]);
    subjects.forEach((course,i)=>{
      Object.assign(course,data[i]);
      course.units.forEach((unit,j)=>{
        unit.id=course.code+'-'+(j+1);
        unit.code=course.code;
        unitMap.set(unit.id,unit);
        unit.cards.forEach((card,k)=>{
          card.id=unit.id+'-c'+(k+1);
          card.title=unit.title;
          cardMap.set(card.id,card);
        });
        unit.questions.forEach((question,k)=>{
          question.id=unit.id+'-q'+(k+1);
          question.code=course.code;
          question.unit=unit.id;
          question.topic=unit.title;
          questionMap.set(question.id,question);
        });
      });
    });
    archive=data.at(-1);
    if (quiz && (!quiz.items?.length || !quiz.items.every(item=>questionMap.has(item.id)))) quiz=null;
    installEvents();
    render();
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});
  } catch (error) {
    main.setAttribute('aria-busy','false');
    main.innerHTML=`<section class="error"><h1>Çalışma alanı açılamadı</h1><p>${text(error.message)} Uygulamayı başlatma betiği üzerinden tekrar aç.</p><a class="btn primary" href="./">Tekrar dene</a></section>`;
  }
}
init();

