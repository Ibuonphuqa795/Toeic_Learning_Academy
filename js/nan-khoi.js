// Nặn khối trơn từ hàm khoảng cách: bàn tay đá Cầu Vàng, đầu Cầu Rồng, mèo.
import {T,abs,min,hypot,clamp,mix,mauDinh} from './nen3d.js';

// Lưới bề mặt từ hàm khoảng cách (surface nets). Khối nào ở xa bề mặt thì bỏ qua cho nhanh.
export function luoiSdf(f,lo,hi,s){const K=4,nx=Math.ceil((hi[0]-lo[0])/s),ny=Math.ceil((hi[1]-lo[1])/s),nz=Math.ceil((hi[2]-lo[2])/s),X=nx+1,Y=ny+1,Z=nz+1,D=new Float32Array(X*Y*Z),id=(i,j,k)=>i+X*(j+Y*k),ng=s*K*1.35+.4;
  for(let c=0;c<Z;c+=K)for(let b=0;b<Y;b+=K)for(let a=0;a<X;a+=K){const d=f(lo[0]+(a+1.5)*s,lo[1]+(b+1.5)*s,lo[2]+(c+1.5)*s),xa=abs(d)>ng;for(let k=c;k<min(Z,c+K);k++)for(let j=b;j<min(Y,b+K);j++)for(let i=a;i<min(X,a+K);i++)D[id(i,j,k)]=xa?d:f(lo[0]+i*s,lo[1]+j*s,lo[2]+k*s)}
  const vi=new Int32Array(X*Y*Z).fill(-1),p=[],ix=[],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const d=[];let n=0;for(let c=0;c<8;c++){const v=D[id(i+(c&1),j+(c>>1&1),k+(c>>2))];d.push(v);if(v<0)n++}if(!n||n==8)continue;
    let x=0,y=0,z=0,m=0;for(const[a,b]of E)if(d[a]<0!=d[b]<0){const t=d[a]/(d[a]-d[b]);x+=mix(a&1,b&1,t);y+=mix(a>>1&1,b>>1&1,t);z+=mix(a>>2,b>>2,t);m++}vi[id(i,j,k)]=p.length/3;p.push(lo[0]+(i+x/m)*s,lo[1]+(j+y/m)*s,lo[2]+(k+z/m)*s)}
  const qd=(a,b,c,d,f)=>f?ix.push(a,b,c,a,c,d):ix.push(a,c,b,a,d,c);
  for(let k=1;k<nz;k++)for(let j=1;j<ny;j++)for(let i=1;i<nx;i++){const a=D[id(i,j,k)]<0;if(a!=D[id(i+1,j,k)]<0)qd(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)],a);if(a!=D[id(i,j+1,k)]<0)qd(vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)],a);if(a!=D[id(i,j,k+1)]<0)qd(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)],a)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g}
// Tô màu theo độ khuất: chỗ kẽ hẹp thì tối lại, đo ngay bằng hàm khoảng cách. to(x,y,z,n) trả màu gốc
export function toKhuat(g,f,to){const a=g.attributes.position,n=g.attributes.normal,c=[];for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),u=n.getX(i),v=n.getY(i),w=n.getZ(i);let k=0;for(const[h,t]of[[.5,.45],[1.4,.33],[3,.22]])k+=t*clamp(f(x+u*h,y+v*h,z+w*h)/h);c.push(...to(x,y,z,v).map(q=>q*(.3+.7*k)))}g.setAttribute('color',mauDinh(c));return g}
// Đoạn thuôn hai đầu tròn; nhập mềm hai khối
export const thuon=(x,y,z,a,b,r1,r2)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2],t=clamp((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz));return hypot(px-bx*t,py-by*t,pz-bz*t)-mix(r1,r2,t)},nhap=(a,b,k)=>{const h=clamp(.5+.5*(b-a)/k);return mix(b,a,h)-k*h*(1-h)};
