// Ngắt cụm trong bài đọc Part 6 và 7: đoán chỗ ngắt từ dấu câu, từ nối, giới từ và trợ động từ, không cần soạn tay từng bài.
// Nguyên tắc: thà ngắt thiếu còn hơn ngắt sai giữa một cụm đi liền. Muốn chỉnh thì thêm vào các danh sách dưới rồi chạy node tools/thu-ngat.mjs để đọc lại kết quả.
const T=s=>new Set(s.split(' '));
const NOI=T('because although though if when whenever while unless until whereas whether which who whom whose where since');// mở một mệnh đề mới
const LIEN=T('and but or so yet nor');
const GIOI=T('in on at from for with by during within without between among through throughout under over into onto across behind beside near above below against toward towards after before around along inside outside about until via despite beyond');
const TRO=T('is are was were will would can could should must may might has have had cannot does did do isn\'t aren\'t wasn\'t weren\'t won\'t can\'t couldn\'t shouldn\'t don\'t doesn\'t didn\'t hasn\'t haven\'t wouldn\'t');
const DAI=T('i you he she it we they this that these those there here who which what everyone someone anyone nobody everything nothing');
const MAO=T('a an the my your his her its our their this that these those some any each every no all both several many few two three four five six seven eight nine ten one another other');
const NGUOI=T('me him her us them you it');// giới từ đi với đại từ thì ngắn quá, để liền với động từ
const HOI=T('what who whom whose when where why how which is are was were will would can could should may might must has have had do does did don\'t doesn\'t isn\'t aren\'t');
// từ đứng trước kéo theo giới từ ngay sau nó: look for, interested in, according to. Ngắt ở giữa là hỏng nghĩa
const DINH=T('plugged according due thanks prior next close such instead because out up down off back away over look looks looked looking wait waiting waited ask asked asking pay paid paying apply applied applying depend depends deal come comes came coming go goes went going get gets got getting turn turned take taken took taking sign signed signing log logged fill filled drop dropped pick picked set hand handed check checked checking care based located interested involved responsible known full part one some most many all each both none half kind type number proud afraid tired aware capable famous ready available similar related used worry worried think thinking thought talk talked talking speak spoke speaking listen listened listening laugh laughed laughing smile believe consist participate refer referred contribute result focus focused rely agree agreed reply replied respond add added belong belongs happen happened lead leads led stop stopped keep kept hold held sit sat stand stood live lives lived work works worked working just only even right except more less much not are is was were be been being it them him her me us you');
// chữ viết tắt có dấu chấm nhưng chưa hết câu
const TAT=/^(mr|ms|mrs|dr|st|no|a\.m|p\.m|inc|ltd|co|vs|etc|e\.g|i\.e|approx|dept|ave|blvd|jr|sr)\.$/i;
const goc=s=>s.toLowerCase().replace(/[’]/g,"'").replace(/^[^a-z0-9$]+|[^a-z0-9']+$/g,'');
const SO=/^[$€£#]?\d/,THANG=/^(january|february|march|april|may|june|july|august|september|october|november|december)$/;
// ws: các chữ của một đoạn. Trả về tập vị trí i mà nên ngắt ngay trước ws[i], không tính đầu câu
export function choNgat(ws){const ra=new Set();let a=0;
  for(let i=0;i<ws.length;i++)if(i==ws.length-1||/[.!?:]["”’')]*$/.test(ws[i])&&!TAT.test(ws[i])&&!(i==a&&/^\d+\.$/.test(ws[i]))&&!/^(\(\d\)|[A-Z]\.)$/.test(ws[i])){cau(ws,a,i+1,ra);a=i+1}
  return ra}
function cau(ws,a,b,ra){if(b-a<6)return;const g=ws.slice(a,b).map(goc),n=g.length,diem=new Float32Array(n),phay=i=>/[,;][")”]*$/.test(ws[a+i-1])||/^[–—-]$/.test(ws[a+i-1]);
  // điểm càng cao càng đáng ngắt; dưới 1 thì thôi
  let coDong=false;
  for(let i=1;i<n;i++){const t=g[i],tr=g[i-1],sau=g[i+1]||'';let d=0;
    if(phay(i)){d=5;
      if(SO.test(t)&&(SO.test(tr)&&!/[a-z]/.test(t+tr)||THANG.test(g[i-2]||'')||THANG.test(tr)))d=0;// May 4, 2027
      else if(i<2)d=n>7?2:0}
    else if(/[–—]/.test(ws[a+i])&&ws[a+i].length<2)d=0;
    else if(NOI.has(t)&&!(t=='since'&&SO.test(sau))){d=4;if(/^(which|whom|whose|who)$/.test(t)&&(GIOI.has(tr)||tr=='of'))d=0;if(/^(even|only|just|as|and|but|or|ask|asked|know|knows|decide|see|check|wonder)$/.test(tr))d=/^(and|but|or)$/.test(tr)?0:1.2}
    else if(t=='once'&&DAI.has(sau))d=3;
    else if(t=='that'&&!MAO.has(sau)&&!GIOI.has(tr)&&!LIEN.has(tr)&&!/^(so|all|now|is|was|than|like|do|did|at)$/.test(tr)&&i>1)d=DAI.has(sau)||/^(the|a|an|our|your|their|his|her|my|will|would|can|is|are|was|were|has|have|had)$/.test(sau)?3:0;
    else if(t=='that'&&/^(the|a|our|your|their|his|her|my|all|each|every|this|these|no|some|one|two)$/.test(sau)&&i>1&&!GIOI.has(tr))d=3;
    else if(LIEN.has(t)&&!(t=='so'&&/^(that|far|much|many|on)$/.test(sau)===false&&/^(is|was|are|were|be|not)$/.test(tr))){// "cars and trucks" đi liền, "…, and please bring…" thì tách
      if(t=='but')d=3.5;else if(t=='so')d=/^(that|the|a|i|you|he|she|it|we|they|please|there|my|our|your|his|her|their)$/.test(sau)?3.5:0;else if(t=='yet'||t=='nor')d=0;
      else d=DAI.has(sau)&&!/^(this|these|those|here|that)$/.test(sau)||/^(please|will|is|are|was|were|has|have|then|do|can|must|ask|may|when|if)$/.test(sau)?3.5:MAO.has(sau)||GIOI.has(sau)||sau=='to'?1.6:1.1}
    else if(t=='to'&&!DINH.has(tr)&&!TRO.has(tr)&&!/^(able|want|wants|wanted|like|likes|need|needs|needed|have|has|had|going|plan|plans|hope|try|tried|trying|wish|ought|unable|happy|pleased|glad|sure|begin|began|start|started|decided|love|prefer|continue|learn|learned|forget|forgot|remember|refuse|refused|from|how|what|where|when|whether|expected|required|supposed|allowed|asked|invited|likely|free|easy|hard|welcome|close|next)$/.test(tr)&&!(SO.test(tr)&&(SO.test(sau)||THANG.test(sau)))&&!NGUOI.has(sau))d=1.6;
    else if(GIOI.has(t)&&!DINH.has(tr)&&!GIOI.has(tr)&&!LIEN.has(tr)&&!TRO.has(tr)&&!(DAI.has(tr)&&!/^(this|that|there|here)$/.test(tr))&&!NOI.has(tr)&&tr!='than'&&tr!='to'&&!NGUOI.has(sau))d=t=='about'&&SO.test(sau)?0:t=='over'&&SO.test(sau)?0:2;
    else if(TRO.has(t)&&!coDong&&i>1&&!DAI.has(tr)&&!TRO.has(tr)&&!HOI.has(g[0])&&!LIEN.has(tr)&&!/ly$|^(not|to|please|also|never|always|and|or|as|than)$/.test(tr)&&!(t=='may'&&(SO.test(sau)||GIOI.has(tr)))){d=2.5;if(/^(do|did|does|have|has|had)$/.test(t)&&/^(do|have)$/.test(t)&&!/^(not|been|to|a|an|the|no)$/.test(sau))d=1.6}
    // chữ chưa điền ở Part 6 luôn dính với chữ sau số thứ tự
    if(/^\(\d\)$/.test(ws[a+i-1]))d=0;
    if(d>=4||LIEN.has(t)&&d>=3)coDong=false;else if(TRO.has(t))coDong=true;
    diem[i]=d}
  // chọn từ điểm cao xuống, giữ mỗi cụm ít nhất hai chữ; cụm sáu chữ trở xuống thì chỉ ngắt ở chỗ thật rõ
  const cat=[0,n],vi=[...diem.keys()].filter(i=>diem[i]>=1).sort((x,y)=>diem[y]-diem[x]||Math.abs(x-n/2)-Math.abs(y-n/2));
  for(const i of vi){let l=0,r=n;for(const c of cat){if(c<=i&&c>l)l=c;if(c>i&&c<r)r=c}if(l==i)continue;const tr=i-l,ph=r-i,p=phay(i);
    if(ph<2||tr<2&&!p)continue;
    if(diem[i]<3&&(ph<2||tr<2||r-l<5))continue;
    if(diem[i]<2&&r-l<(diem[i]<1.2?9:6)||diem[i]<1.2&&(tr<4||ph<3))continue;
    if(TRO.has(g[i])&&tr<3&&r-l<9)continue;// chủ ngữ ngắn thì đọc liền với động từ
    cat.push(i)}
  for(const c of cat)if(c&&c<n)ra.add(a+c)}
const giai=s=>s.replace(/&(amp|quot|#39|lt|gt);/g,(_,k)=>({amp:'&',quot:'"','#39':"'",lt:'<',gt:'>'})[k]);
// h: HTML của một đoạn đã thoát ký tự, có thể đã gạch chân từ. Chèn dấu ngắt vào khoảng trắng, không chèn vào giữa từ đang gạch chân hay ô trống
export function ngatCum(h){const kh=[],ws=[];let chu='',sau=0;
  for(const m of h.matchAll(/<[^>]+>|\s+|[^<\s]+/g)){const s=m[0];if(s[0]=='<')sau+=s[1]=='/'?-1:1;else if(/^\s/.test(s)){if(chu){ws.push(giai(chu));chu='';kh.push([m.index,sau,ws.length])}}else chu+=s}
  if(chu)ws.push(giai(chu));const o=choNgat(ws);let ra='',vt=0;
  for(const[i,s,k]of kh)if(o.has(k)&&!s){ra+=h.slice(vt,i)+'<i class="ng" aria-hidden="true"> /</i>';vt=i}
  return ra+h.slice(vt)}
