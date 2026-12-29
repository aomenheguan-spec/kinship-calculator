const fs = require('fs');
const assert = require('assert/strict');
const calculate = Function('relationship',fs.readFileSync(__dirname + '/../src/kin.js','utf8')+'\nreturn calculate;')(require('../vendor/relationship.min.js'));
const tests = [
['',1,'','我自己','我自己'],
['f',1,'','爸爸','儿子'],['m',0,'','妈妈','女儿'],
['m m',1,'','外婆','外孙','姥姥'],['f f',0,'','爷爷','孙女','祖父'],
['m ob',1,'','舅舅','外甥','大舅'],['m lb',0,'','舅舅','外甥女','小舅'],
['f ob',0,'','伯伯','侄女','伯父'],['f lb',1,'','叔叔','侄子'],
['f ls h',1,'','姑父','侄子'],['m ls h',0,'','小姨夫','外甥女'],
['m ob w',1,'','舅妈','外甥'],['f lb w',1,'','婶婶','侄子'],
['f lb s',1,'','堂哥/堂弟','堂哥/堂弟'],['f lb s',0,'older','堂哥','堂妹'],
['f ob d',1,'younger','堂妹','堂哥'],['f os d',0,'older','表姐','表妹','姑表姐'],
['m ob s',0,'younger','表弟','表姐','舅表弟'],['m os s',1,'older','表哥','表弟','姨表哥'],
['f s',1,'','哥哥/弟弟/我自己','哥哥/弟弟/我自己'],['f s',1,'older','哥哥','弟弟'],
['m d',1,'younger','妹妹','哥哥'],['m f ob s d',0,'younger','堂舅表妹','堂姑表姐'],
['f m ob',1,'','舅爷爷','甥孙'],['m m ob',1,'','舅外公','甥外孙'],
['w m',1,'','岳母','女婿'],['h f',0,'','公公','儿媳'],['h w',0,'','我自己','我自己'],
['s w m',1,'','亲家母','亲家公'],['f ob d h',1,'','堂姐夫/堂妹夫','堂大舅子/堂小舅子'],
['m ls d h',1,'older','表姐夫','表小舅子'],['f ob s w',0,'younger','堂弟媳','堂大姑子'],
['f ob s w',1,'older','堂嫂','堂小叔子'],['m ob d h',0,'younger','表妹夫','表大姨子'],
['s s s s s',1,'','来孙','天祖父'],['f f f f f f f f f f',1,'','开祖父','弥孙'],
['h',1,'','',''], ['bad',1,'','','']
];
let errors=0;
for(const [chain,sex,age,name,reverse,alias] of tests) {
 const res=calculate(chain?chain.split(' '):[],sex,age);
 try { assert.equal(res.names.join('/'),name); assert.equal(res.reverse.join('/'),reverse); if(alias) assert.ok(res.aliases.includes(alias)); assert.equal(res.ageRelevant,Boolean(age)||['f s','f lb s','f ob d h'].includes(chain)); assert.ok(res.aliases.every(t=>!res.names.includes(t))); } catch(err) { console.log(chain,sex,age,res,err.message); errors++; }
}
assert.equal(errors,0);
console.log('All',tests.length,'fixtures passed');
