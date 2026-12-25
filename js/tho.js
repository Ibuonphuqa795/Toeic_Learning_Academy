// Thợ dựng cảnh: chạy trong luồng riêng để màn hình không khựng. Nhận tên cảnh, trả về mảng số đã dựng xong.
import {goi} from './nen3d.js';
import {DUNG} from './canh.js';
export const lam=(ten,q)=>{const c=DUNG[ten](q),g=goi(c.sc);return[{goc:g.goc,hinh:g.hinh,mt:c.mt,khung:c.khung},g.ch]};
if(typeof document=='undefined'&&typeof postMessage=='function')onmessage=({data:{id,ten,q}})=>{try{const[k,ch]=lam(ten,q);postMessage({id,k},ch)}catch(e){postMessage({id,loi:String(e.stack||e)})}};
