/* Dashboard Yayasan Arrisalah - logika aplikasi. Data titik: data/points.json */

const $=s=>document.querySelector(s);
const PL=`Aceh|آتشيه|96.7|4.6
Sumatera Utara|سومطرة الشمالية|99|2.1
Sumatera Barat|سومطرة الغربية|100.5|-0.9
Riau|رياو|101.7|0.5
Kepulauan Riau|جزر رياو|104.5|1
Jambi|جامبي|103|-1.6
Sumatera Selatan|سومطرة الجنوبية|104|-3.3
Bengkulu|بنغكولو|102.3|-3.8
Lampung|لامبونغ|105.2|-4.8
Bangka Belitung|جزر بانغكا بيليتونغ|106.5|-2.7
DKI Jakarta|جاكرتا العاصمة الخاصة|106.8|-6.2
Banten|بانتن|106|-6.5
Jawa Barat|جاوة الغربية|107.6|-6.9
Jawa Tengah|جاوة الوسطى|110|-7.2
DI Yogyakarta|يوجياكارتا الخاصة|110.4|-7.9
Jawa Timur|جاوة الشرقية|112.5|-7.6
Bali|بالي|115.1|-8.4
Nusa Tenggara Barat|نوسا تنجارا الغربية|117.4|-8.6
Nusa Tenggara Timur|نوسا تنجارا الشرقية|121|-9.5
Kalimantan Barat|كاليمانتان الغربية|110.5|0
Kalimantan Tengah|كاليمانتان الوسطى|113.5|-1.7
Kalimantan Selatan|كاليمانتان الجنوبية|115.3|-3
Kalimantan Timur|كاليمانتان الشرقية|116.5|0.5
Kalimantan Utara|كاليمانتان الشمالية|116|3
Sulawesi Utara|سولاويسي الشمالية|124.8|1.4
Gorontalo|غورونتالو|122.4|0.7
Sulawesi Tengah|سولاويسي الوسطى|120.8|-1.4
Sulawesi Barat|سولاويسي الغربية|119.4|-2.5
Sulawesi Selatan|سولاويسي الجنوبية|119.9|-3.7
Sulawesi Tenggara|سولاويسي الجنوبية الشرقية|122|-4
Maluku Utara|مالوكو الشمالية|127.8|1.6
Maluku|مالوكو|129|-3.2
Papua Barat Daya|بابوا الجنوبية الغربية|131.5|-1.2
Papua Barat|بابوا الغربية|133.5|-1.3
Papua|بابوا|138|-2.7
Papua Tengah|بابوا الوسطى|136|-3.8
Papua Pegunungan|بابوا الجبلية|139|-4.4
Papua Selatan|بابوا الجنوبية|139.5|-7
Malaysia|ماليزيا (خارج إندونيسيا)
China|الصين`.split('\n').map(l=>{const a=l.split('|');return{id:a[0],ar:a[1],lon:a[2]?+a[2]:null,lat:+a[3]}});
const PM=Object.fromEntries(PL.map(p=>[p.id,p]));
const LAND=[[[95.3,5.6],[98,4],[100.5,2],[104,-1],[106,-3],[105.8,-5.8],[104,-5.5],[101.5,-3.2],[98.5,0.5],[95.5,3.5]],[[105.2,-6.8],[108,-6.2],[111,-6.4],[114.5,-7.7],[114.4,-8.7],[110,-8.2],[106.5,-7.5]],[[109,1.8],[111,1.5],[114,4.2],[117.5,6],[119,5],[117.5,1.5],[116.5,-1.5],[116,-3.8],[114.5,-4],[111,-3.2],[110,-2.5],[109,-0.5]],[[120,1],[124.9,1.6],[125,1.1],[123,0.5],[121,0.8],[121.5,-1],[123.2,-0.8],[123,-1.8],[121.8,-2.5],[122.8,-4],[121.5,-4.8],[120.4,-3.2],[120.4,-5.6],[119.5,-5.5],[119.3,-3],[119.8,0]],[[131,-0.9],[134,-0.8],[135,-3.3],[138,-1.8],[141,-2.6],[141,-9],[138.5,-8.3],[137.5,-5],[133,-4],[132.5,-2.5]],[[115,-8.1],[121,-8.4],[124,-9.5],[119,-9],[115,-8.7]]];
const SEC=[
{k:'dakwah',ic:'🕌',t:'Program Dakwah|البرنامج الدعوي',st:[['dai','Jumlah Da’i Binaan|عدد الدعاة'],['khutbah','Jumlah Khutbah|عدد الخطب'],['ceramah','Jumlah Ceramah|عدد المحاضرات'],['kajian','Kajian Ilmiah|الدروس العلمية'],['daurah','Daurah Ilmiah|الدورات العلمية'],['muallaf','Jumlah Muallaf|عدد المسلمين الجدد'],['masjid','Masjid Yayasan Ditempati Da’i|مساجد المؤسسة التي يقيم فيها الدعاة'],['stai','Siswa Terdaftar di STAI dari Da’i|طلاب مسجَّلون في STAI عن طريق الدعاة'],['bangun','Lokasi Pembangunan Masjid via Da’i|مواقع بناء المساجد عبر الدعاة'],['hafal','Mad’u Hafal Al-Qur’an dari Da’i|المدعوّون الحافظون للقرآن'],['kafalah','Da’i Kafalah Duat|دعاة كفالة الدعاة'],['isyraf','Da’i Isyraf Dakwi|دعاة الإشراف الدعوي'],['khAll','Khutbah Jum’at (Kumulatif Portal)|خطب الجمعة (تراكمي)'],['ceAll','Ceramah & Kajian (Kumulatif Portal)|المحاضرات والدروس (تراكمي)']],rl:'Daerah Penyebaran Dakwah & Penerima Manfaat|مناطق الدعوة وعدد المستفيدين'},
{k:'sosial',ic:'🤝',t:'Program Sosial Kemanusiaan|البرنامج الاجتماعي والإنساني',st:[['sumur','Jumlah Sumur (Titik)|عدد الآبار (نقطة)'],['ifthar','Ifthar / Paket Buka Puasa (Porsi)|إفطار صائم (وجبة)'],['kurban','Penyebaran Kurban (Domba)|توزيع الأضاحي (رأس)'],['sembako','Paket Sembako|السلال الغذائية'],['nikah','Bantuan Nikah (Orang)|مساعدة الزواج (شخص)']],rl:'Daerah Pembagian|مناطق التوزيع'},
{k:'maqra',ic:'📖',t:'Al-Maqra’ah (Tahfizh Online)|المقرأة (تحفيظ عن بُعد)',st:[['peserta','Jumlah Peserta|عدد المشاركين'],['target','Peserta Mencapai Target (Lulus)|المشاركون الذين حققوا الهدف (المجتازون)'],['hafal','Peserta Hafal Al-Qur’an|المشاركون الحافظون للقرآن'],['tahfizh','Halaqah Tahfizh|حلقة التحفيظ'],['tahsin','Halaqah Tahsin|حلقة التحسين'],['hadits','Halaqah Hafalan Hadits|حلقة حفظ الأحاديث']],rl:'Daerah Penyebaran Peserta|مناطق انتشار المشاركين'},
{k:'dist',ic:'📚',t:'Distribusi Al-Qur’an & Buku Islami|توزيع المصاحف والكتب الإسلامية',st:[['m30','Distribusi Mushaf 30 Juz (Mushaf)|توزيع المصحف كاملاً'],['mj','Distribusi Mushaf Per Juz (Mushaf)|توزيع المصحف مجزّأً'],['iqra','Distribusi Buku Iqra (Mushaf)|توزيع كتب إقرأ']],rl:'Daerah Penyebaran|مناطق الانتشار'}];
const UI={id:{title:'Dashboard Program Yayasan|لوحة برامج المؤسسة',sub:'Ringkasan capaian, penerima manfaat & peta penyebaran',tb:'Total Penerima Manfaat',tp:'Wilayah Terjangkau',tm:'Peserta Al-Maqra’ah',tu:'Muallaf',region:'Daerah',val:'Jumlah',note:'Keterangan',admin:'Admin',out:'Keluar',lang:'العربية',noData:'Belum ada data. Admin dapat menambahkan lewat tombol ＋ atau impor Excel.',tgt:'Target',rec:'Penerima',pct:'tercapai',titles:'Judul Ceramah yang Disampaikan',add:'＋ Tambah',save:'Simpan',del:'Hapus',cancel:'Batal',login:'Masuk Admin',em:'Email',pw:'Kata sandi',go:'Masuk',goog:'Masuk dengan Google',bad:'Email/kata sandi salah',tpl:'⬇ Template Excel',exp:'⬇ Ekspor Data',imp:'⬆ Impor Excel/CSV ke',rst:'Reset',mode:'Mode admin aktif',ok:'Data tersimpan',cat:'Kategori',name:'Nama',unit:'Aktivitas',ben:'Penerima Manfaat',prov:'Provinsi',sure:'Yakin?',impok:'Impor selesai: baris',gdemo:'Mode demo: masukkan email Google Anda',fld:'Titik Lapangan|',all:'Semua Provinsi',q:'Cari nama, kota…',tab:'Sumur Binaan|Masjid Binaan|Da’i Binaan',tot:'Total',pg:'Hal.',loc:'Lokasi',gps:'Koordinat',det:'Detail',st:'Status',tcap:'titik',imp2:'⬆ Impor titik (Excel/CSV UTF-8)',skip:'dilewati',ptc:'Pilih OK untuk MENAMBAHKAN ke data yang ada, Batal untuk MENGGANTI semua data tab ini'},
ar:{title:'لوحة برامج المؤسسة|لوحة برامج المؤسسة',sub:'ملخص الإنجازات والمستفيدين وخريطة الانتشار',tb:'إجمالي المستفيدين',tp:'المناطق المشمولة',tm:'مشاركو المقرأة',tu:'المسلمون الجدد',region:'المنطقة',val:'العدد',note:'ملاحظات',admin:'المشرف',out:'خروج',lang:'Indonesia',noData:'لا توجد بيانات بعد. يمكن للمشرف إضافتها بزر ＋ أو باستيراد ملف Excel.',tgt:'الهدف',rec:'المستفيدون',pct:'منجز',titles:'عناوين المحاضرات المُلقاة',add:'＋ إضافة',save:'حفظ',del:'حذف',cancel:'إلغاء',login:'دخول المشرف',em:'البريد الإلكتروني',pw:'كلمة المرور',go:'دخول',goog:'الدخول عبر Google',bad:'بيانات الدخول غير صحيحة',tpl:'⬇ قالب Excel',exp:'⬇ تصدير البيانات',imp:'⬆ استيراد Excel/CSV إلى',rst:'إعادة ضبط',mode:'وضع المشرف مفعّل',ok:'تم الحفظ',cat:'التصنيف',name:'الاسم',unit:'الأنشطة',ben:'المستفيدون',prov:'المنطقة',sure:'هل أنت متأكد؟',impok:'تم الاستيراد: عدد الصفوف',gdemo:'وضع تجريبي: أدخل بريد Google',fld:'|نقاط العمل الميداني',all:'كل المحافظات',q:'ابحث بالاسم أو المدينة…',tab:'الآبار|المساجد|الدعاة',tot:'الإجمالي',pg:'ص.',loc:'الموقع',gps:'الإحداثيات',det:'التفاصيل',st:'الحالة',tcap:'نقطة',imp2:'⬆ استيراد النقاط (Excel/CSV UTF-8)',skip:'تم تجاوزها',ptc:'موافق = إضافة إلى البيانات الحالية، إلغاء = استبدال كل بيانات هذا التبويب'}};

let PTS={sumur:[],masjid:[],dai:[]};
const pt={tab:'sumur',prov:'',q:'',pg:0};try{const x=JSON.parse(localStorage.getItem('yys_pts2'));if(x&&x.sumur)window.PTSO=x}catch(e){}
const savePts=()=>{try{localStorage.setItem('yys_pts2',JSON.stringify(PTS))}catch(e){alert('Storage full')}};
const TABS=['sumur','masjid','dai'];
function ptShell(){const names=U('tab').split('|'),nm=lang==='ar'?names[0].split('|')[0]:names[0];
const tl=lang==='ar'?['الآبار','المساجد','الدعاة']:['Sumur Binaan','Masjid Binaan','Da’i Binaan'];
const ps=[...new Set(PTS[pt.tab].map(r=>r[2]))].sort((a,b)=>PL[a].id<PL[b].id?-1:1);
return `<section id="fld"><h2><i>📍</i>${L(U('fld'))}</h2><div class="tabs">${TABS.map((k,i)=>`<button class="btn ${k===pt.tab?'':'o'}" data-act="ptab" data-k="${k}">${tl[i]} (${F(PTS[k].length)})</button>`).join('')}</div><div class="card tcard"><div id="ptm"></div><div class="ctl"><input id="pq" placeholder="${U('q')}" value="${pt.q}"><select id="pp"><option value="">${U('all')}</option>${ps.map(i=>`<option value="${i}" ${String(i)===String(pt.prov)?'selected':''}>${lang==='ar'?PL[i].ar:PL[i].id}</option>`).join('')}</select></div>${admin?`<div class="ctl"><button class="btn" data-act="ep" data-i="-1">${U('add')}</button><button class="btn o" data-act="ptpl">${U('tpl')}</button><button class="btn o" data-act="pexp">${U('exp')}</button><label class="btn o">${U('imp2')}<input type="file" id="pfile" accept=".xlsx,.xls,.csv" hidden></label></div>`:''}<div id="ptb"></div></div></section>`}
function ptList(){const q=pt.q.toLowerCase();return PTS[pt.tab].map((r,i)=>[r,i]).filter(([r])=>(pt.prov===''||r[2]==pt.prov)&&(!q||(r[0]+r[1]+r[3]+r[6]).toLowerCase().includes(q)))}
function drawPts(){const l=ptList(),n=10,pgs=Math.max(1,Math.ceil(l.length/n));pt.pg=Math.max(0,Math.min(pt.pg,pgs-1));
const cls=pt.tab==='masjid'?'m':pt.tab==='dai'?'d':'';let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;l.forEach(([r])=>{x0=Math.min(x0,r[5]);x1=Math.max(x1,r[5]);y0=Math.min(y0,-r[4]);y1=Math.max(y1,-r[4])});
if(!l.length){x0=95;x1=141;y0=-6;y1=11}const pad=Math.max(.5,(x1-x0)*.06),w=Math.max(2,x1-x0+2*pad),h=Math.max(1,y1-y0+2*pad),cx=(x0+x1)/2,cy=(y0+y1)/2,W=Math.max(w,h*2),H=W/2,rr=W/230;
let g='';for(let a=Math.ceil(cx-W/2);a<cx+W/2;a+=Math.max(1,Math.round(W/12)))g+=`<line class="gr" x1="${a}" x2="${a}" y1="${cy-H/2}" y2="${cy+H/2}"/>`;for(let b=Math.ceil(cy-H/2);b<cy+H/2;b+=Math.max(1,Math.round(W/12)))g+=`<line class="gr" y1="${b}" y2="${b}" x1="${cx-W/2}" x2="${cx+W/2}"/>`;
if(window.L)leafPts(l,cls);else $('#ptm').innerHTML=`<svg class="map pm" viewBox="${cx-W/2} ${cy-H/2} ${W} ${H}">${g}${l.map(([r,i])=>`<circle class="pdot ${cls}" data-k="${pt.tab}" data-i="${i}" data-t="${r[0].replace(/"/g,'')}" cx="${r[5]}" cy="${-r[4]}" r="${rr}"/>`).join('')}</svg>`;
const rows=l.slice(pt.pg*n,pt.pg*n+n).map(([r,i],j)=>`<tr class="rw"><td>${pt.pg*n+j+1}</td><td><b>${r[0]}</b>${r[1]?`<br><small dir="rtl" style="color:var(--mu)">${r[1]}</small>`:''}</td><td>${r[3]}<br><small style="color:var(--mu)">${pn(PL[r[2]].id)}</small></td><td><small>${r[4]}, ${r[5]}</small></td><td><small>${r[6]}</small></td><td><small>${r[7]}</small></td>${admin?`<td><button class="ed" style="position:static" data-act="ep" data-i="${i}">✏️</button></td>`:''}</tr>`).join('');
$('#ptb').innerHTML=`<div class="tw"><table><tr><th>#</th><th>${U('name')}</th><th>${U('loc')}</th><th>${U('gps')}</th><th>${U('det')}</th><th>${U('st')}</th>${admin?'<th></th>':''}</tr>${rows}</table></div><div class="ctl" style="align-items:center;justify-content:space-between"><span>${U('tot')}: <b>${F(l.length)}</b> ${U('tcap')}</span><span><button class="btn o" data-act="ppg" data-d="-1">‹</button> ${U('pg')} ${pt.pg+1}/${pgs} <button class="btn o" data-act="ppg" data-d="1">›</button></span></div>`}
document.addEventListener('input',e=>{if(e.target.id==='pq'){pt.q=e.target.value;pt.pg=0;drawPts()}});
document.addEventListener('change',e=>{if(e.target.id==='pp'){pt.prov=e.target.value;pt.pg=0;drawPts()}});
function fc(v,lo,hi,ks){let t=String(v??'').trim().replace(/,00$/,'');if(/^-?\d+,\d+$/.test(t))t=t.replace(',','.');if((t.match(/\./g)||[]).length<=1){const x=parseFloat(t);if(x>=lo&&x<=hi)return x}const ng=t[0]==='-',dg=t.replace(/\D/g,'');for(const k of ks)if(dg.length>k){let x=parseFloat(dg.slice(0,k)+'.'+dg.slice(k));if(ng)x=-x;if(x>=lo&&x<=hi)return x}return null}
function editPt(i){const r=i>=0?[...PTS[pt.tab][i]]:['','',+pt.prov||0,'','','','','ACTIVE'];
const m=modal(`<h3>📍</h3><label>${U('name')} (ID)</label><input id="a" value="${r[0]}"><label>${U('name')} (AR)</label><input id="b" dir="rtl" value="${r[1]}"><label>${U('prov')}</label><select id="p">${PL.map((p,j)=>`<option value="${j}" ${j==r[2]?'selected':''}>${lang==='ar'?p.ar:p.id}</option>`).join('')}</select><label>${U('loc')}</label><input id="c" value="${r[3]}"><label>${U('gps')} (lat, lon)</label><div class="row" style="margin:0"><input id="la" value="${r[4]}"><input id="lo" value="${r[5]}"></div><label>${U('det')}</label><input id="d" value="${r[6]}"><label>${U('st')}</label><input id="s" value="${r[7]}">${btns(i>=0)}`,m=>{const g=x=>m.querySelector('#'+x).value.trim(),pi=+g('p'),c=PL[pi];
const la=fc(g('la'),-11,6.5,[1,2]),lo=fc(g('lo'),94,142,[2,3]);if(g('a')===''||la===null||lo===null){alert('Name / GPS?');return}
const o=[g('a'),g('b'),pi,g('c'),la,lo,g('d'),g('s')||'ACTIVE'];if(i>=0)PTS[pt.tab][i]=o;else PTS[pt.tab].push(o);savePts();m.close();render()});
const d=m.querySelector('[data-x=d]');if(d)d.onclick=()=>{PTS[pt.tab].splice(i,1);savePts();m.close();render()}}
function ptFile(tpl){const rows=tpl?[['Contoh','مثال',PL.findIndex(p=>p.id==='Sumatera Utara'),'Medan',3.59,98.67,'M-01 · 10x10','ACTIVE']]:PTS[pt.tab];
const w=XLSX.utils.book_new();XLSX.utils.book_append_sheet(w,XLSX.utils.json_to_sheet(rows.map(r=>({name_id:r[0],name_ar:r[1],province:PL[r[2]].id,city:r[3],latitude:r[4],longitude:r[5],detail:r[6],status:r[7]}))),pt.tab);XLSX.writeFile(w,(tpl?'template-':'data-')+pt.tab+'.xlsx')}
function importPts(f){const rd=new FileReader();rd.onload=e=>{const w=XLSX.read(e.target.result,{type:'array'}),rows=XLSX.utils.sheet_to_json(w.Sheets[w.SheetNames[0]],{raw:false,defval:''}),out=[];let sk=0;
rows.forEach(r=>{const n=String(r.name_id||r.name||'').trim(),pv=String(r.province||'').trim().toLowerCase(),pi=PL.findIndex(p=>p.id.toLowerCase()===pv||p.ar===pv);if(!n||pi<0){sk++;return}
let la=fc(r.latitude,-11,6.5,[1,2]),lo=fc(r.longitude,94,142,[2,3]);const c=PL[pi];if(la===null||lo===null){if(c.lon==null){sk++;return}la=c.lat;lo=c.lon}
const det=r.detail||[r.well_number,r.mosque_number,r.building_size,r.imam_name&&'Imam: '+r.imam_name,r.donor_name,r.partner_mosque,r.congregations_count&&r.congregations_count+' binaan'].filter(Boolean).join(' · ');
out.push([n,String(r.name_ar||''),pi,String(r.city||''),la,lo,det,String(r.status||'ACTIVE')])});
PTS[pt.tab]=confirm(U('ptc'))?PTS[pt.tab].concat(out):out;savePts();render();alert('✅ '+out.length+' · '+U('skip')+': '+sk)};rd.readAsArrayBuffer(f)}
document.addEventListener('change',e=>{if(e.target.id==='pfile'&&e.target.files[0])importPts(e.target.files[0])});

/* ===== Peta sungguhan (Leaflet + OpenStreetMap). Jika pustaka gagal dimuat, dipakai peta SVG cadangan. ===== */
const LF=window.L;let PMAP=null,PLAY=null;const MAPS={};
const AU='#c9a227',CL={'':'#2e6a1f',m:'#1a1f18',d:'#e0a526'};
const mkMap=el=>{const m=LF.map(el,{scrollWheelZoom:false,preferCanvas:true}).setView([-2.5,118],4);LF.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',{maxZoom:18,attribution:'© OpenStreetMap · © CARTO'}).addTo(m);m.on('click',()=>m.scrollWheelZoom.enable());return m};
const fit=(m,pts)=>{m._pts=pts;if(pts.length)try{m.fitBounds(pts,{padding:[30,30],maxZoom:9})}catch(e){}};
function openPt(k,i){const r=PTS[k][i];modal(`<h3>📍 ${r[0]}</h3><p dir="rtl">${r[1]}</p><p>${r[3]}, ${pn(PL[r[2]].id)}<br><small>${r[4]}, ${r[5]}</small></p><p>${r[6]}</p><div class="row"><button class="btn o" data-x="c">OK</button></div>`)}
function initMaps(){Object.values(MAPS).forEach(m=>{try{m.remove()}catch(e){}});for(const k in MAPS)delete MAPS[k];if(!window.L)return;
SEC.forEach(sc=>{const el=$('#lm-'+sc.k);if(!el)return;const m=MAPS[sc.k]=mkMap(el),regs=DB.r[sc.k],mx=Math.max(1,...regs.map(r=>+r.v||0)),pts=[];
regs.forEach(r=>{const p=PM[r.p];if(!p||p.lon==null)return;pts.push([p.lat,p.lon]);
const c=LF.circleMarker([p.lat,p.lon],{radius:7+Math.sqrt((+r.v||0)/mx)*22,color:AU,weight:1.5,fillColor:'#2e6a1f',fillOpacity:.65}).addTo(m);
c.bindTooltip(pn(r.p)+' · '+F(r.v),{className:'gt'});
c.bindPopup(`<b>${pn(r.p)}</b><br><span style="font-size:22px;font-weight:800;color:#2e6a1f">${F(r.v)}</span>${r.note?'<br>'+r.note:''}`,{className:'gp'});
c.on('mouseover',()=>document.querySelectorAll(`tr[data-p="${r.p}"]`).forEach(x=>x.classList.add('hl')));
c.on('mouseout',()=>document.querySelectorAll('tr.hl').forEach(x=>x.classList.remove('hl')))});
fit(m,pts)})}
function leafPts(l,cls){const el=$('#ptm');if(!el.dataset.init){el.dataset.init=1;el.className='lmap';el.style.height='460px';if(PMAP){try{PMAP.remove()}catch(e){}}PMAP=mkMap(el);PLAY=LF.layerGroup().addTo(PMAP)}
PLAY.clearLayers();const pts=[],k=pt.tab;
l.forEach(([r,i])=>{pts.push([r[4],r[5]]);const c=LF.circleMarker([r[4],r[5]],{radius:5,color:AU,weight:1,fillColor:CL[cls],fillOpacity:.8});c.bindTooltip(r[0],{className:'gt'});c.on('click',()=>openPt(k,i));PLAY.addLayer(c)});
fit(PMAP,pts)}

/* ===== Admin: indikator baru, toolbar per program, template per program ===== */
const stl=sc=>sc.st.concat(((DB.x&&DB.x[sc.k])||[]).map(c=>[c.k,c.id+'|'+c.ar]));
const secBar=sec=>`<div class="ctl abar"><button class="btn" data-act="ei" data-s="${sec}">＋ ${lang==='ar'?'مؤشر جديد':'Indikator Baru'}</button><button class="btn" data-act="er" data-s="${sec}" data-i="-1">＋ ${U('region')}</button><button class="btn o" data-act="stpl" data-s="${sec}">${U('tpl')}</button><label class="btn o">${U('imp2').replace(/\(.*\)/,'')}<input type="file" class="sfile" data-s="${sec}" accept=".xlsx,.xls,.csv" hidden></label></div>`;
function secTpl(sec){const w=XLSX.utils.book_new();XLSX.utils.book_append_sheet(w,XLSX.utils.json_to_sheet([{'Provinsi':'Jawa Barat','المنطقة':'جاوة الغربية','Jumlah / العدد':100,'Keterangan / ملاحظات':'contoh / مثال'}]),sec);XLSX.writeFile(w,'template-'+sec+'.xlsx')}
function editInd(s,k){const c=k?((DB.x&&DB.x[s])||[]).find(x=>x.k===k)||{id:'',ar:''}:{id:'',ar:''},o=k?{...sv(s,k)}:{v:0};
const m=modal(`<h3>${k?'✏️':'＋'}</h3><label>Indonesia</label><input id="a" value="${c.id}"><label>العربية</label><input id="b" dir="rtl" value="${c.ar}"><label>${U('val')}</label><input id="v" type="number" value="${o.v||0}"><label>${U('rec')}</label><input id="r" type="number" value="${o.b||''}"><label>${U('tgt')}</label><input id="t" type="number" value="${o.t||''}">${btns(!!k)}`,m=>{
const g=x=>m.querySelector('#'+x).value.replace(/\|/g,'').trim();if(!g('a')&&!g('b'))return;DB.x=DB.x||{};const arr=DB.x[s]=DB.x[s]||[];let kk=k;if(!k){kk='x_'+Date.now();arr.push({k:kk,id:'',ar:''})}
const it=arr.find(x=>x.k===kk);it.id=g('a')||g('b');it.ar=g('b')||g('a');DB.s[s]=DB.s[s]||{};DB.s[s][kk]={v:+g('v')||0,b:+g('r')||undefined,t:+g('t')||undefined};save();m.close();render()});
const d=m.querySelector('[data-x=d]');if(d)d.onclick=()=>{DB.x[s]=DB.x[s].filter(x=>x.k!==k);if(DB.s[s])delete DB.s[s][k];save();m.close();render()}}

/* ===== INJAZAT: diagram batang & lingkaran + sinkron Google Sheets ===== */
const T=(a,b)=>lang==='ar'?b:a;
let INJ={years:[],groups:{},rows:[]},INJ_STAT={on:false,time:null,err:null};const inj={sel:'',grp:'quran'};
try{window.INJO=JSON.parse(localStorage.getItem('yys_inj2'))}catch(e){}
const PAL=['#2e6a1f','#c9a227','#6fae45','#1a1f18','#e0a526','#9ccc65','#6b7268','#16341a','#b9d68a'];
const tot=r=>Object.values(r.v).reduce((a,b)=>a+(+b||0),0),nm=r=>lang==='ar'?r.ar:r.id,un=r=>lang==='ar'?r.ua:r.u;
const gnm=g=>(INJ.groups[g]||g).split('|')[lang==='ar'?1:0]||g;
const ab=n=>n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,'')+(lang==='ar'?' م':' jt'):n>=1e3?(n/1e3).toFixed(n>=1e4?0:1).replace(/\.0$/,'')+(lang==='ar'?' ألف':' rb'):String(Math.round(n));
const srcUrl=()=>{let u='';try{u=localStorage.getItem('yys_inj_src')||''}catch(e){}return u||(window.YYS_CONFIG||{}).sheetUrl||''};
const redrawInj=()=>{const el=$('#inj');if(el){el.outerHTML=injHTML();applyView()}};
const saveInj=()=>{if(!INJ_STAT.on)try{localStorage.setItem('yys_inj2',JSON.stringify(INJ))}catch(e){}};
function numP(s){s=String(s??'').trim().replace(/\s/g,'');if(!s||s==='-')return null;if(/^-?\d{1,3}([.,]\d{3})+$/.test(s))s=s.replace(/[.,]/g,'');else s=s.replace(',','.');const x=parseFloat(s);return isNaN(x)?null:x}
function parseCSV(t){const R=[];let r=[],c='',q=false;for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}else if(ch==='"')q=true;else if(ch===','){r.push(c);c=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;r.push(c);c='';R.push(r);r=[]}else c+=ch}if(c!==''||r.length){r.push(c);R.push(r)}return R}
function csv2inj(R){const h=R[0].map(x=>String(x).trim().toLowerCase()),ix=n=>h.indexOf(n),yc=h.map((x,i)=>/^\d{4}$/.test(x)?i:-1).filter(i=>i>=0);if(!yc.length||ix('nama_id')<0)throw new Error(T('Format kolom tidak sesuai template','تنسيق الأعمدة غير مطابق للقالب'));
const rows=R.slice(1).filter(r=>(r[ix('nama_id')]||'').trim()).map((r,n)=>{const g=k=>ix(k)>=0?(r[ix(k)]||'').trim():'',v={};yc.forEach(i=>{const x=numP(r[i]);if(x!==null)v[h[i]]=x});return{k:g('kode')||'p'+n,id:g('nama_id'),ar:g('nama_ar')||g('nama_id'),u:g('satuan_id'),ua:g('satuan_ar')||g('satuan_id'),g:g('grup'),e:g('ikon')||'📌',v}});
return{years:yc.map(i=>+h[i]),groups:INJ.groups,rows}}
function toCsvUrl(u){u=u.trim();const m=u.match(/\/spreadsheets\/d\/([^/]+)/);if(m&&m[1]!=='e'){const g=(u.match(/[#&?]gid=(\d+)/)||[])[1];return `https://docs.google.com/spreadsheets/d/${m[1]}/gviz/tq?tqx=out:csv${g?'&gid='+g:''}`}return u+(u.includes('?')?'&':'?')+'_='+Date.now()}
async function syncInj(manual){const u=srcUrl();if(!u)return;try{const t=await(await fetch(toCsvUrl(u))).text();if(/<html/i.test(t.slice(0,300)))throw new Error(T('Spreadsheet belum diterbitkan / tidak publik','الجدول غير منشور أو غير عام'));
const n=csv2inj(parseCSV(t));if(!n.rows.length)throw new Error(T('Tidak ada baris data','لا توجد بيانات'));INJ=n;INJ_STAT={on:true,time:new Date(),err:null}}catch(e){INJ_STAT.err=String(e.message||e);INJ_STAT.on=INJ_STAT.on&&!!INJ.rows.length}
redrawInj()}
setInterval(()=>syncInj(),300000);
function injAct(a,d){if(a==='isel'){inj.sel=d.k;redrawInj()}else if(a==='igrp'){inj.grp=d.k;redrawInj()}else if(a==='iadd')editProg(null);else if(a==='iedit')editProg(d.k);else if(a==='ilink')linkSheet();else if(a==='itpl')injXlsx();else if(a==='isync')syncInj(true);else if(a==='iall'){inj.all=!inj.all;redrawInj()}else if(a==='itbl'){inj.tbl=!inj.tbl;redrawInj()}else return false;return true}
function injXlsx(){const A=[['kode','nama_id','nama_ar','satuan_id','satuan_ar','grup','ikon',...INJ.years]];INJ.rows.forEach(r=>A.push([r.k,r.id,r.ar,r.u,r.ua,r.g,r.e,...INJ.years.map(y=>r.v[y]??'')]));const w=XLSX.utils.book_new(),ws=XLSX.utils.aoa_to_sheet(A);XLSX.utils.book_append_sheet(w,ws,'Injazat');XLSX.writeFile(w,'template-injazat.xlsx')}
function linkSheet(){let cur='';try{cur=localStorage.getItem('yys_inj_src')||''}catch(e){}
const m=modal(`<h3>🔗 Google Sheets</h3><p style="font-size:12.5px;line-height:1.7">1) ${T('Unggah <b>template-injazat.xlsx</b> ke Google Drive, buka dengan Google Sheets.','ارفع القالب template-injazat.xlsx إلى Google Drive وافتحه بـ Google Sheets.')}<br>2) ${T('File → Bagikan → <b>Terbitkan ke web</b> → lembar <b>Injazat</b> + format <b>CSV</b>.','ملف ← مشاركة ← <b>نشر على الويب</b> ← ورقة Injazat وتنسيق CSV.')}<br>3) ${T('Tempel tautan di bawah (atau tautan biasa dengan akses “siapa saja yang memiliki tautan”).','الصق الرابط أدناه.')}<br>4) ${T('Agar berlaku untuk <b>semua pengunjung</b>, tulis tautan itu di <code>config.js</code> pada GitHub.','ليطبَّق على جميع الزوار اكتب الرابط في config.js على GitHub.')}</p><input id="u" value="${cur}" placeholder="https://docs.google.com/spreadsheets/d/e/…/pub?output=csv">${btns(!!cur)}`,m=>{const v=m.querySelector('#u').value.trim();try{localStorage.setItem('yys_inj_src',v)}catch(e){}m.close();syncInj(true)});
const d=m.querySelector('[data-x=d]');if(d)d.onclick=()=>{try{localStorage.removeItem('yys_inj_src')}catch(e){}location.reload()}}
function editProg(k){if(INJ_STAT.on){alert(T('Data tersambung ke Google Sheets: ubah di spreadsheet.','البيانات مرتبطة بـ Google Sheets: عدّل في الجدول.'));return}
const r=k?INJ.rows.find(x=>x.k===k):{id:'',ar:'',u:'',ua:'',g:'',e:'📌',v:{}};
const m=modal(`<h3>${k?'✏️':'＋'}</h3><label>Indonesia</label><input id="a" value="${r.id}"><label>العربية</label><input id="b" dir="rtl" value="${r.ar}"><div class="row" style="margin:0"><div><label>${T('Satuan','الوحدة')} ID</label><input id="u" value="${r.u}"></div><div><label>AR</label><input id="ua" dir="rtl" value="${r.ua}"></div></div><label>${T('Kelompok (diagram lingkaran)','المجموعة')}</label><select id="g"><option value="">—</option>${Object.keys(INJ.groups).map(g=>`<option value="${g}" ${g===r.g?'selected':''}>${gnm(g)}</option>`).join('')}</select><label>Emoji</label><input id="e" value="${r.e}">${btns(!!k)}`,m=>{const g=x=>m.querySelector('#'+x).value.trim();if(!g('a'))return;const o={k:k||'p'+Date.now(),id:g('a'),ar:g('b')||g('a'),u:g('u'),ua:g('ua')||g('u'),g:g('g'),e:g('e')||'📌',v:r.v};if(k)Object.assign(r,o);else INJ.rows.push(o);saveInj();m.close();redrawInj()});
const d=m.querySelector('[data-x=d]');if(d)d.onclick=()=>{INJ.rows=INJ.rows.filter(x=>x.k!==k);saveInj();m.close();redrawInj()}}
document.addEventListener('click',e=>{const c=e.target.closest('td.ice');if(!c||c.querySelector('input'))return;const r=INJ.rows.find(x=>x.k===c.dataset.k),y=c.dataset.y;c.innerHTML=`<input class="cin" value="${r.v[y]??''}">`;const i=c.firstChild;i.focus();i.select();i.onkeydown=ev=>{if(ev.key==='Enter')i.blur();if(ev.key==='Escape'){i.dataset.x=1;i.blur()}};i.onblur=()=>{if(!i.dataset.x){const x=numP(i.value);if(x===null)delete r.v[y];else r.v[y]=x;saveInj()}redrawInj()}});
document.addEventListener('change',e=>{if(e.target.id==='ifx'&&e.target.files[0]){const rd=new FileReader();rd.onload=ev=>{try{const w=XLSX.read(ev.target.result,{type:'array'}),ws=w.Sheets.Injazat||w.Sheets[w.SheetNames[0]];INJ=csv2inj(parseCSV(XLSX.utils.sheet_to_csv(ws)));INJ_STAT.on=false;saveInj();redrawInj()}catch(x){alert(x.message)}};rd.readAsArrayBuffer(e.target.files[0])}});
const arc=(cx,cy,R,r,a0,a1)=>{a1=Math.min(a1,a0+Math.PI*2-.001);const p=(a,q)=>[cx+q*Math.cos(a),cy+q*Math.sin(a)],l=a1-a0>Math.PI?1:0;return `M${p(a0,R)}A${R},${R} 0 ${l} 1 ${p(a1,R)}L${p(a1,r)}A${r},${r} 0 ${l} 0 ${p(a0,r)}Z`};
function barSVG(r){const ys=INJ.years.filter(y=>r.v[y]!=null);if(!ys.length)return `<div class="empty">${U('noData')}</div>`;const a=INJ.years.indexOf(ys[0]),b=INJ.years.indexOf(ys[ys.length-1]),Y=INJ.years.slice(a,b+1),vals=Y.map(y=>+r.v[y]||0),mx=Math.max(1,...vals),pw=Math.pow(10,Math.floor(Math.log10(mx))),top=[1,2,2.5,5,10].map(x=>x*pw).find(x=>x>=mx)||mx;
const W=720,H=320,l=58,t=18,bt=40,bw=(W-l-10)/Y.length,ph=H-t-bt,st=Y.length>14?Y.length>26?3:2:1,im=vals.indexOf(mx);
let g='<defs><linearGradient id="gB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fae45"/><stop offset="1" stop-color="#2e6a1f"/></linearGradient><linearGradient id="gG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0c94a"/><stop offset="1" stop-color="#c9a227"/></linearGradient></defs>';
for(let i=0;i<=4;i++){const yy=t+ph-ph*i/4;g+=`<line x1="${l}" x2="${W-6}" y1="${yy}" y2="${yy}" stroke="var(--bd)"/><text x="${l-8}" y="${yy+4}" text-anchor="end" font-size="11" fill="var(--mu)">${ab(top*i/4)}</text>`}
Y.forEach((y,i)=>{const h=ph*vals[i]/top,x=l+i*bw+bw*.16;g+=`<rect class="bx" data-t="${y} H · ${F(vals[i])} ${un(r)}" x="${x}" y="${t+ph-h}" width="${bw*.68}" height="${Math.max(h,1)}" rx="4" fill="url(#${i===im?'gG':'gB'})" style="animation-delay:${i*30}ms"/>`;if(i%st===0)g+=`<text x="${x+bw*.34}" y="${H-bt+16}" text-anchor="middle" font-size="11" fill="var(--mu)">${y}</text>`});
return `<svg viewBox="0 0 ${W} ${H}" class="chart">${g}</svg>`}
function donutHTML(){const rows=INJ.rows.filter(r=>r.g===inj.grp&&tot(r)>0),T0=rows.reduce((a,r)=>a+tot(r),0);if(!rows.length)return `<div class="empty">${U('noData')}</div>`;let a0=-Math.PI/2,sl='',lg='';
rows.forEach((r,i)=>{const f=tot(r)/T0,a1=a0+f*Math.PI*2,c=PAL[i%PAL.length];sl+=`<path class="sl" d="${arc(110,110,100,58,a0,a1)}" fill="${c}" stroke="#fff" stroke-width="2" data-t="${nm(r)} · ${F(tot(r))} (${(f*100).toFixed(1)}%)"/>`;lg+=`<li><i style="background:${c}"></i><span>${nm(r)}</span><b>${(f*100).toFixed(1)}%</b></li>`;a0=a1});
return `<div class="dn"><svg viewBox="0 0 220 220" class="donut">${sl}<text x="110" y="106" text-anchor="middle" font-size="26" font-weight="800" fill="var(--g)">${ab(T0)}</text><text x="110" y="126" text-anchor="middle" font-size="11" fill="var(--mu)">${rows.length} ${T('program','برنامج')}</text></svg><ul class="lg">${lg}</ul></div>`}
function injHTML(){const R=INJ.rows;if(!R.length)return '<section id="inj"></section>';const sel=R.find(r=>r.k===inj.sel)||R[0];inj.sel=sel.k;if(!INJ.groups[inj.grp])inj.grp=Object.keys(INJ.groups)[0];
const ys=INJ.years,last=ys[ys.length-1],on=INJ_STAT.on,edt=admin&&!on,st=INJ_STAT;
const stt=on?`🔗 ${T('Terhubung ke Google Sheets','مرتبط بـ Google Sheets')} · ${T('sinkron','آخر تحديث')} ${st.time.toLocaleTimeString(lang==='ar'?'ar':'id-ID')}`:`📄 ${T('Data bawaan dari berkas Excel Injazat 1423–'+last+' H','بيانات من ملف إنجازات 1423–'+last+' هـ')}`;
const bar=`<div class="ctl${admin?' abar':''}" style="justify-content:space-between;margin:0 0 6px"><span style="font-size:12px;color:var(--mu)">${stt}${st.err?` · <b style="color:#b3402f">⚠ ${st.err}</b>`:''}</span><span class="row" style="margin:0">${srcUrl()?`<button class="btn o" data-act="isync">↻ ${T('Sinkron','تحديث')}</button>`:''}${admin?`<button class="btn" data-act="iadd">＋ ${T('Program','برنامج')}</button><button class="btn" data-act="ilink">🔗 ${T('Hubungkan Spreadsheet','ربط الجدول')}</button><button class="btn o" data-act="itpl">${U('tpl')}</button><label class="btn o">${U('imp2').replace(/\(.*\)/,'')}<input type="file" id="ifx" accept=".xlsx,.xls,.csv" hidden></label>`:''}</span></div>`;
const keys=['iftar','sumur','masjid','qurban','q30','ceramah','dai','tahfizh'],pick=[...keys.map(k=>R.find(x=>x.k===k)).filter(Boolean),...R.filter(r=>!keys.includes(r.k))],cards=(inj.all?R:pick.slice(0,8)).map(r=>{const yv=ys.filter(y=>r.v[y]!=null),ly=yv[yv.length-1],lv=r.v[ly],pv=r.v[yv[yv.length-2]],dl=pv>0?(lv-pv)/pv*100:null,sp=yv.slice(-10).map(y=>+r.v[y]||0),sm=Math.max(1,...sp);
return `<div class="card kc ${r.k===sel.k?'on':''}" data-act="isel" data-k="${r.k}"><div class="l">${nm(r)}</div><div class="v">${F(tot(r))}</div><div class="s">${un(r)} · ${ly||'—'} H: ${F(lv)}${dl!==null?` <b style="color:${dl>=0?'#2e6a1f':'#b3402f'}">${dl>=0?'▲':'▼'}${Math.abs(dl).toFixed(0)}%</b>`:''}</div><svg viewBox="0 0 100 26" class="sp">${sp.map((x,i)=>`<rect x="${i*10+1}" y="${26-x/sm*24}" width="8" height="${Math.max(1.5,x/sm*24)}" rx="2"/>`).join('')}</svg></div>`}).join('');
const tabs=Object.keys(INJ.groups).map(g=>`<button class="btn ${g===inj.grp?'':'o'}" data-act="igrp" data-k="${g}">${gnm(g)}</button>`).join('');
const mx=`<div class="card tcard" style="margin-top:14px"><div class="tw mx"><table><tr><th class="sticky">${T('Program','البرنامج')}</th><th>Σ</th>${ys.map(y=>`<th>${y}</th>`).join('')}</tr>${R.map(r=>`<tr class="rw"><td class="sticky"><b>${nm(r)}</b>${edt?` <button class="ed" style="position:static" data-act="iedit" data-k="${r.k}">✏️</button>`:''}</td><td class="n">${F(tot(r))}</td>${ys.map(y=>`<td class="ic${edt?' ice':''}" data-k="${r.k}" data-y="${y}">${r.v[y]==null?'':F(r.v[y])}</td>`).join('')}</tr>`).join('')}</table></div></div>`;
return `<section id="inj"><h2><i>📈</i>${T('Injazat Yayasan','إنجازات المؤسسة')} (${ys[0]}–${last} H)</h2>${bar}<div class="grid kg">${cards}</div><div class="more"><button class="btn o" data-act="iall">${inj.all?T('Ringkas','إخفاء'):T('Lihat semua '+R.length+' program','عرض كل '+R.length+' برنامج')}</button></div><div class="two ch"><div class="card tcard"><h4 class="ct">${nm(sel)} <small>(${un(sel)} / ${T('tahun','سنة')})</small></h4>${barSVG(sel)}</div><div class="card tcard"><h4 class="ct">${T('Komposisi Kelompok Program','تركيب مجموعات البرامج')}</h4><div class="tabs sm">${tabs}</div>${donutHTML()}</div></div><div class="more"><button class="btn o" data-act="itbl">${inj.tbl?T('Sembunyikan tabel','إخفاء الجدول'):T('Lihat tabel lengkap','عرض الجدول الكامل')}</button></div>${inj.tbl?mx:''}</section>`}

/* ===== Tampilan satu bagian per tab (lebih ringkas) ===== */
const VIEWS=()=>[['inj',T('Injazat','الإنجازات')],['dakwah',T('Dakwah','الدعوة')],['sosial',T('Sosial','الاجتماعي')],['maqra',T('Al-Maqra’ah','المقرأة')],['dist',T('Distribusi','التوزيع')],['fld',T('Lapangan','الميدان')]];
let view='inj';const ex={};
function applyView(){document.querySelectorAll('main>section').forEach(x=>x.style.display=x.id===view?'':'none');document.querySelectorAll('#nv a').forEach(a=>a.classList.toggle('on',a.dataset.v===view));setTimeout(()=>{Object.values(MAPS).concat(PMAP?[PMAP]:[]).forEach(m=>{try{m.invalidateSize();if(m._pts)fit(m,m._pts)}catch(e){}})},80)}
document.addEventListener('click',e=>{const a=e.target.closest('#nv a');if(!a)return;e.preventDefault();view=a.dataset.v;applyView();const y=($('.hero')||{}).offsetHeight-60;if(scrollY>y)window.scrollTo({top:y,behavior:'smooth'})});
const seedR=s=>s.split(',').map(x=>{const[p,v]=x.split(':');return{p,v:+v,note:''}});
const SEED={s:{sosial:{sumur:{v:3085},ifthar:{v:1616170},kurban:{v:17601},sembako:{v:9912},nikah:{v:256}},dist:{m30:{v:362493},mj:{v:401322},iqra:{v:64706}},dakwah:{dai:{v:45},masjid:{v:134},khAll:{v:23841},ceAll:{v:358887},khutbah:{v:535,b:44711,t:600},ceramah:{v:620,b:28673,t:540},kajian:{v:713,b:29173,t:720},daurah:{v:2,b:40,t:6},muallaf:{v:232}},maqra:{peserta:{v:1440},target:{v:1517},tahfizh:{v:865,t:703},tahsin:{v:430,t:450},hadits:{v:145,t:250}}},
titles:[{id:'Aqidah',ar:'العقيدة',v:0},{id:'Fiqih',ar:'الفقه',v:0},{id:'Muamalah',ar:'المعاملات',v:0},{id:'Adab',ar:'الآداب',v:0}],
r:{dakwah:[{"p":"Aceh","v":300,"note":"2 dai"},{"p":"Sumatera Utara","v":3300,"note":"22 dai"},{"p":"Riau","v":1350,"note":"9 dai"},{"p":"Sumatera Barat","v":1650,"note":"11 dai"},{"p":"Sumatera Selatan","v":150,"note":"1 dai"},{"p":"Bengkulu","v":150,"note":"1 dai"},{"p":"Lampung","v":300,"note":"2 dai"}],sosial:[],dist:[],maqra:seedR('Jawa Barat:213,Jawa Timur:129,Jawa Tengah:132,Banten:73,Sumatera Utara:149,Sulawesi Selatan:110,Lampung:49,Sumatera Selatan:41,Riau:72,Sumatera Barat:73,Nusa Tenggara Barat:51,Aceh:37,DKI Jakarta:30,Kalimantan Selatan:22,Jambi:21,DI Yogyakarta:40,Kalimantan Timur:25,Sulawesi Tengah:27,Sulawesi Tenggara:28,Bengkulu:16,Kalimantan Barat:14,Gorontalo:12,Sulawesi Barat:14,Bangka Belitung:9,Kepulauan Riau:9,Kalimantan Tengah:9,Maluku Utara:7,Maluku:7,Sulawesi Utara:7,Nusa Tenggara Timur:6,Kalimantan Utara:3,Papua Barat Daya:3,Malaysia:2,China:1')}};
let DB,lang='id',admin=false;
try{DB=JSON.parse(localStorage.getItem('yys_db2'))}catch(e){}
DB=DB||JSON.parse(JSON.stringify(SEED));
try{lang=localStorage.getItem('yys_lang')||'id';admin=sessionStorage.getItem('yys_admin')==='1'}catch(e){}
const save=()=>{try{localStorage.setItem('yys_db2',JSON.stringify(DB))}catch(e){}};
const L=s=>s.split('|')[lang==='ar'?1:0],U=k=>UI[lang][k],F=n=>(+n||0).toLocaleString(lang==='ar'?'en-US':'id-ID'),pn=p=>PM[p]?(lang==='ar'?PM[p].ar:p):p;
const sv=(sec,k)=>(DB.s[sec]&&DB.s[sec][k])||{v:0};
const sum=a=>a.reduce((x,r)=>x+(+r.v||0),0);
const X=o=>(o-94)*20.5,Y=a=>(7-a)*21.5;
function mapSVG(sec,regs){const mx=Math.max(1,...regs.map(r=>+r.v||0));
let h=`<svg class="map" viewBox="0 0 1000 400">`+LAND.map(p=>`<polygon class="land" points="${p.map(q=>X(q[0])+','+Y(q[1])).join(' ')}"/>`).join('');
regs.forEach((r,i)=>{const p=PM[r.p];if(!p||p.lon==null)return;h+=`<circle class="bub" data-s="${sec}" data-i="${i}" data-p="${r.p}" cx="${X(p.lon)}" cy="${Y(p.lat)}" r="${(6+Math.sqrt((+r.v||0)/mx)*24).toFixed(1)}"/>`});
return h+'</svg>'}
function regionBlock(sec,regs){const mx=Math.max(1,...regs.map(r=>+r.v||0));
const rows=regs.map((r,i)=>`<tr class="rw" data-p="${r.p}"><td>${i+1}</td><td>${pn(r.p)}${r.note?`<br><small style="color:var(--mu)">${r.note}</small>`:''}<div class="bar"><u style="width:${(r.v/mx*100)||0}%"></u></div></td><td class="n">${F(r.v)}</td>${admin?`<td><button class="ed" style="position:static" data-act="er" data-s="${sec}" data-i="${i}">✏️</button></td>`:''}</tr>`).join('');
return `<div class="two"><div class="card">${window.L?`<div class="lmap" id="lm-${sec}"></div>`:mapSVG(sec,regs)}<p class="cap">${lang==='ar'?'حجم الدائرة يعبّر عن العدد':'Ukuran lingkaran menunjukkan jumlah'}</p></div><div class="card tcard"><div class="tw">${regs.length?`<table><tr><th>#</th><th>${U('region')}</th><th>${U('val')}</th>${admin?'<th></th>':''}</tr>${rows}<tr><td></td><td><b>Σ</b></td><td class="n">${F(sum(regs))}</td></tr></table>`:`<div class="empty">${U('noData')}</div>`}</div>${admin?`<button class="btn add" data-act="er" data-s="${sec}" data-i="-1">${U('add')}</button>`:''}</div></div>`}
function render(){const A=$('#app'),de=document.documentElement;de.lang=lang;de.dir=lang==='ar'?'rtl':'ltr';
$('#ttl').innerHTML=L(U('title'))+`<small>${U('sub')}</small>`;$('#lb').textContent=U('lang');$('#ab').textContent=admin?U('out'):U('admin');
const ad=$('#adm');ad.className=admin?'on':'';if(admin)ad.innerHTML=`<b>✅ ${U('mode')}</b><button class="btn" data-act="tpl">${U('tpl')}</button><button class="btn" data-act="exp">${U('exp')}</button><span>${U('imp')}</span><select id="isec">${SEC.map(s=>`<option value="${s.k}">${L(s.t)}</option>`).join('')}</select><input type="file" id="ifile" accept=".xlsx,.xls,.csv"><button class="btn r" data-act="rst">${U('rst')}</button>`;
const ben=sv('dakwah','khutbah').b+sv('dakwah','ceramah').b+sv('dakwah','kajian').b+sv('dakwah','daurah').b+sum(DB.r.sosial)+sum(DB.r.dist)+(+sv('maqra','peserta').v);
const prov=new Set([...Object.values(DB.r).flat().filter(r=>PM[r.p]&&PM[r.p].lon!=null).map(r=>r.p),...Object.values(PTS).flat().map(r=>PL[r[2]].id)]).size;
let h=`<div class="hero"><h1>${L(U('title'))}</h1><p>${U('sub')}</p><div class="tot"><div><b data-n="${ben}">0</b><span>${U('tb')}</span></div><div><b data-n="${prov}">0</b><span>${U('tp')}</span></div><div><b data-n="${sv('maqra','peserta').v}">0</b><span>${U('tm')}</span></div><div><b data-n="${sv('dakwah','muallaf').v}">0</b><span>${U('tu')}</span></div></div></div><nav id="nv">${VIEWS().map(([k,t])=>`<a href="#${k}" data-v="${k}" class="${view===k?'on':''}">${t}</a>`).join('')}</nav><main>${injHTML()}`;
SEC.forEach(sc=>{h+=`<section id="${sc.k}"><h2><i>${sc.ic}</i>${L(sc.t)}</h2><div class="grid">`;
stl(sc).slice(0,ex[sc.k]||admin?99:6).forEach(([k,lb],ix)=>{let o=sv(sc.k,k),auto=(sc.k==='sosial'||sc.k==='dist')&&k==='penerima'&&!o.v;let v=auto?sum(DB.r[sc.k]):o.v;
const p=o.t?Math.min(100,v/o.t*100):0;
h+=`<div class="card ${ix<3?'hi':''}">${admin?`<button class="ed" data-act="es" data-s="${sc.k}" data-k="${k}">✏️</button>`:''}<div class="l">${L(lb)}</div><div class="v" data-n="${v}">0</div>${o.b?`<div class="s">${U('rec')}: ${F(o.b)}</div>`:''}${o.t?`<div class="s">${U('tgt')} ${F(o.t)} · ${p.toFixed(0)}% ${U('pct')}</div><div class="bar"><u style="width:${p}%"></u></div>`:''}</div>`});
h+='</div>'+(stl(sc).length>6&&!admin?`<div class="more"><button class="btn o" data-act="mexp" data-s="${sc.k}">${ex[sc.k]?T('Ringkas','إخفاء'):T('Tampilkan semua indikator ('+stl(sc).length+')','عرض كل المؤشرات ('+stl(sc).length+')')}</button></div>`:'')+(admin?secBar(sc.k):'');
if(sc.k==='dakwah'&&(admin||DB.titles.some(t=>t.v>0))){h+=`<h3 style="margin:20px 0 0">${U('titles')}</h3><div class="tt">${DB.titles.map((t,i)=>`<div class="card">${admin?`<button class="ed" data-act="et" data-i="${i}">✏️</button>`:''}<div class="l">${lang==='ar'?t.ar:t.id}</div><div class="v" data-n="${t.v}">0</div></div>`).join('')}</div>${admin?`<button class="btn add" data-act="et" data-i="-1">${U('add')}</button>`:''}`}
h+=`<h3 style="margin:20px 0 0">${L(sc.rl)}</h3>`+regionBlock(sc.k,DB.r[sc.k])+'</section>'});
A.innerHTML=h+ptShell()+'</main>';drawPts();initMaps();applyView();
A.querySelectorAll('[data-n]').forEach(e=>{const n=+e.dataset.n,t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/900);e.textContent=F(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)})}
function modal(html,onOk){const m=document.createElement('div');m.className='mask';m.innerHTML=`<div class="mod">${html}</div>`;document.body.appendChild(m);
m.onclick=e=>{if(e.target===m||e.target.dataset.x==='c')m.remove()};m.close=()=>m.remove();if(onOk)m.querySelector('[data-x=ok]').onclick=()=>onOk(m);return m}
const btns=(d)=>`<div class="row"><button class="btn" data-x="ok">${U('save')}</button>${d?`<button class="btn r" data-x="d">${U('del')}</button>`:''}<button class="btn o" data-x="c">${U('cancel')}</button></div>`;
function login(){const m=modal(`<h3>🔐 ${U('login')}</h3><label>${U('em')}</label><input id="le" type="email" autocomplete="username"><label>${U('pw')}</label><input id="lp" type="password" autocomplete="current-password"><div class="row"><button class="btn" data-x="ok">${U('go')}</button></div><div class="row"><button class="btn o" data-x="g">G · ${U('goog')}</button></div>`,m=>{if(m.querySelector('#le').value.trim().toLowerCase()===ADMIN_EMAIL&&m.querySelector('#lp').value===ADMIN_PASS){setAdmin(1);m.close()}else alert(U('bad'))});
m.querySelector('[data-x=g]').onclick=()=>{const e=prompt(U('gdemo'));if(e&&/@/.test(e)){setAdmin(1);m.close()}}}
const ADMIN_EMAIL='admin@arrisalah.org',ADMIN_PASS='admin123';
function setAdmin(v){admin=!!v;try{sessionStorage.setItem('yys_admin',v?'1':'0')}catch(e){}render()}
function editStat(s,k){const o={...sv(s,k)};const m=modal(`<h3>✏️</h3><label>${U('val')}</label><input id="a" type="number" value="${o.v||0}"><label>${U('rec')}</label><input id="b" type="number" value="${o.b||''}"><label>${U('tgt')}</label><input id="t" type="number" value="${o.t||''}">${btns()}`,m=>{const g=i=>m.querySelector('#'+i).value;DB.s[s]=DB.s[s]||{};DB.s[s][k]={v:+g('a')||0,b:+g('b')||undefined,t:+g('t')||undefined};save();m.close();render()})}
function editReg(s,i){const r=i>=0?{...DB.r[s][i]}:{p:PL[0].id,v:0,note:''};
const m=modal(`<h3>${U('region')}</h3><label>${U('prov')}</label><select id="p">${PL.map(p=>`<option value="${p.id}" ${p.id===r.p?'selected':''}>${lang==='ar'?p.ar:p.id}</option>`).join('')}</select><label>${U('val')}</label><input id="v" type="number" value="${r.v}"><label>${U('note')}</label><input id="n" value="${r.note||''}">${btns(i>=0)}`,m=>{const g=x=>m.querySelector('#'+x).value;const o={p:g('p'),v:+g('v')||0,note:g('n')};if(i>=0)DB.r[s][i]=o;else DB.r[s].push(o);save();m.close();render()});
const d=m.querySelector('[data-x=d]');if(d)d.onclick=()=>{DB.r[s].splice(i,1);save();m.close();render()}}
function editTitle(i){const t=i>=0?DB.titles[i]:{id:'',ar:'',v:0};
const m=modal(`<h3>${U('titles')}</h3><label>Indonesia</label><input id="a" value="${t.id}"><label>العربية</label><input id="b" value="${t.ar}"><label>${U('val')}</label><input id="v" type="number" value="${t.v}">${btns(i>=0)}`,m=>{const g=x=>m.querySelector('#'+x).value;const o={id:g('a')||g('b'),ar:g('b')||g('a'),v:+g('v')||0};if(i>=0)DB.titles[i]=o;else DB.titles.push(o);save();m.close();render()});
const d=m.querySelector('[data-x=d]');if(d)d.onclick=()=>{DB.titles.splice(i,1);save();m.close();render()}}
function wb(withData){const w=XLSX.utils.book_new();SEC.forEach(s=>{const rows=withData?DB.r[s.k]:[{p:'Jawa Barat',v:100,note:'contoh / مثال'}];XLSX.utils.book_append_sheet(w,XLSX.utils.json_to_sheet(rows.map(r=>({'Provinsi':r.p,'المنطقة':(PM[r.p]||{}).ar||'','Jumlah / العدد':r.v,'Keterangan / ملاحظات':r.note||''}))),s.k)});return w}
function importFile(f,sec){sec=sec||$('#isec').value;const rd=new FileReader();rd.onload=e=>{const w=XLSX.read(e.target.result,{type:'array'});const ws=w.Sheets[sec]||w.Sheets[w.SheetNames[0]];const rows=XLSX.utils.sheet_to_json(ws);
const find=n=>PL.find(p=>p.id.toLowerCase()===String(n||'').trim().toLowerCase()||p.ar===String(n||'').trim());const out=[];
rows.forEach(r=>{const p=find(r['Provinsi'])||find(r['المنطقة']);const v=r['Jumlah / العدد']??r['Jumlah']??r['العدد'];if(p)out.push({p:p.id,v:+v||0,note:r['Keterangan / ملاحظات']||r['Keterangan']||''})});
DB.r[sec]=out;save();render();alert(U('impok')+': '+out.length)};rd.readAsArrayBuffer(f)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-act],.bub,.pdot');if(!t)return;if(t.classList.contains('pdot')){const r=PTS[t.dataset.k][t.dataset.i];modal(`<h3>📍 ${r[0]}</h3><p dir="rtl">${r[1]}</p><p>${r[3]}, ${pn(PL[r[2]].id)}<br><small>${r[4]}, ${r[5]}</small></p><p>${r[6]}</p><div class="row"><button class="btn o" data-x="c">OK</button></div>`);return}if(t.classList.contains('bub')){const r=DB.r[t.dataset.s][t.dataset.i];modal(`<h3>📍 ${pn(r.p)}</h3><div class="v" style="font-size:36px;font-weight:800;color:var(--g)">${F(r.v)}</div><p>${r.note||''}</p><div class="row"><button class="btn o" data-x="c">OK</button></div>`);return}
const a=t.dataset.act,d=t.dataset;if(a&&a[0]==='i'&&injAct(a,d))return;if(a==='ep')editPt(+d.i);else if(a==='ptpl')ptFile(true);else if(a==='pexp')ptFile(false);else if(a==='ptab'){pt.tab=d.k;pt.prov='';pt.q='';pt.pg=0;$('#fld').outerHTML=ptShell();drawPts();applyView()}else if(a==='ppg'){pt.pg+=+d.d;drawPts()}else if(a==='es')(d.k.startsWith('x_')?editInd(d.s,d.k):editStat(d.s,d.k));else if(a==='ei')editInd(d.s,null);else if(a==='mexp'){ex[d.s]=!ex[d.s];render()}else if(a==='stpl')secTpl(d.s);else if(a==='er')editReg(d.s,+d.i);else if(a==='et')editTitle(+d.i);else if(a==='tpl')XLSX.writeFile(wb(false),'template-yys.xlsx');else if(a==='exp')XLSX.writeFile(wb(true),'data-yys.xlsx');else if(a==='rst'&&confirm(U('sure'))){DB=JSON.parse(JSON.stringify(SEED));save();render()}});
document.addEventListener('change',e=>{if(e.target.id==='ifile'&&e.target.files[0])importFile(e.target.files[0]);else if(e.target.classList.contains('sfile')&&e.target.files[0])importFile(e.target.files[0],e.target.dataset.s)});
$('#lb').onclick=()=>{lang=lang==='id'?'ar':'id';try{localStorage.setItem('yys_lang',lang)}catch(e){}render()};
$('#ab').onclick=()=>admin?setAdmin(0):login();
const tip=$('#tip'),gl=$('#glow');
document.addEventListener('mousemove',e=>{gl.style.left=e.clientX+'px';gl.style.top=e.clientY+'px';
const c=e.target.closest('.card');if(c){const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;c.style.setProperty('--cx',x*100+'%');c.style.setProperty('--cy',y*100+'%');if(!c.querySelector('svg,table')){c.style.setProperty('--ry',(x-.5)*8+'deg');c.style.setProperty('--rx',(.5-y)*8+'deg')}}
const q=e.target.closest('[data-t]'),h=q?null:e.target.closest('[data-p]');document.querySelectorAll('.hl').forEach(x=>x.classList.remove('hl'));
if(h){const p=h.dataset.p;document.querySelectorAll(`[data-p="${p}"]`).forEach(x=>x.classList.add('hl'));const r=(h.dataset.s?DB.r[h.dataset.s][h.dataset.i]:null);tip.style.display='block';tip.style.left=e.clientX+14+'px';tip.style.top=e.clientY+14+'px';tip.textContent=pn(p)+(r?' · '+F(r.v):'')}else if(q){tip.style.display='block';tip.style.left=e.clientX+14+'px';tip.style.top=e.clientY+14+'px';tip.textContent=q.dataset.t}else tip.style.display='none'});
document.addEventListener('mouseout',e=>{if(e.target.closest&&e.target.closest('.card')&&!e.relatedTarget?.closest?.('.card')){const c=e.target.closest('.card');c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}});
document.querySelector('.hero')?.addEventListener('mousemove',e=>{});
/*INIT*/Promise.all([fetch('data/points.json').then(r=>r.json()),fetch('data/injazat.json').then(r=>r.json())]).then(([p,i])=>{PTS=window.PTSO||p;INJ=window.INJO||i}).catch(()=>{}).finally(()=>{render();syncInj()});/*END*/

