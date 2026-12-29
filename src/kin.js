/* Use the dictionary for the family tree; prefer spoken Mandarin at the door. */
var calculate = (() => {
  const labels = {
    f:'爸爸', m:'妈妈', ob:'哥哥', os:'姐姐', lb:'弟弟', ls:'妹妹',
    h:'老公', w:'老婆', s:'儿子', d:'女儿'
  };
  const spoken = {
    自己:'我自己', 伯父:'伯伯', 大姑:'姑姑', 小姑:'姑姑', 姑妈:'姑姑',
    大舅:'舅舅', 小舅:'舅舅', 大舅妈:'舅妈', 小舅妈:'舅妈',
    大姑丈:'姑父', 小姑丈:'姑父', 姑丈:'姑父', 姨丈:'姨父',
    大姨丈:'大姨夫', 小姨丈:'小姨夫', 弟妹:'弟媳',
    夫侄子:'侄子', 夫侄女:'侄女', 妻侄子:'侄子', 妻侄女:'侄女',
    姑甥:'外甥', 姑甥女:'外甥女', 姨甥:'外甥', 姨甥女:'外甥女',
    大舅妇:'嫂子', 小舅妇:'弟媳', 大姑夫:'姐夫', 小姑夫:'妹夫',
    大婶子:'嫂子', 小婶子:'弟媳', 大舅爷:'舅爷爷', 小舅爷:'舅爷爷',
    伯公:'伯爷爷', 叔公:'叔爷爷', 曾祖父:'太爷爷', 曾祖母:'太奶奶',
    外曾祖父:'太姥爷', 外曾祖母:'太姥姥', 外曾外祖父:'太姥爷', 外曾外祖母:'太姥姥'
  };
  const others = {
    爸爸:['父亲','老爸'], 妈妈:['母亲','老妈'], 哥哥:['哥'], 姐姐:['姐'],
    老公:['丈夫','先生'], 老婆:['妻子','爱人'], 爷爷:['祖父'], 奶奶:['祖母'],
    外公:['姥爷','外祖父'], 外婆:['姥姥','外祖母'], 伯伯:['伯父','大伯'],
    伯母:['大娘','大妈'], 叔叔:['叔父'], 婶婶:['婶子','婶母'],
    姑姑:['姑妈','姑母'], 姑父:['姑丈'], 舅舅:['舅父'], 舅妈:['舅母','妗子'],
    姨妈:['姨母','阿姨'], 大姨:['姨妈','姨母'], 小姨:['姨妈','姨母'],
    大姨夫:['姨父','姨夫'], 小姨夫:['姨父','姨夫'], 姨父:['姨夫','姨丈'],
    岳父:['老丈人'], 岳母:['丈母娘'], 公公:['家公'], 婆婆:['家婆'],
    嫂子:['嫂嫂'], 弟媳:['弟妹'], 儿媳:['儿媳妇'], 女婿:['姑爷'],
    叔爷爷:['叔公'], 伯爷爷:['伯公'], 姑奶奶:['姑婆'], 舅爷爷:['舅公'],
    舅外公:['舅姥爷'], 姨外婆:['姨姥姥'], 姑外婆:['姑姥姥']
  };
  const unique = list => [...new Set(list)];
  function common(term) {
    if (spoken[term]) return spoken[term];
    return term.replace(/^(?:姑表|舅表|姨)(?=哥|弟|姐|妹|嫂|侄|甥|伯|叔|姑|舅|姨)/, '表')
      .replace(/^(?:姑表|舅表|姨)(?=大伯子|小叔子|[大小][姑舅姨]子)/,'表')
      .replace(/侄男$/, '侄子').replace(/甥男$/, '甥').replace(/叔父$/, '叔');
  }
  function alternative(term) {
    if (/^姨[哥姐弟妹]$/.test(term)) return '姨表' + term[1];
    // The library also has genealogical terms rarely used to address people directly.
    if (/^(?:夫侄|妻侄|姑甥|姨甥|[大小]舅妇|[大小]婶子|[大小]姑夫)/.test(term)) return '';
    return term;
  }
  // A cousin's spouse is addressed according to the *cousin's* age, not the
  // spouse's; only offer this choice for the siblings/cousins themselves.
  const older = /(?:哥哥|姐姐|哥|姐)$/;
  const younger = /(?:弟弟|妹妹|弟|妹)$/;
  function hasAgePair(terms) {
    return terms.some(t => older.test(t)) && terms.some(t => younger.test(t)) &&
      terms.every(t => t === '我自己' || older.test(t) || younger.test(t));
  }
  const cache = new Map();
  function lookup(keys, sex) {
    const id = sex + ':' + keys.join(',');
    if (cache.has(id)) return cache.get(id);
    const text = keys.map(key => labels[key]).join('的');
    const direct = relationship({text, sex});
    const inverse = relationship({text, sex, reverse:true});
    const pair = {direct, inverse};
    if (cache.size >= 128) cache.delete(cache.keys().next().value);
    cache.set(id, pair);
    return pair;
  }
  return function calculate(keys, sex, age = '') {
    const empty = {names:[], reverse:[], aliases:[], ageRelevant:false};
    if (!Array.isArray(keys) || !keys.every(k => Object.prototype.hasOwnProperty.call(labels, k))) return empty;
    if (!keys.length) return {...empty, names:['我自己'], reverse:['我自己']};
    const {direct, inverse} = lookup(keys, Number(sex));
    const forward = unique(direct.map(common));
    const backward = unique(inverse.map(common));
    // A spouse inherits the cousin's place in the family, regardless of their own birthday.
    const last = keys[keys.length - 1];
    if (keys.length === 4 && ['m','f'].includes(keys[0]) && ['ob','lb','os','ls'].includes(keys[1]) &&
        ((keys[2] === 's' && last === 'w') || (keys[2] === 'd' && last === 'h'))) {
      const ageFor = (keys[0]==='f' && ['lb','ob'].includes(keys[1]) ? '堂' : '表') + (last==='w' ? '兄弟' : '姐妹');
      const isOlder = age === 'older';
      const chosen = isOlder || age === 'younger';
      const names = chosen ? forward.filter(t=>(isOlder ? /嫂$|姐夫$/ : /弟媳$|妹夫$/).test(t)) : forward;
      const reverse = chosen ? backward.filter(t=>(isOlder ? /小[叔姑舅姨]子$/ : /大[伯姑舅姨]子$/).test(t)) : backward;
      if (names.length && reverse.length) return {names,reverse,aliases:[],ageRelevant:true,ageFor};
    }
    const ageRelevant = hasAgePair(forward);
    const filter = ageRelevant && (age === 'older' || age === 'younger');
    const names = filter ? forward.filter(t => (age === 'older' ? older : younger).test(t)) : forward;
    const reverse = filter && hasAgePair(backward)
      ? backward.filter(t => (age === 'older' ? younger : older).test(t)) : backward;
    const aliases = names.length === 1 && names[0] !== '我自己'
      ? unique([...direct.filter(t => common(t) === names[0]).map(alternative), ...(others[names[0]] || [])])
        .filter(t => t && t !== names[0]).slice(0, 2) : [];
    return {names, reverse, aliases, ageRelevant};
  };
})();
