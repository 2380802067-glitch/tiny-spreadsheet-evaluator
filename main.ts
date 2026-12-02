import*as f from'node:fs';
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const rr=s=>{const p=s.replaceAll('$','').split(':');const a=co(p[0]);if(p.length===1)return a;const b=co(p[1]);return[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]};
function tk(s){const o=[];let a=0;TR.lastIndex=0;s=s.trim();while(a<s.length){TR.lastIndex=a;const m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;o.push(m[1]!=null?['n',+m[1]]:m[2]!=null?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]!=null?['r',rr(m[3])]:m[4]!=null?['w',m[4].toUpperCase()]:['o',m[5]])}return o}
const F=c=>({e:c}),DV='#DIV/0!',VL='#VALUE!',RF='#REF!',NM='#NAME?',NA='#N/A',NU='#NUM!',CC='#CIRC!',isE=v=>v?.e!=null,fin=x=>isFinite(x)?x:F(NU);
const NRE=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let AT,CI,FO,T,I,M;
const toN=v=>typeof v=='number'||typeof v=='boolean'?+v:v==null?0:isE(v)?v:(M=NRE.exec(v))?M[2]==='%'?+M[1]/100:+M[1]:F(VL);
const nT=n=>''+Number(n.toPrecision(15));
const toT=v=>typeof v=='string'?v:v==null?'':isE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':nT(v);
const toB=v=>typeof v=='boolean'||typeof v=='number'?!!v:isE(v)?v:v==null?false:(M=v.toUpperCase())==='TRUE'?true:M==='FALSE'?false:F(VL);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=v=>[0,'',false][rk(v)];
function ord(a,b){if(a===null)a=bl(b);if(b===null)b=bl(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const cn=(A,l,h)=>A.length>=l&&A.length<=h;
const res=v=>Array.isArray(v)?v.length===2?cv(v[0],v[1]):F(VL):v;
const wn=a=>(M=toN(res(a)),isE(M)?M:Math.trunc(M));
const rc=a=>Array.isArray(a)?a.length===2?[a[0],a[1],a[0],a[1]]:a:null;
function cv(c,r){const x=AT.get(r*32+c);if(!x)return null;if(!x.k)return x.v;if(CI.has(x))return F(CC);if(x.v==null){const sT=T,sI=I;T=x.k;I=0;let v=cm();v=res(v);x.v=v===null?0:v;T=sT;I=sI}return x.v}
function cs(q){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o}
function nums(A){const o=[];for(const a of A){const q=rc(a);const vs=q?cs(q):[toN(a)];for(const v of vs){if(isE(v))return v;if(typeof v=='number')o.push(v)}}return o}
function lk(v,L,t){let f=-1;for(let k=0;k<L.length;k++){const x=L[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f}
function side(A,l){if(!cn(A,1,2))return F(VL);const t=toT(res(A[0]));if(isE(t))return t;const n=A.length===2?wn(A[1]):1;if(isE(n))return n;if(n<0)return F(VL);return l?t.slice(0,n):n?t.slice(-n):''}
function part(A,k){if(!cn(A,1,1))return F(VL);let n=toN(res(A[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return F(NU);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const ag=A=>{const x=nums(A);if(isE(x))return x;return[x.reduce((a,b)=>a+b,0),x.length]};
const mm=(A,g)=>{const x=nums(A);if(isE(x))return x;return x.length?Math[g?'max':'min'](...x):0};
const FN={SUM:A=>{const r=ag(A);return isE(r)?r:fin(r[0])},AVERAGE:A=>{const r=ag(A);return isE(r)?r:r[1]?fin(r[0]/r[1]):F(DV)},MIN:A=>mm(A,0),MAX:A=>mm(A,1),COUNT:A=>{let n=0;for(const a of A){const q=rc(a);if(q){for(const v of cs(q))if(typeof v=='number')n++}else if(a===+a||typeof a=='boolean'||typeof a=='string'&&!isE(toN(a)))n++}return n},IF:A=>{if(!cn(A,2,3))return F(VL);const c=toB(res(A[0]));if(isE(c))return c;if(c)return res(A[1]);return A.length===3?res(A[2]):false},VLOOKUP:A=>{if(!cn(A,3,4))return F(VL);const v=res(A[0]);if(isE(v))return v;if(v===null)return F(NA);const q=rc(A[1]);if(!q)return F(VL);const col=wn(A[2]);if(isE(col))return col;const ap=A.length===4?toB(res(A[3])):true;if(isE(ap))return ap;if(col<1)return F(VL);if(col>q[2]-q[0]+1)return F(RF);const k=lk(v,cs([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return F(NA);return cv(q[0]+col-1,q[1]+k)},INDEX:A=>{if(!cn(A,2,3))return F(VL);const q=rc(A[0]);if(!q)return F(VL);let r=wn(A[1]);if(isE(r))return r;let c=1;if(A.length===3){c=wn(A[2]);if(isE(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return F(VL);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return F(RF);return cv(q[0]+c-1,q[1]+r-1)},MATCH:A=>{if(!cn(A,2,3))return F(VL);const v=res(A[0]);if(isE(v))return v;if(v===null)return F(NA);const q=rc(A[1]);if(!q)return F(VL);let t=1;if(A.length===3){t=wn(A[2]);if(isE(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return F(NA);const k=lk(v,cs(q),t);return k<0?F(NA):k+1},CONCAT:A=>{let s='';for(const a of A){const q=rc(a);for(const v of q?cs(q):[a]){const t=toT(v);if(isE(t))return t;s+=t}}return s},LEFT:A=>side(A,1),RIGHT:A=>side(A,0),LEN:A=>{if(!cn(A,1,1))return F(VL);const t=toT(res(A[0]));return isE(t)?t:t.length},DATE:A=>{if(!cn(A,3,3))return F(VL);const p=A.map(wn),e=p.find(isE);if(e)return e;if(p[0]<1900||p[0]>9999)return F(NU);const mo=p[0]*12+p[1]-1,yy=Math.floor(mo/12),d=new Date(0);d.setUTCFullYear(yy,mo-yy*12,1);const s=Math.round(d/864e5)+25569+p[2]-1;return s>=61&&s<=2958465?s:F(NU)},YEAR:A=>part(A,0),MONTH:A=>part(A,1),DAY:A=>part(A,2)};
const is=v=>T[I]?.[0]==='o'&&T[I][1]===v;
const ex=v=>{if(!is(v))throw 0;I++};
const bn=(nx,ops,f)=>()=>{let a=nx();while(T[I]?.[0]==='o'&&ops.includes(T[I][1])){const o=T[I++][1];a=f(o,a,nx())}return a};
const pr=()=>{const x=T[I++];if(!x)throw 0;if(x[0]==='n'||x[0]==='s'||x[0]==='r')return x[1];if(x[0]==='w'){if(is('(')){I++;const A=[];if(!is(')')){A.push(cm());while(is(',')){I++;A.push(cm())}}ex(')');const fn=Object.hasOwn(FN,x[1])?FN[x[1]]:0;return fn?fn(A):F(NM)}return x[1]==='TRUE'?true:x[1]==='FALSE'?false:F(NM)}if(x[1]==='('){const e=cm();ex(')');return e}throw 0};
const un=()=>{if(is('-')||is('+')){const o=T[I++][1],v=res(un());if(o==='+')return v;const x=toN(v);return isE(x)?x:x===0?0:-x}return pr()};
const pc=()=>{let a=un();while(is('%')){I++;const x=toN(res(a));a=isE(x)?x:x/100}return a};
const pw=bn(pc,'^',bi),pd=bn(pw,'*/',bi),sm=bn(pd,'+-',bi),cc=bn(sm,'&',bi),cm=bn(cc,['=','<>','<','>','<=','>='],bi);
function bi(o,a,b){a=res(a);b=res(b);if(o==='&'){const s=toT(a);if(isE(s))return s;const t=toT(b);return isE(t)?t:s+t}if(o[0]==='<'||o[0]==='>'||o[0]==='='){if(isE(a))return a;if(isE(b))return b;const r=ord(a,b);return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0}const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;if(o==='+')return fin(x+y);if(o==='-')return fin(x-y);if(o==='*')return fin(x*y);if(o==='/')return y===0?F(DV):fin(x/y);if(x===0&&y===0)return F(NU);if(x===0&&y<0)return F(DV);const p=x**y;return Number.isNaN(p)?F(NU):fin(p)}
function rf(t,s){for(const x of t){if(x[0]!=='r')continue;const q=x[1];if(q.length===2){const g=AT.get(q[1]*32+q[0]);if(g&&g.k)s.add(g)}else for(const g of FO)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])s.add(g)}}
const con=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const fv=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
function solve(t){AT=new Map();FO=[];for(const line of t.split('\n')){if(!line)continue;const tb=line.indexOf('\t'),ref=line.slice(0,tb),ct=line.slice(tb+1),f=ct[0]==='=';const x={ref,c:ref.charCodeAt(0)-64,r:+ref.slice(1),k:f?tk(ct.slice(1)):null,v:f?undefined:con(ct)};AT.set(x.r*32+x.c,x);if(f)FO.push(x)}const dp=new Map();for(const x of FO){const s=new Set();rf(x.k,s);dp.set(x,[...s])}CI=new Set();for(const x of FO){const sn=new Set([x]),st=[...dp.get(x)];while(st.length){const y=st.pop();if(y===x){CI.add(x);break}if(!sn.has(y)){sn.add(y);st.push(...dp.get(y))}}}let o='';for(const c of FO)o+=c.ref+'\t'+fv(cv(c.c,c.r))+'\n';return o}
const E=process.env,I0=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of f.readdirSync(I0).sort())f.mkdirSync(O+'/'+id,{recursive:true}),f.writeFileSync(O+'/'+id+'/values.txt',solve(f.readFileSync(I0+'/'+id+'/workbook.txt','utf8')));
