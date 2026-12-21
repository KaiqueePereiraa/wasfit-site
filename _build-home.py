# Gera /index.html (home de producao) a partir de /modelo/index.html.
# Fluxo: editar o modelo -> python3 _build-home.py -> commit dos dois.
import hashlib,base64,re
s=open('modelo/index.html').read()
def rep(a,b):
    global s
    assert s.count(a)==1,a; s=s.replace(a,b)
REDIR="if(location.protocol==='http:'&&/(^|\\.)wasfit\\.com\\.br$/.test(location.hostname))location.replace('https:'+location.href.slice(5));"
DL="window.dataLayer=window.dataLayer||[];"
h=lambda x:"'sha256-"+base64.b64encode(hashlib.sha256(x.encode()).digest()).decode()+"'"
csp=("default-src 'self'; base-uri 'none'; object-src 'none'; form-action 'self' https://www.facebook.com; frame-src https://www.facebook.com; "
 "img-src 'self' data: https://www.facebook.com; font-src 'self'; style-src 'self' 'unsafe-inline'; "
 "script-src 'self' https://connect.facebook.net "+h(REDIR)+" "+h(DL)+"; "
 "connect-src 'self' https://script.google.com https://v1.api.wasfit.com.br https://www.facebook.com https://connect.facebook.net; "
 "media-src 'self'; manifest-src 'self'; worker-src 'self'; upgrade-insecure-requests")
rep('<meta name="robots" content="noindex,nofollow">\n<title>Modelo · nova home WasFit</title>',
 '<!-- GERADO por _build-home.py a partir de /modelo/index.html: edite o modelo e rode o script. -->\n'
 '<meta http-equiv="Content-Security-Policy" content="'+csp+'">\n'
 '<script>'+REDIR+'</script>\n<script>'+DL+'</script>\n<script src="/assets/js/meta-pixel.js"></script>\n'
 '<title>WasFit · o coordenador e a consultora 24 horas da sua escola de natação</title>\n'
 '<link rel="canonical" href="https://wasfit.com.br/">\n<meta property="og:type" content="website">\n<meta property="og:url" content="https://wasfit.com.br/">')
s=re.sub(r'<div class="mbar">.*?</div>\n','',s,count=1)
# compartilhamento e dados estruturados (Google)
import json,html as H
s=re.sub(r'<meta property="og:image" content="[^"]*">','<meta property="og:image" content="https://wasfit.com.br/assets/img/og-wasfit.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">',s,count=1)
faq=[]
for q,a_ in re.findall(r'<details><summary>(.*?)</summary><p>(.*?)</p></details>',s,re.S):
    faq.append({"@type":"Question","name":H.unescape(re.sub('<[^>]+>','',q)),"acceptedAnswer":{"@type":"Answer","text":H.unescape(re.sub('<[^>]+>','',a_))}})
ld=[{"@context":"https://schema.org","@type":"Organization","name":"WasFit","legalName":"WasFit LTDA","url":"https://wasfit.com.br/","logo":"https://wasfit.com.br/assets/img/logo-mark.png","email":"sac@wasfit.com.br","sameAs":["https://instagram.com/wasfit.ia"]},
 {"@context":"https://schema.org","@type":"SoftwareApplication","name":"WasFit","applicationCategory":"BusinessApplication","operatingSystem":"Web","url":"https://wasfit.com.br/","description":"IA que atende o WhatsApp da escola de natação e Coordenador que lê o EVO e diz a cada pessoa da equipe o que fazer hoje.","offers":{"@type":"Offer","price":"300","priceCurrency":"BRL"}},
 {"@context":"https://schema.org","@type":"FAQPage","mainEntity":faq}]
assert len(faq)>=10,len(faq)
s=s.replace('</head>','<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False).replace('</','<\\/')+'</script>\n</head>',1)

rep('<a class="brand" href="/modelo/">','<a class="brand" href="/">')
assert '<script>' not in s.split('</head>')[1] or True
open('index.html','w').write(s)
# CSP so libera os 2 scripts inline do head: confere que nao ha outro
inl=[m for m in re.findall(r'<script>(.*?)</script>',s,re.S)]  # ld+json tem type, nao entra
assert inl==[REDIR,DL],inl
print('ok',len(s))
