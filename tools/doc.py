# Tạo giọng đọc bằng Kokoro (Apache-2.0). Mô hình: huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX
# Dùng: python3 doc.py <thư mục model> <việc.json> <thư mục ra> [phần thứ i] [tổng số phần]
# Mỗi việc: doan là các câu của bài; dan là lời dẫn đọc trước bài; hoi là câu hỏi đọc sau bài.
# Mốc thời gian ghi theo thứ tự: các câu của bài, rồi lời dẫn, rồi các câu hỏi.
import sys,json,os,subprocess,numpy as np,onnxruntime as ort
from kokoro_onnx import Kokoro
M,J,O=sys.argv[1:4];I,N=(int(sys.argv[4]),int(sys.argv[5])) if len(sys.argv)>5 else (0,1)
o=ort.SessionOptions();o.intra_op_num_threads=1 if N>1 else 4
k=Kokoro.from_session(ort.InferenceSession(M+'/model.onnx',o,providers=['CPUExecutionProvider']),M+'/voices.bin');SR=24000
os.makedirs(O,exist_ok=True)
def trim(a):
    i=np.where(np.abs(a)>.006)[0]
    return a[max(0,i[0]-500):i[-1]+1400] if len(i) else a
for n,job in enumerate(json.load(open(J,encoding='utf8'))):
    f=f"{O}/{job['ra']}.mp3";mf=f"{O}/{job['ra']}.json"
    if n%N!=I or (os.path.exists(f) and os.path.exists(mf)):continue
    out=[];t=0;m={'doan':[],'dan':[],'hoi':[]}
    for kh in ('dan','doan','hoi'):
        for s in job.get(kh,[]):
            v=s['v'];lang='en-gb' if v[0]=='b' else 'en-us'
            a,_=k.create(s.get('ph') or s['t'],voice=v,speed=s.get('s',1.0),lang=lang,**({'is_phonemes':True} if s.get('ph') else {}))
            a=trim(a);a=a/max(1e-4,np.abs(a).max())*.86
            gap=np.zeros(int(SR*s.get('n',.25)),dtype=np.float32);pre=np.zeros(int(SR*.1),dtype=np.float32)
            st=t;t+=(len(pre)+len(a)+len(gap))/SR;out+=[pre,a,gap];m[kh].append([round(st,3),round(st+(len(pre)+len(a))/SR+.08,3)])
    pcm=(np.concatenate(out)*32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar','24000','-ac','1','-i','-','-c:a','libmp3lame','-b:a','48k',f],input=pcm,check=True)
    json.dump(m['doan']+m['dan']+m['hoi'],open(mf,'w'));print(job['ra'],round(t,1),flush=True)
