# Thu giọng đọc tự nhiên bằng Kokoro (Apache-2.0), mã hóa AAC bằng afconvert có sẵn của macOS.
# Mô hình: huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX, thư viện kokoro-onnx.
# Dùng: python3 tools/thu.py <thư mục model> <việc.json> <thư mục ra> [phần thứ i] [tổng số phần]
# Mỗi việc: {ra: tên tệp, doan: các câu, dan: lời dẫn đọc trước, hoi: câu hỏi đọc sau}; mỗi câu {t: lời, v: giọng, s: tốc độ, n: nghỉ sau câu, ipa: phiên âm từ điển nếu cần}.
# Mỗi tệp .m4a kèm .json ghi mốc [đầu, cuối] theo phần trăm giây, thứ tự: các câu của bài, lời dẫn, các câu hỏi. Tệp đã có thì bỏ qua nên thu dở vẫn chạy tiếp được.
import sys,json,os,subprocess,wave,importlib.util as iu,numpy as np,onnxruntime as ort
from kokoro_onnx import Kokoro
sp=iu.spec_from_file_location('phat_am',os.path.join(os.path.dirname(os.path.abspath(__file__)),'phat-am.py'));PA=iu.module_from_spec(sp);sp.loader.exec_module(PA)
M,J,O=sys.argv[1:4];I,N=(int(sys.argv[4]),int(sys.argv[5])) if len(sys.argv)>5 else (0,1)
o=ort.SessionOptions();o.intra_op_num_threads=2
k=Kokoro.from_session(ort.InferenceSession(M+'/model.onnx',o,providers=['CPUExecutionProvider']),M+'/voices.bin');SR=24000
os.makedirs(O,exist_ok=True)
def trim(a):
    i=np.where(np.abs(a)>.006)[0]
    return a[max(0,i[0]-500):i[-1]+1400] if len(i) else a
def doc(s):
    us=s['v'][0]=='a';l='en-us' if us else 'en-gb'
    ph=s.get('ph') or (PA.tu_ipa(s['ipa'],us) if s.get('ipa') else PA.tu(s['t'],PA.cau(s['t'],k.tokenizer.phonemize(PA.chu(s['t']),l)),us,lambda w:k.tokenizer.phonemize(w,l)))
    a,_=k.create(ph,voice=s['v'],speed=s.get('s',1.0),lang=l,is_phonemes=True)
    a=trim(np.asarray(a,dtype=np.float32));a=np.pad(a,(0,-len(a)%240))# mốc luôn rơi đúng phần trăm giây
    return a/max(1e-4,np.abs(a).max())*.86
for n,job in enumerate(json.load(open(J,encoding='utf8'))):
    f=f"{O}/{job['ra']}.m4a";mf=f"{O}/{job['ra']}.json"
    if n%N!=I or os.path.exists(mf):continue
    out=[];t=0;m={'doan':[],'dan':[],'hoi':[]};pre=np.zeros(int(SR*.1),dtype=np.float32)
    for kh in ('dan','doan','hoi'):
        for s in job.get(kh,[]):
            a=doc(s);gap=np.zeros(int(SR*s.get('n',.25)),dtype=np.float32);st=t;t+=(len(pre)+len(a)+len(gap))/SR;out+=[pre,a,gap]
            m[kh].append([round(st*100),round((st+(len(pre)+len(a))/SR+.08)*100)])
    w=f"{O}/{job['ra']}.{os.getpid()}.wav"
    with wave.open(w,'wb') as h:h.setnchannels(1);h.setsampwidth(2);h.setframerate(SR);h.writeframes((np.concatenate(out)*32767).astype('<i2').tobytes())
    subprocess.run(['afconvert',w,'-o',f,'-f','m4af','-d','aac','-b','32000','-q','127'],check=True);os.remove(w)
    json.dump(m['doan']+m['dan']+m['hoi'],open(mf+'.tam','w'));os.replace(mf+'.tam',mf);print(job['ra'],round(t,1),flush=True)
