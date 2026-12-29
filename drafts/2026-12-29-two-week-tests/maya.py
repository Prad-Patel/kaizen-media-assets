# Fictional records for one mobile hairdresser, to test the video's prompt. Nothing here is a real person.
import csv,random,datetime as dt,sys
random.seed(7);d0=dt.date(2025,4,6);out=sys.argv[1]
away={2,18,19,37,38,51};days=[d0+dt.timedelta(i) for i in range(360) if (d0+dt.timedelta(i)).weekday() in(1,3,4) and i//7 not in away][:138]
names='Joan,Priya,Mrs Allsop,Dee,Carol,Hannah,Mo,Sheila,Beth,Mrs Okafor,Lynne,Tash'.split(',');pcs='NG9,NG10,NG16,DE7,DE72,NG2,NG8'.split(',');jobs=[('Cut and blow dry',45),('Colour',82),('Trim',28),('Perm',75),('Kids cut',20)]
bank=[];cal=[]
for d in days:
    h=9
    for _ in range(random.choice([4,4,5])):
        n,(j,p)=random.choice(names),random.choice(jobs);cal.append([d,f'{h:02d}:30',f'{n}: {j}',random.choice(pcs)]);h+=2;bank.append([d,f'FASTER PAYMENT {n.upper()}',p])
pet=[2300,1900,2750,2500,2200,2650,1800,2400,2100,2950,2350,2600,2050,2450,2250,2700,1950,2150,2550,2300,2500,2400,2150,2050];pet[-1]+=56000-sum(pet)
for k,x in enumerate(pet):bank.append([d0+dt.timedelta(5+k*15),'CARD PETROL STATION',-x/100])
for m in range(12):
    y=d0+dt.timedelta(8+m*30);bank+= [[y,'DD MOBILE PHONE',-24.0],[y,'DD BROADBAND',-31.0],[y+dt.timedelta(3),'CARD SALON SUPPLIES',-round(random.uniform(35,80),2)],[y+dt.timedelta(1),'CARD SUPERMARKET',-round(random.uniform(60,110),2)]]
bank.append([dt.date(2025,4,15),'PUBLIC LIABILITY INSURANCE',-78.0]);bank.sort(key=lambda r:r[0])
w=lambda n,h,rows:csv.writer(open(f'{out}/{n}','w')).writerows([h]+rows)
w('bank-statements.csv',['Date','Description','Amount'],bank);w('calendar.csv',['Date','Time','Event','Location'],cal)
w('receipts.csv',['Date','Shop','Item','Amount'],[[dt.date(2025,2,18),'Salon Direct','Professional scissors set',185],[dt.date(2025,2,18),'Salon Direct','Hairdryer and diffuser',140],[dt.date(2025,3,3),'Salon Direct','Folding trolley and case',155],[dt.date(2025,3,11),'Salon Direct','Portable backwash basin',270]]+[[d0+dt.timedelta(5+k*15),'Petrol station','Unleaded',x/100] for k,x in enumerate(pet)])
open(f'{out}/about-me.txt','w').write("""I'm a self-employed mobile hairdresser near Nottingham. First tax return, 2025 to 2026. I started on 8 April 2025.
I drive my own car to clients' homes, about 38 miles on a working day. I have never logged my miles. So far I've only put my petrol receipts down as an expense.
I do my bookings, messages and accounts at home, about 8 hours a week.
I'm married. My husband works part time and earned about £11,000 in the year.
I have no other job and no accountant's letter yet, but I am seeing an accountant in January.
""")
print(len(days),'days',len(cal),'visits, income',sum(r[2] for r in bank if r[2]>0),'petrol',sum(pet)/100)
