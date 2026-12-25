# Tạo giọng đọc bằng Kokoro (Apache-2.0). Dùng: python3 doc.py <thư mục model> <việc.json> <thư mục ra>
import sys,json,os,subprocess,numpy as np
from kokoro_onnx import Kokoro
M,J,O=sys.argv[1:4];k=Kokoro(M+'/model.onnx',M+'/voices.bin');SR=24000
os.makedirs(O,exist_ok=True)
def trim(a):
    i=np.where(np.abs(a)>.006)[0]
    return a[max(0,i[0]-500):i[-1]+1400] if len(i) else a
for job in json.load(open(J,encoding='utf8')):
    f=f"{O}/{job['ra']}.mp3";mf=f"{O}/{job['ra']}.json"
    if os.path.exists(f) and os.path.exists(mf):continue
    out=[];t=0;m=[]
    for s in job['doan']:
        v=s['v'];lang='en-gb' if v[0]=='b' else 'en-us'
        a,_=k.create(s.get('ph') or s['t'],voice=v,speed=s.get('s',1.0),lang=lang,**({'is_phonemes':True} if s.get('ph') else {}))
        a=trim(a);a=a/max(1e-4,np.abs(a).max())*.86
        gap=np.zeros(int(SR*s.get('n',.25)),dtype=np.float32);pre=np.zeros(int(SR*.1),dtype=np.float32)
        st=t;t+=(len(pre)+len(a)+len(gap))/SR;out+=[pre,a,gap];m.append([round(st,3),round(st+(len(pre)+len(a))/SR+.08,3)])
    pcm=(np.concatenate(out)*32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar','24000','-ac','1','-i','-','-c:a','libmp3lame','-b:a','48k',f],input=pcm,check=True)
    json.dump(m,open(mf,'w'));print(job['ra'],round(t,1),flush=True)
