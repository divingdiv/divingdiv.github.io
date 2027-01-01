"""Rebuild the original schematic illustrations with Python 3."""
import random,math
from pathlib import Path
r=random.Random(3907)
ink='#232e30'
red='#c14425'
def start(w,h):
 global svg
 svg=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">']
def save(name):
 Path('docs/art/'+name+'.svg').write_text(''.join(svg)+'</svg>')
def line(p,c=ink,w=1):
 svg.append(f'<path fill="none" stroke="{c}" stroke-linecap="round" stroke-width="{w:.2f}" d="M'+' '.join('%.1f,%.1f'%a for a in p)+'"/>')
def dot(x,y,s,c=red):
 svg.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{s:.1f}" fill="{c}"/>')
def branch(x,y,a,l,w,d):
 pts=[(x,y)]
 for k in range(8):
  a+=r.uniform(-.27,.27)
  x+=math.cos(a)*l/8;y+=math.sin(a)*l/8
  pts.append((x,y))
  if r.random()<.095:dot(x,y,w*.48+.46,ink)
 line(pts,ink,w)
 if d:
  for s in [-1,1]:
   branch(x,y,a+s*r.uniform(.19,.85),l*r.uniform(.61,.89),max(.65,w*.69),d-1)
 elif r.random()<.15:dot(x,y,r.uniform(1.3,2.4))
start(520,490)
for i in range(12):
 a=math.tau*i/12+r.uniform(-.1,.1)
 branch(252,250,a,r.uniform(43,66),r.uniform(2.3,4),5)
dot(252,250,11,ink);dot(251,249,4,red)
save('neuron')
start(220,140)
for z in range(5,-1,-1):
 for i in range(6):
  for j in range(6):
   if (i-2.45)**2+(j-2.4)**2+(z-2.5)**2>10:continue
   x=110+(i-j)*13;y=68+(i+j)*6-z*12
   if i>2 and j>2 and z>=3:continue
   c=red if i>=2 and j>=2 else '#586d71'
   for p,opacity in [('0,0 -13,-6 0,-12 13,-6',.55),('0,0 13,-6 13,6 0,12',1),('0,0 -13,-6 -13,6 0,12',.76)]:
    svg.append(f'<polygon transform="translate({x},{y})" points="{p}" fill="{c}" fill-opacity="{opacity}" stroke="#faf8f2" stroke-width=".8"/>')
save('voxels')
start(220,140)
last=[]
for j,n in enumerate([5,7,4,2]):
 ps=[(36+49*j,70+(i-(n-1)/2)*18) for i in range(n)]
 for a in last:
  for b in ps:line([a,b],'#788583',.62)
 last=ps
for j,n in enumerate([5,7,4,2]):
 for i in range(n):
  x=36+49*j;y=70+(i-(n-1)/2)*18
  dot(x,y,5,ink if j<2 else red);dot(x,y,2,'#faf8f2')
save('network')
start(220,140)
for i in range(44):
 a=r.random()*6.28;b=r.uniform(-.021,.021);l=r.randrange(18,112)
 line([(110+k*math.cos(a+b*k),70+.75*k*math.sin(a+b*k)) for k in range(l)],red if i%4==0 else ink,r.uniform(.55,1.5))
dot(110,70,4)
save('tracks')
