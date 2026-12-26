// Mục lục chín cảnh theo thứ tự ga. DUNG dựng hình (luồng riêng), DONG cho cảnh chuyển động (luồng chính).
import * as HA from './canh-hoian.js';import * as CR from './canh-caurong.js';import * as ST from './canh-sontra.js';import * as BN from './canh-bana.js';import * as HV from './canh-haivan.js';import * as NM from './canh-ngomon.js';import * as TT from './canh-truongtien.js';import * as TM from './canh-thienmu.js';import * as VT from './canh-vungtau.js';import {datMeo,dongMeo} from './meo-canh.js';
export const THU_TU=[['hoiAn','hoian'],['cauRong','caurong'],['sonTra','sontra'],['cauVang','bana'],['haiVan','haivan'],['ngoMon','ngomon'],['truongTien','truongtien'],['thienMu','thienmu'],['vungTau','vungtau']];
const DUNG_={hoiAn:HA.hoiAn,cauRong:CR.cauRong,cauVang:BN.cauVang,haiVan:HV.haiVan,ngoMon:NM.ngoMon,truongTien:TT.truongTien,thienMu:TM.thienMu,sonTra:ST.sonTra,vungTau:VT.vungTau};
// hai bé mèo ghép thêm vào từng cảnh, xem meo-canh.js
export const DUNG=Object.fromEntries(Object.entries(DUNG_).map(([t,f])=>[t,q=>datMeo(t,f(q),q)]));
export const DONG=Object.fromEntries(Object.entries(Object.assign({},...[HA,CR,ST,BN,HV,NM,TT,TM,VT].map(x=>x.DONG))).map(([t,f])=>[t,(tim,sc)=>{const d=f(tim,sc)||{},m=dongMeo(t,tim);return{...d,chay(a,b,cam,K){d.chay?.(a,b);m.chay(a,b,cam,K)},vui(){d.vui?.();m.vui()}}}]));
