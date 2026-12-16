"""Build the public, single-page résumé using ReportLab and macOS fonts.
Run python3 resume.py output.pdf, or pass the portfolio public/resume.pdf path.
"""
import sys
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle

fonts = Path('/System/Library/Fonts/Supplemental')
for name, f in [('Text','Arial'),('Bold','Arial Bold'),('Title','Georgia')]:
    pdfmetrics.registerFont(TTFont(name,str(fonts/(f+'.ttf'))))
pdfmetrics.registerFontFamily('Text',normal='Text',bold='Bold')
c = canvas.Canvas(sys.argv[1],pagesize=(612,792),invariant=1)
c.setTitle('Zackery Beyer | Software Engineer')
c.setAuthor('Zackery Beyer')
ink='#162838'
teal='#006357'
muted='#42566A'
x0=39
right=573
y=733
def text(x,y,s,size=10,font='Text',color=ink,link=None):
    c.setFillColor(HexColor(color))
    c.setFont(font,size)
    c.drawString(x,y,s)
    end=x+pdfmetrics.stringWidth(s,font,size)
    assert end<=right+1,(s,end)
    if link:c.linkURL(link,(x,y-2,end,y+size),relative=0,thickness=0)
    return end
def align(s):
    return right-pdfmetrics.stringWidth(s,'Text',10)
def section(s):
    global y
    y-=21
    end=text(x0,y,s.upper(),10,'Bold',teal)
    c.setStrokeColor(HexColor('#9EBDB9'))
    c.setLineWidth(.65)
    c.line(end+10,y+3,right,y+3)
    y-=20
def title(s,r,link=None):
    global y
    end=text(x0,y,s,11.5,'Bold',ink,link)
    assert end<align(r)-8
    text(align(r),y,r,10,'Text',muted)
    y-=15
def line(s):
    global y
    text(x0,y,s,10.3,'Text')
    y-=14
def bullet(s):
    global y
    p=Paragraph(s,ParagraphStyle('body',fontName='Text',fontSize=10.3,leading=13.9,textColor=HexColor(ink)))
    _,h=p.wrap(right-x0-13,800)
    c.setFillColor(HexColor(teal))
    c.circle(x0+4,y+3,1.45,fill=1,stroke=0)
    p.drawOn(c,x0+13,y+10.3-h)
    y-=h+6
text(x0,y,'Zackery Beyer',30,'Title')
text(align('Columbia, MO'),y+2,'Columbia, MO',10,'Text',muted)
y-=21
text(x0,y,'Software Engineer   /   Backend, data systems and infrastructure',11.5,'Bold',teal)
y-=19
for x,s,url in [(39,'zkbeyer@icloud.com','mailto:zkbeyer@icloud.com'),(164,'github.com/Zkbeyer','https://github.com/Zkbeyer'),(282,'linkedin.com/in/zackery-beyer','https://www.linkedin.com/in/zackery-beyer/'),(451,'zkbeyer.github.io/Portfolio','https://zkbeyer.github.io/Portfolio/')]:
    text(x,y,s,9.6,'Text',muted,url)
y-=9
section('Experience')
title('Garmin International  /  Software Engineer, Aviation Databases','Expected Feb 1, 2027')
line('Incoming full-time role following a summer internship on the Automated Test Equipment team.')
y-=6
title('Garmin International  /  Software Engineering Intern','May - Aug 2026')
line('Automated Test Equipment Software  |  Olathe, KS')
y-=2
bullet('Cut a large test report’s load time from <b>33 seconds to 1.6 seconds</b> by restructuring SQL queries. Replacing a full scan with a targeted step-name lookup reduced query volume by more than 80%.')
bullet('Built a PyQt5 installer that reads setup steps from SQL Server. Engineers can add software without editing code, retry individual steps and resume unattended installation after a reboot.')
bullet('Wrote two C instrument drivers and companion interfaces using NI-VISA and NI-MAX. Documented both drivers for the team and delivered a batch comparison tool that replaced serial-by-serial lookups.')
section('Selected projects')
title('Trendlines  /  Daily data game','playtrendlines.com','https://playtrendlines.com/')
bullet('Built a Svelte and TypeScript game where players sketch a trend and compare it with historical data. A Python pipeline screens time series, checks questions against sources and publishes validated JSON puzzles.')
bullet('Deployed the game on a Raspberry Pi with Docker Compose, Caddy and Cloudflare Tunnel. A Go API stores scores in SQLite and recognizes repeat submissions to avoid counting a finish twice.')
y-=4
title('Airfield GIS Pipeline  /  Boeing-sponsored senior capstone','University of Missouri','https://github.com/Zkbeyer/airfield-gis-pipeline')
bullet('Built GeoPackages, a QGIS project and Python scripts for a five-person team reconstructing three St. Louis airfields for flight simulation. Located runway thresholds with FAA surveys and refined lighting positions.')
bullet('The team delivered 15 core GIS layers with 8,162 geometry-bearing records. Runway lengths matched FAA figures to within one foot. The datasets supported both Blender scenes and a simulator export.')
y-=4
title('FaultInjector  /  Reliability testing proxy','C#  ·  ASP.NET Core  ·  Docker','https://github.com/Zkbeyer/FaultInjector')
bullet('Built a reverse proxy that simulates latency, errors and timeouts to test how services handle failures. A REST API changes fault rules while the proxy runs, so each experiment can start without a redeploy.')
section('Education')
title('University of Missouri  /  Columbia, MO','Expected Dec 2026')
line('Bachelor of Engineering in Computer Science  ·  Minor in Mathematics  ·  GPA 3.95 / 4.00')
line('Certificate in Web and Mobile Applications Development')
section('Technical skills')
for label, values in [
    ('Languages','Python, Go, C#, C++, C, SQL, TypeScript, JavaScript'),
    ('Data','SQL Server, PostgreSQL, SQLite, query optimization, ETL, QGIS'),
    ('Engineering','Linux, Docker Compose, GitHub Actions, REST APIs, unit and integration testing')]:
    text(x0,y,label,10,'Bold')
    text(122,y,values,10.3)
    y-=16
print('Bottom margin',y+14)
assert y>18
c.showPage()
c.save()
