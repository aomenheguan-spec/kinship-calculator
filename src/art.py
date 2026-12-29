from pathlib import Path
import random

folder = Path(__file__).resolve().parent


def build_art():
    raw=(folder/'art.html').read_text(encoding='utf-8')
    waves=''.join(f'<path d="M-20 {40+i*4}C54 {33+i*2} 68 {122+i*2} 154 {104+i*3} 252 {86+i*3} 283 {213+i*3} 402 {173+i*3}Q459 {161+i*3} 557 {244+i*2}" stroke-width=".84"/>' for i in range(10))
    curls=''.join(f'<path d="M-12 {194+i*4}C65 {117+i*5} 101 {258+i*3} 182 {229+i*4} 226 {213+i*4} 258 {305+i*3} 349 {293+i*3}" stroke-width=".86"/>' for i in range(11))
    rng=random.Random(711)
    stars=[]
    for i in range(122):
        x=rng.uniform(0,100);y=rng.uniform(0,100)
        if 25<x<75 and 21<y<85:continue
        size=rng.uniform(1.5,4.1);type=''
        if i%4==0:type='spark';size=rng.uniform(6,13)
        elif i%9==1:type='bokeh';size=rng.uniform(6,14)
        elif i%5==2:type='fleck';size=rng.uniform(2,5)
        stars.append(f'<i class="{type}" style="left:{x:.1f}%;top:{y:.1f}%;--s:{size:.1f}px;--delay:-{rng.random()*10:.2f}s;--dur:{rng.random()*5+5:.2f}s;--op:{rng.uniform(.35,.94):.2f}"></i>')
    flower=['<svg viewBox="-90 -90 180 180" fill="none" stroke="currentColor" stroke-linecap="round">']
    for j in range(2):
        flower.append(f'<g class="fan fan{j}">')
        for i in range(18):
            d=rng.randint(45,71) if j==0 else rng.randint(22,43)
            flower.append(f'<g transform="rotate({20*i+10*j})"><path d="M0 -{d-17}q-1 -9 0 -17" stroke-width="{1.2 if j==0 else 1.6}"/><path d="M0 -{d+5}v-1" stroke-width="2.6"/>')
            if not j:flower.append(f'<circle cy="-{d+12}" r="1.4" fill="currentColor" stroke="none"/>')
            flower.append('</g>')
        flower.append('</g>')
    flower.append('<circle r="4" fill="currentColor" stroke="none"/></svg>')
    return raw.replace('{{LANTERN}}',(folder.parent/'assets/lamp-fragment.svg').read_text(encoding='utf-8')).replace('{{WAVES}}',waves).replace('{{CURLS}}',curls).replace('{{CONFETTI}}',''.join(stars)).replace('{{FLOWER}}',''.join(flower))
