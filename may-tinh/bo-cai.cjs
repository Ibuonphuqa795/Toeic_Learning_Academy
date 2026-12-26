// Tự thay cả ứng dụng bằng bộ cài mới trên trang GitHub: tải, kiểm mã, thoát, thay, mở lại. Không dùng autoUpdater của Electron vì trên macOS nó đòi chữ ký trả phí.
// macOS: chép .app trong tệp dmg ra chỗ tạm rồi một lệnh sh chờ ứng dụng thoát mới đổi chỗ; bản mới không mở lên được thì trả lại bản cũ. Windows: chạy lại bộ cài ở chế độ im lặng.
const fs=require('fs'),path=require('path'),{createHash}=require('crypto'),{spawn,execFile}=require('child_process');
const so=v=>String(v).replace(/^v/,'').split('.').reduce((a,x)=>a*1000+(+x||0),0);
const chay=(l,a)=>new Promise((x,z)=>execFile(l,a,{timeout:300000},(e,o,l2)=>e?z(Error(String(l2||e.message).slice(0,300))):x(String(o))));
const TEP=process.platform==='win32'?'ChuyenTauCuaQuynh-Windows.exe':process.arch==='arm64'?'ChuyenTauCuaQuynh-Mac-ChipM.dmg':+process.versions.electron.split('.')[0]>=30?'ChuyenTauCuaQuynh-Mac-Intel-Monterey.dmg':'ChuyenTauCuaQuynh-Mac-Intel.dmg';
const THAY=`P=$1;APP=$2;MOI=$3;CU=$4;LEN=$5;HONG=$6;shift 6
i=0;while kill -0 "$P" 2>/dev/null&&[ $i -lt 150 ];do sleep 0.2;i=$((i+1));done
kill -0 "$P" 2>/dev/null&&exit 1
rm -rf "$CU" "$LEN" "$HONG"
if ! mv "$APP" "$CU";then echo quyen>"$HONG";open -n "$APP" --args "$@";exit 1;fi
if ! mv "$MOI" "$APP";then rm -rf "$APP";mv "$CU" "$APP";echo quyen>"$HONG";open -n "$APP" --args "$@";exit 1;fi
open -n "$APP" --args "$@"
i=0;while [ ! -e "$LEN" ]&&[ $i -lt 90 ];do sleep 1;i=$((i+1));done
if [ -e "$LEN" ];then rm -rf "$CU";else rm -rf "$APP";mv "$CU" "$APP";echo khonglen>"$HONG";open -n "$APP" --args "$@";fi`;
// ban: bản đang chạy. lay(url): net.fetch. nguon: địa chỉ thông tin bản phát hành. them: tham số cho lần mở lại (chỉ dùng khi thử)
module.exports=({ban,lay,nguon,kho,exe,them=[]})=>{
  const mac=process.platform==='darwin',O=f=>path.join(kho,f),APP=mac?path.resolve(exe,'../../..'):'';let co=null,ngat=null,ban_=false;
  // chạy thẳng từ tệp dmg, từ thư mục Tải về bị macOS cách ly, hoặc không có quyền ghi thì không tự thay được
  const thayDuoc=()=>{if(process.platform==='win32')return true;if(!mac||!APP.endsWith('.app')||APP.includes('/AppTranslocation/'))return false;try{fs.accessSync(path.dirname(APP),fs.constants.W_OK);fs.accessSync(APP,fs.constants.W_OK);return true}catch(e){return false}};
  return{
    // gọi lúc ứng dụng lên được: báo cho lệnh thay biết là ổn, dọn tệp bộ cài. Trả về lý do nếu lần thay vừa rồi hỏng.
    len(){if(!fs.existsSync(kho))return null;let hong=null;try{hong=fs.readFileSync(O('hong'),'utf8').trim()}catch(e){}
      for(const f of['hong','tai.tam','bo-cai.dmg','bo-cai.exe','moi'])try{fs.rmSync(O(f),{recursive:true,force:true})}catch(e){}
      try{fs.writeFileSync(O('len'),JSON.stringify({ban,pid:process.pid}))}catch(e){}return hong},
    co:()=>co,
    // can: bản đầu tiên có vỏ mới, ghi trong data/ban.json. Chỉ mời khi vỏ đang chạy cũ hơn và bộ cài đó đã đóng gói xong.
    async xem(can){if(ban_||!can||so(ban)>=so(can))return co;try{const r=await lay(nguon,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(30000)});if(!r.ok)return co;const p=await r.json(),t=(p.assets||[]).find(a=>a.name===TEP),ma=/^sha256:([0-9a-f]{64})$/.exec(t?.digest||'');
      if(ma&&so(p.tag_name)>=so(can)&&so(p.tag_name)>so(ban))co={ban:String(p.tag_name).replace(/^v/,''),mb:Math.round(t.size/1e6),url:t.browser_download_url,size:t.size,ma:ma[1],tu:thayDuoc()}}catch(e){}return co},
    thoi(){ngat?.abort()},
    // bao(phần trăm hoặc 'cai'). Trả về true thì ứng dụng phải thoát ngay để được thay.
    async lam(bao){if(!co||ban_||!thayDuoc())return false;ban_=true;ngat=new AbortController();const tam=O('tai.tam'),tep=O(mac?'bo-cai.dmg':'bo-cai.exe'),dia=O('dia');let f=null;
      try{fs.mkdirSync(kho,{recursive:true});const r=await lay(co.url,{cache:'no-store',credentials:'omit',signal:ngat.signal});if(!r.ok)throw Error('tải '+r.status);
        f=fs.openSync(tam,'w');const h=createHash('sha256'),d=r.body.getReader();let n=0,cu=-1;for(;;){const nghi=setTimeout(()=>ngat.abort(),60000);let k;try{k=await d.read()}finally{clearTimeout(nghi)}if(k.done)break;const b=Buffer.from(k.value);h.update(b);fs.writeSync(f,b);n+=b.length;if(n>co.size)throw Error('tệp dài hơn bản phát hành');const p=Math.floor(n/co.size*100);if(p!==cu)bao(cu=p)}
        fs.closeSync(f);f=null;if(h.digest('hex')!==co.ma)throw Error('sai mã');fs.renameSync(tam,tep);if(ngat.signal.aborted)throw Error('thôi');ngat=null;bao('cai');
        if(!mac){await new Promise((x,z)=>{const p=spawn(tep,['--updated','/S','--force-run'],{detached:true,stdio:'ignore'});p.on('error',z);p.on('spawn',()=>{p.unref();x()})});return true}
        fs.mkdirSync(dia,{recursive:true});fs.rmSync(O('moi'),{recursive:true,force:true});fs.mkdirSync(O('moi'));await chay('/usr/bin/hdiutil',['attach','-nobrowse','-readonly','-noautoopen','-mountpoint',dia,tep]);const moi=path.join(O('moi'),'moi.app');
        try{const a=fs.readdirSync(dia).find(x=>x.endsWith('.app'));if(!a)throw Error('không thấy ứng dụng trong bộ cài');await chay('/usr/bin/ditto',[path.join(dia,a),moi])}finally{await chay('/usr/bin/hdiutil',['detach','-force',dia]).catch(()=>{})}
        await chay('/usr/bin/codesign',['--verify','--deep','--strict',moi]);const pl=(k,a)=>chay('/usr/libexec/PlistBuddy',['-c','Print :'+k,path.join(a,'Contents/Info.plist')]).then(s=>s.trim());
        if(await pl('CFBundleIdentifier',moi)!==await pl('CFBundleIdentifier',APP)||so(await pl('CFBundleShortVersionString',moi))!==so(co.ban))throw Error('bộ cài không đúng ứng dụng này');
        fs.rmSync(tep,{force:true});spawn('/bin/sh',['-c',THAY,'sh',String(process.pid),APP,moi,O('cu.app'),O('len'),O('hong'),...them],{detached:true,stdio:'ignore'}).unref();return true}
      catch(e){if(f!==null)try{fs.closeSync(f)}catch(x){}for(const t of['tai.tam','moi','bo-cai.dmg'])try{fs.rmSync(O(t),{recursive:true,force:true})}catch(x){}const thoi=!!ngat?.signal.aborted;ban_=false;ngat=null;bao({loi:thoi?'mang':String(e.message).slice(0,200)});return false}}}};
