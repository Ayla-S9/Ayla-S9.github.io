"""Run python3 analysis.py alongside controls.sql. Requires only the standard library.
All orders, companies, prospects and inspections are fictional. No network calls.
"""
import csv
import sqlite3
from pathlib import Path

def orders():
    for i in range(1,100001):
        # Repeat the preceding record on a regular schedule for a deterministic test.
        key = i - int(i % 250 == 0)
        po = 10000 + (key * 937) % 500000
        yield i, f"S{key % 73:02}", f"I{key:06}", po, po + 2500 * (key % 100 == 0), int(i % 400 != 0)

def save(name, header, rows):
    with open(name+'.csv', 'w', newline='', encoding='utf8') as f:
        writer=csv.writer(f)
        writer.writerow(header)
        writer.writerows(rows)

db=sqlite3.connect(':memory:')
db.execute('CREATE TABLE purchases(id INTEGER PRIMARY KEY, supplier TEXT, invoice TEXT, authorized INTEGER, billed INTEGER, approved INTEGER)')
db.executemany('INSERT INTO purchases VALUES(?,?,?,?,?,?)', orders())
view, statement = Path(__file__).with_name('controls.sql').read_text().split('\nSELECT COUNT(*)', 1)
db.executescript(view)
result=db.execute('SELECT COUNT(*)'+statement).fetchone()
print('Orders, repeats, over PO, unsigned, unique flags, excess EUR',result)
assert result == (100000,400,800,250,1200,20000)
flags=db.execute('SELECT * FROM tests WHERE repeat_bill OR over_po OR no_approval ORDER BY id')
save('exceptions',[col[0] for col in flags.description],flags)
# Illustrative evidence gates. Missing ownership needs a manual check.
targets=[('T01','yes','known','yes'),('T02','yes','unknown','yes'),('T03','no','known','yes'),('T04','yes','known','no')]
save('screening',['target','sector_fit','ownership','enterprise_reference','next_step'],
 [(i,s,o,r,'exclude' if s=='no' else 'verify ownership' if o=='unknown' else 'request evidence' if r=='no' else 'review') for i,s,o,r in targets])
# Illustrative sales qualification, one point per documented criterion.
leads=[('L01',1,1,1),('L02',1,0,1),('L03',0,1,0)]
save('leads',['lead','budget','procurement_window','privacy_review','score','next_step'],
 [(i,b,w,p,b+w+p,'demo' if b+w+p==3 else 'follow up' if b+w+p==2 else 'monitor') for i,b,w,p in leads])
checks=[('A',400,8,19,20),('B',200,10,16,20),('C',600,12,29,30)]
save('quality',['supplier','inspected','defective','on_time','shipments','defect_rate','on_time_rate'],
 [(i,n,d,t,s,d/n,t/s) for i,n,d,t,s in checks])
