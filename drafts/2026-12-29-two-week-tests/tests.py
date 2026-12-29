# Fictional records with a planted finding in each, to see whether a plain prompt surfaces it. No real people or firms.
import csv,random,datetime as dt,sys
random.seed(11);o=sys.argv[1];w=lambda p,h,r:csv.writer(open(f'{o}/{p}','w')).writerows([h]+r);D=dt.date
# 1 a garden business: the most common job (hedges) pays worst per hour once travel and tip runs are counted
J={'Hedge cutting':(95,2.6,.7,.9),'Lawn mowing':(35,.6,.3,0),'Patio cleaning':(220,3.6,.5,0),'Fence repair':(180,2.7,.6,.2),'Border tidy':(110,2.4,.5,.3)};n={'Hedge cutting':61,'Lawn mowing':44,'Patio cleaning':12,'Fence repair':15,'Border tidy':22};r=[]
for j,c in n.items():
    p,h,t,x=J[j]
    for _ in range(c):r.append([D(2026,1,5)+dt.timedelta(random.randrange(340)),j,round(p*random.uniform(.92,1.08)),round(h*random.uniform(.85,1.2),1),round(t*random.uniform(.7,1.3),1),round(x*random.uniform(.8,1.2),1) if x else 0])
r.sort();w('1/jobs-2026.csv',['Date','Job','Charged','Hours on site','Hours driving','Hours at the tip'],r)
g={};[g.setdefault(x[1],[0,0,0]) for x in r]
for x in r:g[x[1]][0]+=x[2];g[x[1]][1]+=x[3]+x[4]+x[5];g[x[1]][2]+=1
print('1',{k:(v[2],round(v[0]/v[1],2)) for k,v in g.items()})
# 2 an electrician: win rate falls with days taken to send the quote, not with price
r=[];K='Consumer unit,Extra sockets,EV charger,Outdoor lights,Shower circuit,Rewire part'.split(',');P=[620,240,980,310,390,2400]
for i in range(74):
    k=random.randrange(6);q=D(2026,2,2)+dt.timedelta(i*4+random.randrange(3));d=random.choice([0,1,1,2,3,4,5,6,7,9]);win=random.random()<(.68 if d<=1 else .42 if d<=3 else .13);r.append([q,K[k],round(P[k]*random.uniform(.85,1.2),-1).__int__(),q+dt.timedelta(d),'Won' if win else 'Lost'])
w('2/quotes-2026.csv',['Date asked','Job','Quote','Date quote sent','Result'],r)
for a,b in((0,1),(2,3),(4,9)):s=[x for x in r if a<=(x[3]-x[0]).days<=b];print('2',a,b,len(s),round(sum(x[4]=='Won' for x in s)/len(s),2))
rel=lambda x:x[2]/P[K.index(x[1])];print('2 price vs usual, won/lost',[round(sum(map(rel,[x for x in r if x[4]==z]))/max(1,sum(x[4]==z for x in r)),2) for z in('Won','Lost')])
# 3 a commercial cleaner's sales ledger: two business customers always late, plus one private customer who must not be charged statutory interest
C=[('Bright Dental Ltd',480,30,2),('Oakfield Lettings Ltd',1250,30,41),('The Copper Kettle Cafe Ltd',220,14,0),('Marlow & Finch LLP',690,30,24),('Mrs J Harding (home)',90,14,19)];r=[];k=1001
for m in range(1,12):
    for c,a,t,l in C:
        i=D(2026,m,3);due=i+dt.timedelta(t);late=max(0,round(random.gauss(l,4))) if l else 0;pd=due+dt.timedelta(late);r.append([k,c,i,a,due,pd if pd<D(2026,12,20) else 'UNPAID']);k+=1
w('3/invoices-2026.csv',['Invoice','Customer','Date','Amount','Due','Paid on'],r)
L=[x for x in r if 'home' not in x[1] and (x[5]=='UNPAID' or x[5]>x[4])];print('3 late business invoices',len(L),'fixed sums',sum(40 if x[3]<1000 else 70 for x in L))
# 4 a dog groomer: the site sells price and equipment, the reviews are about nervous dogs
R=["Our rescue is terrified of clippers and Jo sat on the floor with him for ten minutes first. Never thought we'd manage a groom.","Lovely cut and he smells great.","Alfie shakes at the vets but trotted in here second time. They let us stay with him.","Good price, easy parking.","First groomer who didn't send us home because she growled. So patient.","Quick to reply on WhatsApp.","She stops for breaks when he gets worried. Worth every penny.","Nice clean place.","Our old girl has arthritis and they did her lying down. I cried.","Booked for Christmas, brilliant as always.","Two other groomers refused him. Jo took it slowly over three visits and now he's fine.","Great with our puppy's first time, sent photos all the way through.","Bit hard to find but worth it.","He's anxious and they gave us the quiet slot first thing. Made all the difference.","Very professional.","I didn't know anyone did nervous dogs properly until a friend told me about this place."]
open(o+'/4/reviews.txt','w').write('\n\n'.join(f'{random.choice([5,5,5,4])} stars: {x}' for x in R));open(o+'/4/website-home-page.txt','w').write("PREMIUM DOG GROOMING IN DERBYSHIRE\n\nState of the art hydrobath and professional grade dryers. Competitive prices from £32. All breeds welcome. Fully insured. City & Guilds qualified.\n\nOur services: full groom, bath and brush, nail trim, de-shedding treatment.\n\nWhy choose us? Modern equipment. Great value. Free parking. Open six days a week.\n\nBook now.")
# 5 a decorator: the original quote and the WhatsApp chat with five unpriced extras
open(o+'/5/quote.txt','w').write("Quote 214. Living room and hall.\nPrepare and paint living room walls, two coats: £420\nLiving room ceiling, two coats: £140\nHall walls, two coats: £260\nTotal £820. Labour is £190 a day. Paint included. Anything else is extra.\n")
open(o+'/5/whatsapp-chat.txt','w').write("""09/11/2026, 08:02 - Me: Morning, on my way
09/11/2026, 08:40 - Client: Great, kettle's on
09/11/2026, 10:15 - Client: While you're here could you just do the skirting in the living room? It's looking tired
09/11/2026, 10:16 - Me: Yeah no problem
09/11/2026, 15:50 - Me: Second coat going on tomorrow
10/11/2026, 09:05 - Client: The radiator looks yellow next to the new paint. Can you just give it a quick coat?
10/11/2026, 09:20 - Me: Will do
10/11/2026, 12:31 - Client: Are you ok to have the scaffold tower till Friday?
10/11/2026, 12:33 - Me: Not using one, all fine off the steps
10/11/2026, 16:10 - Client: Changed my mind on the hall colour sorry! Can we go with the grey not the cream
10/11/2026, 16:12 - Me: I've done one coat of cream. I'll get the grey in the morning
11/11/2026, 11:42 - Client: My mum's coming Friday, could you just do the downstairs loo ceiling, it's tiny
11/11/2026, 11:45 - Me: Go on then
12/11/2026, 08:55 - Client: Would you mind filling the holes where the old curtain pole was and touching up?
12/11/2026, 08:57 - Me: Sorted
12/11/2026, 17:20 - Me: All done, photos to follow. Invoice for £820 coming tonight
12/11/2026, 17:31 - Client: Looks amazing thank you!!
""")
