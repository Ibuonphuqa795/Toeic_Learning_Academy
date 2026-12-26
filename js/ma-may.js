// Phần chung của đồng bộ: gọi REST và khóa thẻ đăng nhập bằng một mã. Dùng ở js/dong-bo.js (ứng dụng) và js/vao-may.js (trang đăng nhập hộ ứng dụng máy tính).
export class Loi extends Error{constructor(m,ma){super(m);this.ma=ma}}
export async function goi(u,o={}){const r=await fetch(u,{...o,signal:AbortSignal.timeout?.(25000)});let j=null;try{j=await r.json()}catch(x){}if(!r.ok)throw new Loi(j?.error?.status||j?.error?.message||String(r.status),r.status);return j}
export const gui=(u,b,o={})=>goi(u,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b),...o});
export const chuoi=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>x.toString(16).padStart(2,'0')).join('');
export const G='<svg class="gg" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.500 0 6.700 1.200 9.200 3.600l6.900-6.900C35.900 2.400 30.500 0 24 0 14.600 0 6.500 5.400 2.600 13.200l8 6.200C12.400 13.700 17.700 9.500 24 9.500z"/><path fill="#4285F4" d="M47 24.500c0-1.600-.2-3.100-.4-4.500H24v9h12.900c-.6 3-2.200 5.500-4.800 7.200l7.700 6C44.400 38 47 31.800 47 24.500z"/><path fill="#FBBC05" d="M10.500 28.600c-.5-1.500-.8-3-.8-4.600s.3-3.100.8-4.600l-8-6.200C.900 16.500 0 20.100 0 24s.900 7.500 2.600 10.800z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.700-6c-2.200 1.500-4.900 2.300-8.200 2.300-6.300 0-11.600-4.200-13.500-9.900l-8 6.200C6.500 42.600 14.600 48 24 48z"/></svg>';
// thẻ của Google là ba khúc base64url, khúc giữa là nội dung
export const docThe=t=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0))));
export const doiThe=(DB,t)=>gui(`${DB.goc.dn}accounts:signInWithIdp?key=${DB.khoa}`,{postBody:new URLSearchParams({id_token:t,providerId:'google.com'}).toString(),requestUri:'http://localhost',returnSecureToken:true,returnIdpCredential:false});
export const denGoogle=(DB,ve,st,no)=>location.assign(DB.goc.google+'?'+new URLSearchParams({client_id:DB.khach,redirect_uri:ve,response_type:'id_token',scope:'openid email profile',state:st,nonce:no,prompt:'select_account'}));
// thẻ gia hạn được khóa bằng chính mã đó; trên mạng chỉ có dấu băm của mã làm tên và bản đã khóa, sống 10 phút
const CHU='23456789ABCDEFGHJKMNPQRSTUVWXYZ',b64=u=>btoa(String.fromCharCode(...u)),un=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
const bam=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),khoa=async m=>crypto.subtle.importKey('raw',await bam('khoa:'+m),'AES-GCM',false,['encrypt','decrypt']);
export const taoSo=n=>{let m='';while(m.length<n){const x=crypto.getRandomValues(new Uint8Array(1))[0];if(x<248)m+=CHU[x%31]}return m};
const cho=async(DB,m)=>`${DB.goc.kho}projects/${DB.du}/databases/(default)/documents/ghep/`+[...await bam('ten:'+m)].map(x=>x.toString(16).padStart(2,'0')).join('');
export async function guiThe(DB,m,idToken,o){const iv=crypto.getRandomValues(new Uint8Array(12)),k=await crypto.subtle.encrypt({name:'AES-GCM',iv},await khoa(m),new TextEncoder().encode(JSON.stringify(o))),het=Date.now()+6e5;
  await goi(await cho(DB,m)+'?currentDocument.exists=false',{method:'PATCH',headers:{authorization:'Bearer '+idToken,'content-type':'application/json'},body:JSON.stringify({fields:{d:{stringValue:b64(iv)+'.'+b64(new Uint8Array(k))},han:{timestampValue:new Date(het).toISOString()}}})});return het}
export const boThe=async(DB,m)=>fetch(await cho(DB,m)+'?key='+DB.khoa,{method:'DELETE'}).catch(()=>{});
export async function layThe(DB,m){const r=await goi(await cho(DB,m)+'?key='+DB.khoa),[a,b]=r.fields.d.stringValue.split('.'),o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(a)},await khoa(m),un(b))));boThe(DB,m);return o}
