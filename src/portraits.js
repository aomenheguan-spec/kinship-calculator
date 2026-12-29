// Original family portraits. All drawing coordinates use a 64-unit square.
function portrait(key) {
  const hair='#372327', ink='#352025', shine='#684346', coral='#f34437', gold='#ffbd3d', jade='#24988a', paper='#fff3d8';
  const p=(d,fill=hair,stroke='none',w=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const line=(d,color=ink,w=1.8)=>p(d,'none',color,w);
  const dot=(x,y,r,fill,s=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${s}" fill="${fill}"/>`;
  const both=(shape)=>shape+`<g transform="translate(64 0) scale(-1 1)">${shape}</g>`;
  const group=(transform,shapes)=>`<g transform="${transform}">${shapes}</g>`;
  const flower=(x,y,scale=1,color=coral)=> group(`translate(${x} ${y}) scale(${scale})`, [0,72,144,216,288].map(a=>group(`rotate(${a})`,dot(0,-3.5,3.3,color))).join('')+dot(0,0,2.3,'#ffdf72'));
  const shirt=(main,shade,detail)=>p('M10 60Q11 48 28 46H36Q53 48 54 60Q53 63 40 63H24Q11 63 10 60',shade)+p('M10 59Q12 48 28 46H36Q51 49 52 58C49 62 14 62 10 59',main)+detail;
  const knot=line('M32 51V62M28 56.5H36',gold,1.6)+both(dot(28,56.5,1.5,'#ffe288'));
  const collar=both(p('M24 47L32 51L27 57Q21 55 21 49',paper));
  const kid=key==='s'||key==='d';
  const theirFace=()=>{
    const closed=['m','lb','d'].includes(key), laughing=['os','s','d','lb','ob'].includes(key);
    const eyes=closed?line('M18.8 33Q22 27.5 25.2 33',ink,2.5):dot(22,32,2.3,ink,3.15)+dot(21.45,30.8,.73,'white');
    const eyebrow=key==='s'?'':line('M18.7 25.8Q21.3 24.1 24.6 25.3',hair,['f','h','ob','lb'].includes(key)?2.1:1.45);
    const smile=laughing?p('M27.7 39Q32 40.3 36.3 39Q35.5 45 32 45Q28.5 45 27.7 39','#861e26',ink,1.1)+p('M29.2 42.8Q32 41 34.8 42.8Q32 46 29.2 42.8','#fc6b68'):line('M28.1 39.8Q32 44.3 35.9 39.8','#812f28',2);
    return both(dot(11,33.4,5.5,'#f6ab78',5.9)+dot(10.9,34,2.6,'#e8835e',2.9))+p('M10.5 28Q10 8 32 8T53.5 28L53.5 34Q53 50 32 51Q11 50 10.5 34Z','#f49d70','#e18756',.9)+p('M10.7 28Q10 8 32 8T53.3 28L53 34Q52 49 32 49.5Q12 49 11 34Z','#ffd4a4')+both(dot(16.8,37.9,4.1,'#ff917c',2.6)+eyebrow+eyes)+dot(32,36,1.4,'#ef905c',1.12)+smile;
  };
  const face=kid?group('translate(-1.6 2) scale(1.05 .99)',theirFace()):theirFace();
  let back='',clothes='',front='',details='';
  switch(key){
    case 'f':
      clothes=shirt('#e13a2f','#b32222',knot+line('M22 49Q32 55 42 49',gold,1.5));
      front=p('M9 28C4 19 9 4 19 5C30 -1 55 0 55 19Q56 25 52 32L49 29L47 20Q42 18 39 13C35 18 23 20 15 19L13 30L11 32Z')+p('M16 13Q22 3 38 6Q24 8 20 14Z',shine)+both(p('M9 19Q10 22 14 24L13 30L11 32Q9 25 9 19','#99827a'));
      details=both(p('M14 29Q17 27 27 28Q31 28 29.5 34Q29 38 22 38Q14.5 38 14 32Z','none',ink,2.1)+line('M10.5 29L14 30',ink,2.1))+line('M29.8 31Q32 29 34.2 31',ink,2.1);
      break;
    case 'm':
      back=dot(42,12,12,hair,11.5)+line('M40 4Q47 3 50 10',shine,2.4)+dot(32,28,25,hair,23);
      clothes=shirt(jade,'#166d65',line('M39 50Q38 55 22 57L22 62',paper,1.6)+flower(25,56,.55,'#fff1bf'));
      front=p('M8 29C4 15 17 3 29 5C44 2 57 15 55 28L51 32Q47 27 48 23Q41 23 35 15Q30 22 15 23L12 32Z')+p('M13 19Q15 8 33 8Q20 12 19 18',shine)+flower(49,13,1.04)+flower(55,19,.56,'#ff9b1f');
      details=both(dot(9,39.3,2.8,gold)+dot(9,39,1.85,'#fff8df'));
      break;
    case 'ob':
      clothes=shirt('#518cd9','#2a5d9f',both(line('M24 50Q24 52 26.5 54L26.5 60',paper,1.8)+dot(26.5,59,1.3,'#ffcf55'))+p('M25 49L32 55L39 49',paper));
      front=p('M10 31Q4 24 9 14L5 14Q9 7 19 7L17 3L28 5Q34 0 42 2L40 5Q50 5 55 11L51 12Q60 21 53 31L50 28L48 21L44 22L39 17Q39 21 31 23L32 18Q29 22 19 23L20 19L15 23L13 31Z')+p('M13 16Q15 10 26 9L22 12L24 13Q20 13 13 16M26 10L35 6L32 11Z',shine);
      break;
    case 'os':
      back=p('M32 3Q8 3 7 26Q6 41 3 44Q5 52 19 53H45Q57 52 61 45C55 40 59 25 55 18Q50 2 32 3');
      clothes=shirt('#f88a2c','#db5c18',collar+dot(32,58,2,'#ffeecb'));
      front=p('M8 31C5 11 17 4 32 3Q59 4 55 36L52 40L48 24Q40 23 35 15Q32 22 19 24L20 20L15 24Q13 36 15 42Q8 38 8 31')+p('M12.5 20Q15 10 30 8Q20 13 18 18',shine)+line('M41 13L47 18M44 10L50 15',gold,2.7);
      details=both(dot(10,39,2,'#ffe16b'));
      break;
    case 'lb':
      clothes=shirt(jade,'#176a64',line('M13 55Q32 61 51 55',paper,3.8)+line('M23 50Q32 55 41 50','#156b5d',3));
      front=p('M9 28C3 16 12 6 31 6Q58 5 55 28L52 31L48 22Q44 25 36 24L38 21Q33 24 29 24L30 21L15 23L12 32Z')+dot(31,4,4,'#178579',3)+p('M8 21Q8 4 30 4Q51 3 54 18Z',jade)+p('M20 20Q20 6 32 4Q45 5 47 17Z','#ffca43')+p('M9 21C19 16 52 13 59 18Q62 24 48 22Q20 20 9 23Z','#166960')+line('M13 20Q28 16 57 18',jade,3)+dot(34,11,2.8,paper);
      break;
    case 'ls':
      back=p('M34 10Q37 0 50 3C65 7 56 27 63 34Q53 38 47 29Z')+dot(32,27,24,hair,21)+p('M46 6Q57 5 57 19Q53 9 46 6',shine);
      clothes=shirt('#ff8da1','#e65667',both(line('M21 51L23 60','#b34c80',5))+p('M22 56H42L44 62H20Z','#b34c80')+both(dot(23,57,1.7,gold))+dot(32,59,2.5,paper));
      front=p('M8 28C6 17 12 5 30 5Q55 4 56 28L52 35L48 21L39 23L37 17L36 23L24 23L25 17L21 23L16 23L12 36Z')+line('M16 16Q19 12 25 11',shine,3)+group('translate(44 9) rotate(16)',p('M0 -2C-10 -10 -14 -4 -10 5Q-9 7 0 3Q13 9 11 0Q11 -8 0 -2',gold)+dot(0,0,3.5,'#f17b29'));
      break;
    case 'h':
      clothes=shirt('#384e6b','#20304d',p('M23 47L32 63L41 47',paper)+both(p('M20 48L25 55L22 55L31 62L23 47','#6482a4'))+p('M28 51H36L34 55L35.3 59L32 63L28.7 59L30 55Z',coral));
      front=p('M9 27Q4 21 9 12L5 9Q20 -1 35 3Q40 3 42 7Q57 5 55 26L52 32L49 29Q49 19 42 15Q34 23 16 20Q14 24 14 29L11 32Z')+p('M12 11Q23 4 37 7L26 9L28 11L18 14Z',shine)+line('M45 11Q51 12 51 18',shine,2.6);
      break;
    case 'w':
      back=p('M5 33Q3 11 21 5Q36 -1 45 7Q58 11 58 30Q64 36 59 43Q67 56 49 56H13C2 56 0 48 5 43Q0 38 5 33');
      clothes=shirt('#e04146','#a92942',line('M22 49Q24 53 38 56L38 61',gold,1.7)+flower(39,56,.55,'#ffe5ae'));
      front=p('M7 33C3 16 15 2 28 4C44 -2 60 13 56 35Q49 41 53 50C42 44 53 30 46 24Q29 20 28 11Q24 20 16 23C10 31 21 43 10 49Q15 41 7 33')+p('M32 7Q46 6 51 18Q45 12 39 12L39 10Z',shine)+line('M14 16Q15 12 22 9',shine,3);
      details=both(dot(9,38,1.9,gold)+dot(9,41.3,2.25,paper));
      break;
    case 's':
      clothes=shirt('#fb9326','#de5e21',knot);
      front=p('M8 30Q6 12 32 10Q58 12 56 30L53 32L49 25L38 24L34 20L33 25L15 24L11 31Z')+both(dot(13,12,9,'#f59724')+dot(13,12,5.4,'#a94928'))+p('M5 28Q6 2 32 2Q58 2 59 28Q46 19 32 21Q16 19 5 28','#ffae2d')+both(dot(19,14,4.8,paper)+dot(19,15,2.85,hair)+dot(18,14,1,'white')+p('M7 20L13 17L11 21Z',hair))+line('M28 6H36M27 10H37M26 14H38M32 6V14',hair,1.9)+p('M5 28Q26 16 59 28L57 32Q30 21 7 32Z','#eb6330')+dot(32,20,7,paper,4)+p('M28 18L36 18Q33 26 28 18',hair);
      break;
    case 'd':
      back=both(dot(11,13,10.2,hair)+line('M5 13Q5 8 11 7',shine,2.8)+dot(14,18,9.4,coral))+dot(32,29,24,hair,21);
      clothes=shirt(coral,'#bd2933',collar+dot(32,58,2.5,gold));
      front=p('M7 30Q5 6 32 6Q59 6 57 30L53 33L49 23L38 25L37 20L34 25H22L21 21L19 25L15 24L11 34Z')+line('M22 15Q28 11 36 13',shine,3)+both(flower(11,21,.8)+dot(6,28,2.6,gold));
      break;
    default: return '';
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">${back}${clothes}${face}${front}${details}</svg>`;
}
