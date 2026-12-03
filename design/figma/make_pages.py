from pathlib import Path
from base64 import b64encode
from html import escape
from xml.sax.saxutils import quoteattr

OUT = Path(__file__).parent / 'pages'
IMG = Path(__file__).parents[2] / 'public' / 'images'
OUT.mkdir(exist_ok=True)
photos = {key: 'data:image/jpeg;base64,' + b64encode((IMG / file).read_bytes()).decode() for key, file in {
    'chika':'mentor-chika.jpg','amara':'mentor-amara.jpg','tunde':'mentor-tunde.jpg',
    'ifeoma':'mentor-ifeoma.jpg','bola':'mentor-bola.jpg','kelechi':'mentor-kelechi.jpg'}.items()}
INK='#141414'; Y='#ffd52b'; BG='#fafaf7'; MUTED='#72726a'; LINE='#e6e6df'; WHITE='#ffffff'

def root(w,h): return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><rect width="{w}" height="{h}" fill="{BG}"/>'
def tx(x,y,text,size=12,weight=400,color=INK,font='DM Sans,Arial,sans-serif',attrs=''):
    return f'<text x="{x}" y="{y}" font-family="{font}" font-size="{size}" font-weight="{weight}" fill="{color}" {attrs}>{escape(text)}</text>'
def box(x,y,w,h,fill=WHITE,r=5,stroke='none',sw=1):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
def line(x1,y1,x2,y2,color=LINE,sw=1): return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="{sw}"/>'
def pic(key,x,y,w,h,r=5,cid='p'):
    return f'<defs><clipPath id="{cid}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"/></clipPath></defs><image href="{photos[key]}" x="{x}" y="{y}" width="{w}" height="{h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#{cid})"/>'
def avatar(key,x,y,d,cid='a'):
    return f'<defs><clipPath id="{cid}"><circle cx="{x+d/2}" cy="{y+d/2}" r="{d/2}"/></clipPath></defs><image href="{photos[key]}" x="{x}" y="{y}" width="{d}" height="{d}" preserveAspectRatio="xMidYMid slice" clip-path="url(#{cid})"/>'
def button(x,y,w,label,fill=Y,color=INK,h=40): return box(x,y,w,h,fill,3)+tx(x+13,y+h/2+4,label,10,800,color)
def mark(x,y,size=10):
    return f'<g transform="translate({x} {y}) rotate(45 {size} {size})"><rect width="{size*.75}" height="{size*.75}" fill="{Y}"/><rect x="{size}" width="{size*.75}" height="{size*.75}" fill="{INK}"/><rect y="{size}" width="{size*.75}" height="{size*.75}" fill="{INK}"/><rect x="{size}" y="{size}" width="{size*.75}" height="{size*.75}" fill="{Y}"/></g>'
def header(w,mobile=False):
    if mobile:
        return box(0,0,w,64,WHITE,0)+line(0,63,w,63,LINE)+mark(18,22,9)+tx(43,42,'the circuit',18,800,INK,'Space Grotesk,Arial,sans-serif', 'letter-spacing="-1"')+tx(w-62,41,'☰',20,700,INK)
    s=box(0,0,w,36,INK,0)+tx((w-380)/2,23,'MEP MENTORSHIP, MADE FOR NIGERIA',9,700,WHITE,attrs='letter-spacing="1.2"')
    s+=box(0,36,w,74,WHITE,0)+line(0,109,w,109,LINE)+mark(84,60,10)+tx(112,83,'the circuit',22,800,INK,'Space Grotesk,Arial,sans-serif','letter-spacing="-1.2"')
    s+=tx(476,82,'Explore mentors',11,700,INK)+tx(634,82,'How it works',11,600,'#5a5a53')+tx(761,82,'For mentors',11,600,'#5a5a53')+tx(w-261,82,'Log in',11,600,INK)+button(w-196,55,150,'Join the community  ↗')
    return s
def save(name,s):
    s+='</svg>'
    (OUT/name).write_text(s)
def mentor_card(x,y,w,key,name,title,company,field,desktop=True):
    photo_h=182 if desktop else 142
    h=314 if desktop else 264
    s=box(x,y,w,h,WHITE,4,LINE)+pic(key,x,y,w,photo_h,4,'img'+str(x)+str(y))
    s+=box(x+11,y+10,74,19,Y,2)+tx(x+18,y+24,'✓ VERIFIED',7,800,INK,attrs='letter-spacing=".4"')
    s+=tx(x+13,y+photo_h+25,name,12 if desktop else 11,800,INK,'Space Grotesk,Arial,sans-serif')
    s+=tx(x+13,y+photo_h+44,title,8 if desktop else 8,500,MUTED)
    s+=tx(x+13,y+photo_h+64,company,8,700,'#45453e')+line(x+13,y+photo_h+77,x+w-13,y+photo_h+77)
    s+=box(x+13,y+photo_h+88,79,18,'#f2f2ec',2)+tx(x+20,y+photo_h+101,field.upper(),6,800,'#44443c')
    s+=tx(x+w-115,y+photo_h+101,'●  Open to mentees',7,600,'#66665e')
    s+=line(x+13,y+h-49,x+w-13,y+h-49)+tx(x+13,y+h-22,'View profile  ↗',8,700,INK)+button(x+w-113,y+h-39,98,'Request intro',Y,INK,27)
    return s
people=[('chika','Chika Okafor','Senior Mechanical Engineer','Julius Berger Nigeria','Mechanical'),('amara','Amara Eze','Electrical Design Engineer','Arup','Electrical'),('tunde','Tunde Adebayo','MEP Project Lead','Cappa & D’Alberto','Mechanical'),('ifeoma','Ifeoma Nwosu','Water Systems Engineer','WSP','Plumbing'),('bola','Bola Ogunleye','Electrical Services Consultant','AECOM','Electrical'),('kelechi','Kelechi Umeh','Mechanical Engineer','Design Group','Plumbing')]

# HOME — desktop
w,h=1440,1180;s=root(w,h)+header(w)
s+=box(0,110,w,544,INK,0)+f'<rect x="0" y="110" width="{w}" height="544" fill="url(#dots)" opacity=".14"/><defs><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#fff"/></pattern></defs>'
s+=tx(105,191,'MEET YOUR NEXT MEP MENTOR',10,800,Y,attrs='letter-spacing="1.7"')
s+=tx(102,274,'Good advice',67,700,WHITE,'Space Grotesk,Arial,sans-serif','letter-spacing="-4"')+tx(102,344,'changes',67,700,WHITE,'Space Grotesk,Arial,sans-serif','letter-spacing="-4"')+box(99,360,322,21,Y,1)+tx(102,411,'everything.',67,700,WHITE,'Space Grotesk,Arial,sans-serif','letter-spacing="-4"')
s+=tx(105,457,'Find experienced engineers who can help you choose a path,',14,400,'#d0d0c8')+tx(105,481,'build practical skills, and feel ready for what’s next.',14,400,'#d0d0c8')
s+=box(104,508,627,61,WHITE,3,Y,2)+tx(126,545,'⌕',22,400,'#77776f')+tx(159,544,'What do you want help with?',10,400,'#888880')+line(495,521,495,555,LINE)+tx(514,544,'All fields  ▾',9,600,'#55554f')+button(622,516,98,'Find mentor  →',Y,INK,45)+tx(105,596,'✓  Free to join      ·      University students aged 18+',9,600,'#dddcd5')
s+=f'<circle cx="1070" cy="323" r="189" fill="{Y}"/>'+pic('amara',875,140,260,355,4,'homeA')+pic('chika',1092,233,203,275,4,'homeC')
s+=box(858,430,266,58,INK,3)+tx(877,454,'Amara Eze',14,800,WHITE,'Space Grotesk,Arial,sans-serif')+tx(877,473,'Electrical Design · Arup',8,500,'#ddd')+box(1107,451,193,45,WHITE,3)+tx(1120,471,'Chika Okafor',10,800)+tx(1120,487,'Mechanical · 8 years',8,500,MUTED)+box(1193,141,153,57,Y,3)+tx(1208,165,'GOOD PEOPLE.',8,800,INK,attrs='letter-spacing="1"')+tx(1208,185,'Real perspective.',12,700)+box(838,542,91,91,WHITE,46,INK,4)+tx(852,577,'BUILT FOR',8,800)+tx(853,593,'YOUR NEXT',8,800)+tx(854,609,'CHAPTER ↗',8,800)
s+=box(0,654,w,78,Y,0,'#e6bd14')+tx(132,702,'MEET PROFESSIONALS IN',8,800,'#51450b',attrs='letter-spacing="1.4"')
for x,lbl in [(362,'MECHANICAL'),(585,'ELECTRICAL'),(808,'PLUMBING')]:s+=tx(x,702,lbl,13,800,INK,'Space Grotesk,Arial,sans-serif', 'letter-spacing=".5"')+tx(x+140,702,'×',14,700,'#756000')
s+=tx(1045,700,'◇  Profiles reviewed before going live',9,700,'#3f3711')+tx(104,794,'A FEW PEOPLE TO START WITH',9,800,MUTED,attrs='letter-spacing="1.5"')+tx(104,842,'Meet your mentors.',36,700,INK,'Space Grotesk,Arial,sans-serif','letter-spacing="-2"')+button(1168,801,166,'Explore all mentors  →',Y,INK,41)
for i,p in enumerate(people[:3]):s+=mentor_card(104+i*414,867,394,*p,desktop=True)
s+=box(0,1195,1,1,INK,0)
s=s.replace('height="1180" viewBox="0 0 1440 1180"','height="1200" viewBox="0 0 1440 1200"',1)
s+=box(0,1180,w,1,INK,0)
s=s.replace('</svg>','',1)
s+=box(0,1180,w,1,INK,0)
save('desktop-home.svg',s)

# HOME — mobile
w,h=390,1040;s=root(w,h)+header(w,True)+box(0,64,w,550,INK,0)
s+=tx(20,103,'MEET YOUR NEXT MEP MENTOR',8,800,Y,attrs='letter-spacing="1.2"')+tx(18,157,'Good advice',41,700,WHITE,'Space Grotesk,Arial,sans-serif','letter-spacing="-2.4"')+tx(18,202,'changes',41,700,WHITE,'Space Grotesk,Arial,sans-serif','letter-spacing="-2.4"')+box(17,210,199,13,Y,1)+tx(18,246,'everything.',41,700,WHITE,'Space Grotesk,Arial,sans-serif','letter-spacing="-2.4"')
s+=tx(20,278,'Find a practising engineer to help you',10,400,'#d0d0c8')+tx(20,295,'choose a path, build skills, and move forward.',10,400,'#d0d0c8')+box(18,311,354,48,WHITE,3,Y,2)+tx(31,341,'⌕',18,400,MUTED)+tx(55,340,'What do you need help with?',9,400,'#888880')+button(270,316,95,'Find mentor  →',Y,INK,38)
s+=pic('amara',101,388,184,226,3,'mhA')+pic('chika',248,438,121,171,3,'mhC')+box(92,532,191,52,INK,2)+tx(106,554,'Amara Eze',11,800,WHITE,'Space Grotesk,Arial,sans-serif')+tx(106,571,'Electrical Design · Arup',7,500,'#ddd')+box(23,397,77,77,Y,39,INK,3)+tx(31,426,'VERIFIED',7,800)+tx(30,440,'MENTORS',7,800)+tx(30,455,'ONLY  ↗',7,800)
s+=box(0,614,w,67,Y,0)+tx(22,640,'MEET ENGINEERS IN',7,800,'#524600',attrs='letter-spacing="1"')+tx(21,662,'MECHANICAL   ×   ELECTRICAL   ×   PLUMBING',8,800,INK,'Space Grotesk,Arial,sans-serif')
s+=tx(20,722,'A FEW PEOPLE TO START WITH',8,800,MUTED,attrs='letter-spacing="1.2"')+tx(19,757,'Meet your mentors.',27,700,INK,'Space Grotesk,Arial,sans-serif','letter-spacing="-1.4"')+button(218,735,151,'Explore all  →',Y,INK,36)
s+=mentor_card(20,778,350,'chika','Chika Okafor','Senior Mechanical Engineer','Julius Berger Nigeria','Mechanical',False)
save('mobile-home.svg',s)

# DISCOVER — desktop
w,h=1440,1170;s=root(w,h)+header(w)+box(0,110,w,224,INK,0)
s+=tx(130,151,'Home   ›   Explore mentors',9,500,'#c3c3bb')+tx(130,194,'FIND SOMEONE WHO GETS IT',8,800,Y,attrs='letter-spacing="1.5"')+tx(128,249,'Find your mentor.',43,700,WHITE,'Space Grotesk,Arial,sans-serif','letter-spacing="-2.5"')+box(329,235,184,13,Y,1)+tx(131,278,'Real MEP professionals, ready to help you figure out what comes next.',11,400,'#c9c9c2')
s+=box(130,303,1180,59,WHITE,3,Y,2)+tx(151,339,'⌕',20,400,MUTED)+tx(183,339,'Search mentors, skills, or companies',10,400,'#888880')+tx(130,401,'DISCIPLINE',8,800,MUTED,attrs='letter-spacing="1"')
for x,lbl,wid,sel in [(130,'All fields',92,True),(231,'Mechanical',116,False),(356,'Electrical',104,False),(469,'Plumbing',98,False)]:s+=box(x,414,wid,31,INK if sel else WHITE,3,INK if sel else LINE)+tx(x+12,434,lbl,9,700,Y if sel else '#53534d')
s+=tx(130,490,'6 mentors',11,800,INK)+tx(195,490,'ready to share what they know',9,500,MUTED)+box(1177,466,133,32,WHITE,3,LINE)+tx(1191,486,'Recommended  ▾',8,600,'#55554f')
for i,p in enumerate(people):s+=mentor_card(130+(i%3)*400,512+(i//3)*327,376,*p,desktop=True)
s+=box(130,1180,1178,61,'#fff5bf',3)+tx(155,1206,'✓  Every mentor is reviewed by our team.',9,800,INK)+tx(155,1224,'Profiles are checked before they’re visible to students.',8,500,MUTED)
s=s.replace('height="1170" viewBox="0 0 1440 1170"','height="1260" viewBox="0 0 1440 1260"',1);save('desktop-discover.svg',s)

# DISCOVER — mobile
w,h=390,1250;s=root(w,h)+header(w)+box(0,64,w,204,INK,0)+tx(19,98,'Home  ›  Find a mentor',8,500,'#c3c3bb')+tx(19,136,'FIND YOUR MEP PERSON',8,800,Y,attrs='letter-spacing="1"')+tx(18,181,'Find your mentor.',29,700,WHITE,'Space Grotesk,Arial,sans-serif','letter-spacing="-1.5"')+tx(20,205,'Reviewed professionals, ready to help.',9,400,'#c9c9c2')
s+=box(18,220,354,47,WHITE,3,Y,2)+tx(31,250,'⌕',18,400,MUTED)+tx(56,249,'Search skills, names, companies',8,400,'#888880')
s+=tx(19,301,'DISCIPLINE',8,800,MUTED,attrs='letter-spacing="1"')
for x,lbl,width,sel in [(19,'All',55,True),(81,'Mechanical',100,False),(190,'Electrical',82,False),(281,'Plumbing',76,False)]:s+=box(x,312,width,28,INK if sel else WHITE,3,INK if sel else LINE)+tx(x+8,331,lbl,7,700,Y if sel else '#555')
s+=tx(20,372,'6 mentors',10,800,INK)+tx(90,372,'·  recommended',8,500,MUTED)
for i,p in enumerate(people[:3]):s+=mentor_card(20,392+i*278,350,*p,desktop=False)
s+=box(20,1234,350,1,LINE,0)
s=s.replace('height="1250" viewBox="0 0 390 1250"','height="1260" viewBox="0 0 390 1260"',1);save('mobile-discover.svg',s)

# REQUESTS — desktop
w,h=1440,1000;s=root(w,h)+header(w)+box(0,110,w,222,INK,0)+tx(130,151,'Home   ›   My requests',9,500,'#c3c3bb')+tx(130,193,'YOUR MENTORSHIP JOURNEY',8,800,Y,attrs='letter-spacing="1.4"')+tx(128,250,'My requests.',43,700,WHITE,'Space Grotesk,Arial,sans-serif','letter-spacing="-2.4"')+box(318,235,182,13,Y,1)+tx(130,278,'Every good conversation starts with one honest question.',11,400,'#c9c9c2')
s+=box(130,355,1180,54,INK,4)+tx(154,389,'MENTOR',8,800,Y,attrs='letter-spacing="1"')+tx(681,389,'YOUR NOTE',8,800,Y,attrs='letter-spacing="1"')+tx(968,389,'STATUS',8,800,Y,attrs='letter-spacing="1"')+tx(1150,389,'NEXT STEP',8,800,Y,attrs='letter-spacing="1"')
rows=[('chika','Chika Okafor','Senior Mechanical Engineer','I’d love to learn about HVAC design and site experience.','PENDING','Waiting for reply'),('amara','Amara Eze','Electrical Design Engineer','I’m curious about your path into electrical design.','ACCEPTED','Open conversation  →'),('tunde','Tunde Adebayo','MEP Project Lead','Could you share how project delivery works in practice?','DECLINED','Browse other mentors')]
for i,(key,name,title,note,status,nexts) in enumerate(rows):
 y=409+i*112;s+=box(130,y,1180,112,WHITE,0,LINE)+avatar(key,153,y+26,53,'req'+str(i))+tx(219,y+49,name,11,800,INK,'Space Grotesk,Arial,sans-serif')+tx(219,y+68,title,8,500,MUTED)+tx(492,y+55,'“'+note+'”',8,500,'#55554f')
 fill='#fff4bd' if i==0 else ('#edf3eb' if i==1 else '#f6ece9'); col='#725900' if i==0 else ('#54744e' if i==1 else '#9b675c')
 s+=box(965,y+37,78,23,fill,14)+tx(978,y+52,status,7,800,col)+tx(1150,y+56,nexts,8,700,INK)
s+=box(130,785,1180,77,Y,3)+tx(155,816,'A good first message can be simple.',10,800,INK,'Space Grotesk,Arial,sans-serif')+tx(155,838,'Share what you’re studying, what you’re curious about, or one question you’d like to ask.',9,500,'#514719')+button(1090,803,186,'Explore more mentors  →',INK,WHITE,40)
s+=tx(130,913,'YOUR CONNECTIONS ARE PRIVATE',8,800,MUTED,attrs='letter-spacing="1.3"')+tx(130,934,'Chat is unlocked only after a mentor accepts your request.',9,500,MUTED)
save('desktop-requests.svg',s)
# REQUESTS — mobile
w,h=390,1060;s=root(w,h)+header(w,True)+box(0,64,w,174,INK,0)+tx(19,96,'Home  ›  My requests',8,500,'#c3c3bb')+tx(19,134,'YOUR MENTORSHIP JOURNEY',7,800,Y,attrs='letter-spacing="1"')+tx(18,177,'My requests.',30,700,WHITE,'Space Grotesk,Arial,sans-serif','letter-spacing="-1.5"')+tx(19,207,'Track the conversations you have started.',8,400,'#c9c9c2')
for i,(key,name,title,note,status,nexts) in enumerate(rows):
 y=262+i*183;s+=box(18,y,354,169,WHITE,4,LINE)+avatar(key,31,y+17,45,'mreq'+str(i))+tx(86,y+37,name,10,800,INK,'Space Grotesk,Arial,sans-serif')+tx(86,y+53,title,7,500,MUTED)+box(31,y+76,78,21,'#fff4bd' if i==0 else ('#edf3eb' if i==1 else '#f6ece9'),13)+tx(42,y+91,status,7,800,'#735b00' if i==0 else ('#54744e' if i==1 else '#9b675c'))+tx(31,y+119,'YOUR NOTE',6,800,MUTED,attrs='letter-spacing=".8"')+tx(31,y+139,'“'+note[:44]+'…”',7,500,'#55554f')+line(31,y+148,359,y+148)+tx(31,y+163,nexts,7,800,INK)
s+=box(18,823,354,76,Y,3)+tx(31,849,'Your conversations stay private.',9,800,INK,'Space Grotesk,Arial,sans-serif')+tx(31,868,'Chat opens after a mentor accepts.',8,500,'#514719')+tx(19,936,'Browse mentors  →',9,800,INK)
save('mobile-requests.svg',s)

# MESSAGES — desktop
w,h=1440,1000;s=root(w,h)+header(w)+tx(130,153,'Home   ›   Messages',9,500,MUTED)+tx(130,211,'THE CONVERSATION STARTS HERE',8,800,'#716000',attrs='letter-spacing="1.4"')+tx(128,269,'Your messages.',40,700,INK,'Space Grotesk,Arial,sans-serif','letter-spacing="-2"')+box(130,304,1180,590,WHITE,5,LINE)
s+=box(130,304,280,590,WHITE,5,LINE)+line(410,304,410,894,LINE)+tx(153,340,'Messages',15,700,INK,'Space Grotesk,Arial,sans-serif')+box(232,317,20,20,Y,10)+tx(239,331,'1',8,800,INK)
s+=box(131,359,278,78,'#fff8d1',0)+avatar('amara',148,374,45,'mb1')+tx(207,386,'Amara Eze',10,800,INK)+tx(207,403,'Electrical Design Engineer',7,500,MUTED)+tx(207,422,'You’re welcome, Nneka! What are…',7,400,'#8b8b83')+tx(154,472,'Your chats unlock after acceptance.',7,500,MUTED)
s+=tx(438,341,'Amara Eze  ✓',10,800,INK)+tx(438,360,'●  Active recently · Arup',8,500,'#77776f')+tx(438,418,'TODAY',7,800,MUTED,attrs='letter-spacing="1.1"')
s+=box(440,443,346,48,'#f0f0ec',7)+tx(456,472,'Hi Amara, thanks for accepting my request!',8,500,'#45453f')+box(805,503,397,56,'#fff0a1',7)+tx(821,526,'You’re welcome, Nneka! What are you working',8,500,'#45453f')+tx(821,543,'on at the moment?',8,500,'#45453f')+box(440,571,370,44,'#f0f0ec',7)+tx(456,598,'I’m learning Revit and getting into lighting design.',8,500,'#45453f')
s+=box(440,813,833,43,WHITE,4,LINE)+tx(457,839,'Write a message…',8,400,'#92928a')+button(1224,819,35,'➤',INK,Y,31)+tx(695,879,'🔒  Private one-to-one chat',7,500,MUTED)
save('desktop-messages.svg',s)
# MESSAGES — mobile
w,h=390,844;s=root(w,h)+header(w,True)+box(0,64,w,61,WHITE,0)+tx(19,101,'‹',27,500,INK)+avatar('amara',55,77,34,'mchat')+tx(98,91,'Amara Eze  ✓',10,800,INK)+tx(98,106,'●  Active recently · Arup',7,500,MUTED)+tx(339,100,'⋯',19,700,INK)
s+=box(0,125,w,631,'#fffefb',0)+tx(148,158,'TODAY',7,800,MUTED,attrs='letter-spacing="1"')+box(18,190,295,47,'#f0f0ec',8)+tx(30,219,'Hi Amara, thanks for accepting my request!',8,500,'#45453f')+box(76,250,296,58,'#fff0a1',8)+tx(88,274,'You’re welcome, Nneka! What are you',8,500,'#45453f')+tx(88,291,'working on at the moment?',8,500,'#45453f')+box(18,324,306,52,'#f0f0ec',8)+tx(30,347,'I’m learning Revit and getting into',8,500,'#45453f')+tx(30,363,'lighting design.',8,500,'#45453f')+box(69,390,303,48,'#fff0a1',8)+tx(81,419,'That’s a great place to start. Want a few tips?',8,500,'#45453f')
s+=box(15,702,360,43,WHITE,4,LINE)+tx(29,729,'Write a message…',8,400,'#92928a')+button(333,709,33,'➤',INK,Y,30)+tx(89,779,'🔒  Private one-to-one chat',7,500,MUTED)+box(0,802,w,42,WHITE,0)+tx(31,828,'⌂       Explore         Requests        Messages',8,700,INK)
save('mobile-messages.svg',s)

# MENTOR HUB — desktop
w,h=1440,1040;s=root(w,h)+header(w)+box(0,110,w,420,Y,0)+tx(130,155,'Home   ›   For mentors',9,600,'#4f440f')+tx(130,202,'PASS ON WHAT YOU’VE LEARNED',9,800,'#403600',attrs='letter-spacing="1.5"')+tx(127,263,'Someone’s next step',43,700,INK,'Space Grotesk,Arial,sans-serif','letter-spacing="-2.3"')+tx(127,312,'could start with you.',43,700,INK,'Space Grotesk,Arial,sans-serif','letter-spacing="-2.3"')+box(125,324,390,16,WHITE,1)+tx(130,359,'You don’t need all the answers. Just a little time,',11,400,'#504719')+tx(130,379,'a real story, and a willingness to help.',11,400,'#504719')+button(130,402,172,'Become a mentor  →',INK,WHITE,42)
s+=f'<circle cx="1028" cy="325" r="140" fill="none" stroke="#171717" stroke-width="1"/><circle cx="1028" cy="325" r="110" fill="#f8df68"/><text x="996" y="349" font-family="DM Sans" font-size="48" fill="#171717">✳</text>'+box(1090,222,157,83,INK,3)+tx(1105,247,'ONE CONVERSATION',7,800,Y,attrs='letter-spacing="1"')+tx(1105,273,'can open a',16,700,WHITE,'Space Grotesk,Arial,sans-serif')+tx(1105,293,'whole door.',16,700,WHITE,'Space Grotesk,Arial,sans-serif')
s+=tx(130,591,'WHY MENTOR WITH US',8,800,MUTED,attrs='letter-spacing="1.4"')
benefits=[('01','Give back, on your terms.','Set the number of students you can support.'),('02','Keep it simple.','Accept or decline requests when it suits you.'),('03','Make your experience count.','Share what you wish you had known.')]
for i,(n,title,desc) in enumerate(benefits):
 x=130+i*395;s+=box(x,613,370,99,WHITE,4,LINE)+box(x+15,628,29,29,Y,2)+tx(x+24,648,n,8,800,INK)+tx(x+58,647,title,10,800,INK,'Space Grotesk,Arial,sans-serif')+tx(x+58,671,desc,8,500,MUTED)
s+=box(130,754,1180,56,INK,3)+tx(154,789,'YOUR MENTOR PREVIEW',8,800,Y,attrs='letter-spacing="1.2"')+tx(412,789,'A little help can go a long way.',12,700,WHITE,'Space Grotesk,Arial,sans-serif')+button(1116,763,170,'Start your application  →',Y,INK,38)
s+=tx(130,864,'Mentor approval',10,800,INK)+tx(130,886,'Profiles are reviewed by our team before they go live.',8,500,MUTED)+tx(130,940,'Requests include a student’s study area and a short note. Chat is available only after acceptance.',8,500,MUTED)
save('desktop-mentor.svg',s)
# MENTOR HUB — mobile
w,h=390,1020;s=root(w,h)+header(w,True)+box(0,64,w,440,Y,0)+tx(19,100,'Home  ›  For mentors',8,600,'#51460e')+tx(19,139,'PASS ON WHAT YOU’VE',8,800,'#514600',attrs='letter-spacing="1"')+tx(17,184,'Someone’s next step',29,700,INK,'Space Grotesk,Arial,sans-serif','letter-spacing="-1.3"')+tx(17,218,'could start with you.',29,700,INK,'Space Grotesk,Arial,sans-serif','letter-spacing="-1.3"')+tx(20,251,'A little time. A real story. One conversation',8,400,'#504719')+tx(20,266,'that helps a student find their footing.',8,400,'#504719')+button(20,282,171,'Become a mentor  →',INK,WHITE,39)
s+=pic('tunde',192,321,145,181,3,'mentorMobile')+box(17,340,156,68,INK,3)+tx(30,360,'ONE CONVERSATION',7,800,Y)+tx(30,382,'can open a',13,700,WHITE,'Space Grotesk,Arial,sans-serif')+tx(30,399,'whole door.',13,700,WHITE,'Space Grotesk,Arial,sans-serif')
s+=tx(20,548,'WHY MENTOR WITH US',8,800,MUTED,attrs='letter-spacing="1.2"')
for i,(title,desc) in enumerate([('Give back, on your terms.','Choose a capacity that works for you.'),('Keep it simple.','Accept or decline requests when ready.'),('Make your experience count.','Share what you wish you had known.')]):
 y=566+i*90;s+=box(18,y,354,78,WHITE,4,LINE)+box(30,y+15,28,28,Y,2)+tx(39,y+34,'0'+str(i+1),8,800,INK)+tx(70,y+31,title,9,800,INK,'Space Grotesk,Arial,sans-serif')+tx(70,y+52,desc,7,500,MUTED)
s+=box(18,862,354,63,INK,3)+tx(31,887,'MENTOR APPLICATION',7,800,Y)+tx(31,906,'Reviewed before profile goes live.',8,500,WHITE)+tx(19,968,'Become a mentor  →',9,800,INK)+box(0,990,w,30,WHITE,0)+tx(31,1010,'⌂       Explore         Requests        Messages',8,700,INK)
save('mobile-mentor.svg',s)

# PROFILE DETAIL — desktop / mobile
key='amara';w,h=1440,1000;s=root(w,h)+header(w)+tx(130,152,'Home   ›   Explore mentors   ›   Profile',9,500,MUTED)+box(130,185,1180,685,WHITE,5,LINE)+pic(key,130,185,423,685,5,'profileDesk')+box(147,203,86,22,Y,2)+tx(156,218,'✓ VERIFIED',8,800,INK,attrs='letter-spacing=".5"')
s+=tx(596,250,'MEP PROFESSIONAL · ABUJA, NIGERIA',8,800,'#6c5600',attrs='letter-spacing="1.3"')+tx(593,303,'Amara Eze',36,700,INK,'Space Grotesk,Arial,sans-serif','letter-spacing="-1.8"')+tx(596,334,'Electrical Design Engineer · Arup',11,500,MUTED)+line(596,358,1268,358)
s+=tx(596,398,'A LITTLE ABOUT ME',8,800,MUTED,attrs='letter-spacing="1.2"')+tx(596,428,'Passionate about making the built environment',11,400,'#45453f')+tx(596,451,'work better. I can share how electrical design moves',11,400,'#45453f')+tx(596,474,'from calculations to commissioning, and what I wish',11,400,'#45453f')+tx(596,497,'I knew when I was starting out.',11,400,'#45453f')
s+=tx(596,548,'AREAS I CAN HELP WITH',8,800,MUTED,attrs='letter-spacing="1.2"')
for i,lbl in enumerate(['Building services','Design tools','Portfolio review']):s+=box(596+i*150,563,135,29,'#f3f3ef',3)+tx(608+i*150,582,lbl,8,700,'#4c4c45')
s+=box(596,623,672,93,'#f5f5f0',3)+tx(615,651,'6+',17,700,INK,'Space Grotesk,Arial,sans-serif')+tx(615,671,'YEARS IN INDUSTRY',7,700,MUTED)+line(804,637,804,703,'#deded5')+tx(834,651,'2',17,700,INK,'Space Grotesk,Arial,sans-serif')+tx(834,671,'CAPACITY THIS MONTH',7,700,MUTED)+line(1025,637,1025,703,'#deded5')+tx(1054,651,'●  Open',11,700,'#52764e')+tx(1054,671,'TO NEW MENTEES',7,700,MUTED)
s+=button(596,752,201,'Request a conversation  →',Y,INK,48)+tx(817,782,'♡  Save profile',9,700,'#55554e')+tx(596,833,'For university students aged 18+ · Private chat begins after acceptance',8,500,MUTED)
save('desktop-profile.svg',s)
w,h=390,1000;s=root(w,h)+header(w,True)+pic(key,0,64,w,267,0,'profileMob')+box(17,82,86,22,Y,2)+tx(27,97,'✓ VERIFIED',8,800,INK)+box(0,295,w,51,'#141414',0)+tx(20,327,'Amara Eze  ·  Electrical Design Engineer',9,700,WHITE,'Space Grotesk,Arial,sans-serif')
s+=tx(20,388,'MEP PROFESSIONAL · ABUJA, NIGERIA',7,800,'#765c00',attrs='letter-spacing=".7"')+tx(18,431,'Amara Eze',29,700,INK,'Space Grotesk,Arial,sans-serif','letter-spacing="-1.5"')+tx(20,454,'Electrical Design Engineer · Arup',8,500,MUTED)+line(20,476,370,476)
s+=tx(20,510,'A LITTLE ABOUT ME',8,800,MUTED,attrs='letter-spacing="1"')+tx(20,536,'Passionate about making the built environment',8,400,'#45453f')+tx(20,554,'work better. Happy to talk design tools, building',8,400,'#45453f')+tx(20,572,'services, and finding your first steps in the field.',8,400,'#45453f')+tx(20,615,'AREAS I CAN HELP WITH',8,800,MUTED,attrs='letter-spacing="1"')
for i,lbl in enumerate(['Building services','Design tools','Portfolio review']):s+=box(20+i*112,630,104,26,'#f3f3ef',3)+tx(27+i*112,647,lbl,6,700,'#4c4c45')
s+=box(20,676,350,68,'#f3f3ef',3)+tx(33,702,'6+ years',10,800,INK)+tx(33,723,'Industry experience',7,500,MUTED)+line(180,686,180,734,'#deded5')+tx(198,702,'●  Open',9,800,'#52764e')+tx(198,723,'To new mentees',7,500,MUTED)
s+=button(20,776,350,'Request a conversation  →',Y,INK,45)+tx(92,840,'♡  Save profile',9,700,'#55554e')+tx(43,885,'Chat begins only after acceptance. Keep it respectful.',7,500,MUTED)+box(0,940,w,60,WHITE,0)+tx(31,976,'⌂       Explore         Requests        Messages',8,700,INK)
save('mobile-profile.svg',s)

# STUDENT SIGN-UP — desktop / mobile (18+ eligibility gate)
w,h=1440,920;s=root(w,h)+box(0,0,w,h,INK,0)+box(101,81,1238,758,BG,6)+mark(145,118,10)+tx(174,140,'the circuit',21,800,INK,'Space Grotesk,Arial,sans-serif','letter-spacing="-1"')
s+=tx(178,256,'YOUR NEXT STEP STARTS HERE',9,800,'#715900',attrs='letter-spacing="1.5"')+tx(175,319,'Good advice.',47,700,INK,'Space Grotesk,Arial,sans-serif','letter-spacing="-2.6"')+tx(175,372,'Real people.',47,700,INK,'Space Grotesk,Arial,sans-serif','letter-spacing="-2.6"')+box(172,382,284,15,Y,1)+tx(178,407,'A little guidance can change your whole',11,500,MUTED)+tx(178,430,'picture of what comes next.',11,500,MUTED)
s+=pic('chika',176,474,216,244,3,'signupFace')+box(176,668,216,50,INK,2)+tx(190,689,'Chika Okafor',10,800,WHITE,'Space Grotesk,Arial,sans-serif')+tx(190,706,'Senior Mechanical Engineer',7,500,'#ddd')
s+=box(581,171,1,574,LINE,0)+tx(668,234,'CREATE YOUR ACCOUNT',9,800,'#745c00',attrs='letter-spacing="1.4"')+tx(666,281,'Join The Circuit',32,700,INK,'Space Grotesk,Arial,sans-serif','letter-spacing="-1.4"')+tx(668,307,'For Nigerian engineering undergraduates aged 18+.',9,500,MUTED)
for i,(label,value) in enumerate([('Full name','Your full name'),('Email address','you@university.edu.ng'),('Password','At least 8 characters')]):
 y=352+i*78;s+=tx(668,y,label,8,700,'#4c4c45')+box(668,y+10,512,42,WHITE,3,LINE)+tx(682,y+36,value,9,400,'#999990')
s+=box(668,600,15,15,Y,2,INK)+tx(692,612,'I confirm I am 18 years old or above.',8,700,INK)+tx(692,629,'The Circuit is currently for university students only.',7,500,MUTED)+button(668,663,512,'Create student account  →',INK,Y,44)+tx(709,731,'Already a member?  Log in',8,600,'#55554e')
save('desktop-student-signup.svg',s)
w,h=390,870;s=root(w,h)+header(w,True)+box(0,64,w,806,BG,0)+tx(20,104,'YOUR NEXT STEP STARTS HERE',8,800,'#715900',attrs='letter-spacing="1"')+tx(18,149,'Join The Circuit',31,700,INK,'Space Grotesk,Arial,sans-serif','letter-spacing="-1.4"')+tx(20,174,'A little guidance can change your whole path.',8,500,MUTED)
s+=pic('chika',18,194,354,155,3,'signupMobile')+box(28,292,172,47,INK,2)+tx(40,312,'Chika Okafor',9,800,WHITE,'Space Grotesk,Arial,sans-serif')+tx(40,329,'Senior Mechanical Engineer',6,500,'#ddd')+tx(20,391,'CREATE YOUR ACCOUNT',8,800,'#745c00',attrs='letter-spacing="1.2"')
for i,(label,value) in enumerate([('Full name','Your full name'),('Email address','you@university.edu.ng'),('Password','At least 8 characters')]):
 y=408+i*71;s+=tx(20,y,label,8,700,'#4c4c45')+box(20,y+9,350,38,WHITE,3,LINE)+tx(33,y+34,value,8,400,'#999990')
s+=box(20,645,14,14,Y,2,INK)+tx(42,657,'I confirm I am 18 years old or above.',7,700,INK)+tx(42,674,'For university students only.',7,500,MUTED)+button(20,699,350,'Create student account  →',INK,Y,42)+tx(112,774,'Already a member?  Log in',8,600,'#55554e')+tx(51,815,'By joining, you agree to keep this a safe community.',7,500,MUTED)
save('mobile-student-signup.svg',s)

# Minimal, printable frame catalogue as its own SVG.
w,h=1440,880;s=root(w,h)+box(0,0,w,220,INK,0)+mark(83,62,12)+tx(119,84,'the circuit / design library',22,800,WHITE,'Space Grotesk,Arial,sans-serif')+tx(82,145,'All screens. Two breakpoints. One bold system.',37,700,WHITE,'Space Grotesk,Arial,sans-serif','letter-spacing="-2"')+tx(84,178,'Figma-ready page frames · black / signal yellow / warm white',10,500,'#d0d0c8')
for i,(title,desc) in enumerate([('01  Home','Mentor-led homepage and primary search'),('02  Discover','MEP directory, filters, verified profiles'),('03  Requests','Pending, accepted and declined states'),('04  Messages','Accepted-pair private chat'),('05  Mentor hub','Mentor proposition and incoming requests'),('06  Profile','Detailed mentor context and capacity'),('07  Student sign-up','18+ eligibility and registration gate')]):
 x=83+(i%2)*638;y=265+(i//2)*145;s+=box(x,y,590,106,WHITE,4,LINE)+box(x+14,y+14,38,38,Y,3)+tx(x+22,y+39,f'{i+1:02}',10,800,INK)+tx(x+70,y+39,title,14,800,INK,'Space Grotesk,Arial,sans-serif')+tx(x+70,y+67,desc,9,500,MUTED)+tx(x+516,y+39,'WEB + MOBILE',7,800,'#705900',attrs='letter-spacing=".7"')
save('screens-index.svg',s)
print(f'Created {len(list(OUT.glob("*.svg")))} separate Figma-ready screens in {OUT}')
