import json
PH={'resume':('ɹˈɛzəmˌeɪ','ɹˈɛzjuːmˌeɪ'),'duplicate':('dˈuːplɪkət','djˈuːplɪkət'),'refund':('ɹˈiːfʌnd','ɹˈiːfʌnd'),'research':('ɹˈiːsɜːtʃ',None),'route':('ɹˈuːt','ɹˈuːt'),'update':('ʌpdˈeɪt','ʌpdˈeɪt'),'upgrade':('ʌpɡɹˈeɪd','ʌpɡɹˈeɪd')}
V=['af_heart','bm_george','am_michael','bf_emma'];J=[]
for t in json.load(open('data/tu.json',encoding='utf8')):
    d=[]
    for i,w in enumerate(t['w']):
        p=PH.get(w[0],(None,None))
        d+=[dict(t=w[0],v='af_heart',ph=p[0],s=.92),dict(t=w[0],v='bf_emma',ph=p[1],s=.92),dict(t=w[0],v='am_michael',ph=p[0],s=.62),dict(t=w[6],v=V[i%4],s=.95)]
    J.append(dict(ra=f"t{t['id']}",doan=d))
json.dump(J,open(__import__('sys').argv[1],'w',encoding='utf8'),ensure_ascii=False)
