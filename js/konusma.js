// Sohbette söylenen cümleyi anlama: hangi cevap yoluna uyuyor, sık yapılan hata var mı
const SAYI = 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million first second third fourth fifth sixth seventh eighth ninth tenth half'.split(' ');
export const duz = s => ' ' + s.toLowerCase().replace(/[’‘`]/g, "'").replace(/i'm\b/g, 'i am').replace(/'/g, '').replace(/[^a-z0-9çğıöşü% ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
const YOK = / (no|nope|not|never|none|nothing|nobody|neither|dont|doesnt|didnt|havent|hasnt|isnt|arent|wasnt|cant|couldnt|wont|wouldnt) /, VAR = / (yes|yeah|yep|yup|sure|of course|absolutely|definitely|certainly|i do|i have|i can|i did|i would|i am) /;
// bir anahtar cümlede geçiyor mu? Kısa anahtar tam kelime, uzun olan kelime başı sayılır
function gecer(k, t) {
  k = k.toLowerCase().replace(/'/g, ''); if (k === '#') return /\d/.test(t) || SAYI.some(s => t.includes(' ' + s + ' ')); return k.length < 4 ? t.includes(' ' + k + ' ') : t.includes(' ' + k);
}
const DOLGU = new Set('i a an the to is am are was it my me of in on at and but so do did have has would will be that this for with very not'.split(' '));
// iki cümlenin ortak kelimeleri (0 ile 1 arası)
export function benzer(t, o) { const A = new Set(t.trim().split(' ').filter(k => k && !DOLGU.has(k))), C = new Set(duz(o).trim().split(' ').filter(k => !DOLGU.has(k))); if (!A.size || !C.size) return 0; let n = 0; for (const k of C) if (A.has(k)) n++; return n / Math.max(A.size, C.size); }
export function yol(c, soz) {
  const t = duz(soz), bas = /^ (no|nope|never|none|nothing|nobody|neither) |^ i (dont|have never|havent|cant|never|didnt|am not|wouldnt) |^ not /.test(t); let en = -1, b = .24;
  c.forEach((q, i) => { let p = 0; for (const k of q.k) { if (k === 'no') { if (YOK.test(t)) p += bas ? 2 : .6; } else if (k === 'yes') { if (VAR.test(t) && !bas) p += .4; } else if (/^(not|don't|never|haven't|can't|didn't|nothing|nobody|none|neither|couldn't|doesn't|wasn't)$/.test(k)) { if (gecer(k, t)) p += bas ? 1 : .6; } else if (gecer(k, t)) p += k === '#' ? .7 : 1; } p += 2.6 * benzer(t, q.o[0]) ** 2; if (p > b + .001) { b = p; en = i; } }); return en;
}
// Türkçe konuşanların sık yaptığı hatalar: [kalıp, doğrusu, açıklama]
const V3 = 'work|live|like|love|want|need|have|go|play|speak|know|think|make|come|get|help|watch|read|study|eat|drink|sleep|talk|say|feel|look', UC = { have: 'has', go: 'goes', watch: 'watches', study: 'studies', do: 'does' }, uc = v => UC[v] || v + 's';
const GEC = { go: 'went', eat: 'ate', see: 'saw', buy: 'bought', come: 'came', have: 'had', make: 'made', get: 'got', meet: 'met', drink: 'drank', work: 'worked', watch: 'watched', play: 'played', sleep: 'slept', read: 'read', study: 'studied', take: 'took', do: 'did', stay: 'stayed', talk: 'talked', cook: 'cooked', walk: 'walked' }, GV = Object.keys(GEC).filter(v => v !== 'read').join('|');
const YN = '(yesterday|last (?:night|week|month|year|weekend|summer|winter)|\\w+ (?:years|days|weeks|months) ago)';
const KURAL = [
  [/\bI am (agree|disagree)\b/i, 'I $1', '"agree" zaten fiil, önüne "am" gelmez.'],
  [/\b(?:I am|I'm) (\d+|[a-z]+(?:[- ][a-z]+)?) years\b(?! old)/i, 'I am $1 years old', 'Yaş söylerken sonuna "old" gelir.'],
  [/\bI have (\d+|twenty|thirty|forty|fifty)(-? ?\w+)? years old\b/i, 'I am $1$2 years old', 'Yaş "have" ile değil "am" ile söylenir.'],
  [/\b(he|she|it) don't\b/i, "$1 doesn't", 'he, she, it ile "doesn\'t" kullanılır.'],
  [/\b(he|she|it) doesn't (\w+?)s\b(?<!this|always|pass|miss|guess|discuss)/i, "$1 doesn't $2", '"doesn\'t" varken fiile -s gelmez.'],
  [/\b(he|she|it) (have)\b(?! been| to be)/i, '$1 has', 'he, she, it ile "has" kullanılır.'],
  [new RegExp(`^((?:yes,? |no,? |and |but |because )?(?:he|she)) (${V3})\\b`, 'i'), (m, a, v) => `${a} ${uc(v.toLowerCase())}`, 'he ve she ile geniş zamanda fiile -s gelir.'],
  [/\bmy (mother|father|brother|sister|friend|boss|wife|husband|uncle|aunt|cat|dog|job|teacher) (work|live|like|love|want|need|have|go|play|speak|know|make|help|cook|say|eat|sleep)\b/i, (m, a, v) => `my ${a} ${uc(v.toLowerCase())}`, 'Tek bir kişiden söz ederken fiile -s gelir.'],
  [/\b(people|they|we|you) (is)\b/i, '$1 are', 'Çoğulda "are" kullanılır.'],
  [/\b(people|they|we|you) was\b/i, '$1 were', 'Çoğulda "were" kullanılır.'],
  [/\b(people) has\b/i, '$1 have', '"people" çoğuldur, "have" alır.'],
  [/\bpeoples\b/i, 'people', '"people" zaten çoğul, -s almaz.'],
  [/\bchilds\b|\bchildrens\b/i, 'children', '"child" kelimesinin çoğulu "children".'],
  [/\b(informations|advices|furnitures|homeworks|equipments|luggages)\b/i, m => m.slice(0, -1), 'Bu kelime sayılmaz, -s almaz.'],
  [/\bI going\b/i, 'I am going', '-ing\'li fiilin önüne "am" gelir.'],
  [/\b(he|she|it) (going|working|playing|sleeping|living|doing|coming|studying|watching)\b/i, '$1 is $2', '-ing\'li fiilin önüne "is" gelir.'],
  [/\b(we|they|you) (going|working|playing|sleeping|living|doing|coming|studying|watching)\b/i, '$1 are $2', '-ing\'li fiilin önüne "are" gelir.'],
  [/\bI (working|playing|sleeping|living|doing|coming|studying|watching|learning|reading|looking|waiting)\b/i, 'I am $1', '-ing\'li fiilin önüne "am" gelir.'],
  [/\b(can|must|should|will|could|might|would) to (\w+)/i, '$1 $2', 'Bu yardımcı fiillerden sonra "to" gelmez.'],
  [/\b(can|must|should|will|could|might|would) (goes|has|does|makes|likes|works|plays|speaks|comes)\b/i, (m, a, v) => `${a} ${({ goes: 'go', has: 'have', does: 'do' })[v.toLowerCase()] || v.slice(0, -1)}`, 'Bu yardımcı fiillerden sonra fiil yalın kalır.'],
  [/\bdidn't (went|saw|ate|bought|came|had|made|got|met|took|did|was|slept|knew|said|told|found|lost)\b/i, (m, v) => `didn't ${({ went: 'go', saw: 'see', ate: 'eat', bought: 'buy', came: 'come', had: 'have', made: 'make', got: 'get', met: 'meet', took: 'take', did: 'do', was: 'be', slept: 'sleep', knew: 'know', said: 'say', told: 'tell', found: 'find', lost: 'lose' })[v.toLowerCase()]}`, '"didn\'t" zaten geçmiş, fiil yalın kalır.'],
  [/\b(didn't|doesn't|don't) (\w{3,})ed\b(?<!need)/i, (m, a, v) => `${a} ${v}`, 'Olumsuzda fiil yalın kalır.'],
  [/\b(more|most) (better|worse|bigger|smaller|easier|cheaper|faster|older|younger|happier|best|worst|biggest)\b/i, '$2', 'Bu kelime zaten karşılaştırma halinde, "more" ya da "most" gelmez.'],
  [/\bmore (big|small|easy|cheap|fast|old|young|tall|short|hot|cold|happy)\b/i, (m, a) => ({ big: 'bigger', hot: 'hotter', easy: 'easier', happy: 'happier' })[a.toLowerCase()] || a + 'er', 'Kısa sıfatlar "more" almaz, sonuna -er gelir.'],
  [/\b(listen) (music|songs|radio|the radio|you|him|her)\b/i, '$1 to $2', '"listen" kelimesinden sonra "to" gelir.'],
  [/\b(go|went|goes|going|come|came|get|got|arrive) to home\b/i, '$1 home', '"home" önüne "to" gelmez.'],
  [/\b(go|went|goes|going) (school|work|university|hospital|cinema|gym|beach|sea|market|park|bed)\b/i, (m, a, b) => `${a} to ${/school|work|university|bed/i.test(b) ? '' : 'the '}${b}`, 'Bir yere gitmek derken "to" gelir.'],
  [/\b(go|went|going) to shopping\b/i, '$1 shopping', '"go shopping" denir, arada "to" olmaz.'],
  [/\bon (the )?(morning|afternoon|evening)\b(?! of)/i, 'in the $2', 'Günün bölümlerinde "in the" kullanılır.'],
  [/\bin (the )?(monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\b/i, 'on $2', 'Günlerin önüne "on" gelir.'],
  [/\b(go|goes|went|going|walk|drive) to (cinema|gym|beach|sea|market|park|hospital|airport|station|supermarket|doctor|dentist)\b/i, '$1 to the $2', 'Bu yerlerin önüne "the" gelir.'],
  [/\bin the night\b/i, 'at night', '"at night" denir.'],
  [/\b(?:on|at) (january|february|march|april|may|june|july|august|september|october|november|december)\b(?! \d| the)/i, 'in $1', 'Ayların önüne "in" gelir.'],
  [/\bsince (\d+|two|three|four|five|six|seven|eight|nine|ten|twenty|many) (years?|months?|weeks?|days?|hours?|minutes?)\b(?! ago)/i, 'for $1 $2', 'Süre söylerken "since" değil "for" kullanılır.'],
  [new RegExp(`\\bI (${GV})\\b([^.]*?)\\b${YN}`, 'i'), (m, v, a, z) => `I ${GEC[v.toLowerCase()]}${a}${z}`, 'Geçmişten söz ederken fiil geçmiş halinde olur.'],
  [/\bI am (go|work|live|play|study|like|want|have|know|eat|drink|think|watch|read|love|need)\b/i, 'I $1', 'Geniş zamanda fiilin önüne "am" gelmez.'],
  [/\bI (am|was) (born) at (\d{4})\b/i, 'I was $2 in $3', 'Yılların önüne "in" gelir.'],
  [/\b(a) (apple|engineer|hour|old|egg|idea|english|umbrella|orange|office|island|uncle|aunt|interesting|important|accident|exam|architect|email|app|artist|animal)\b/i, 'an $2', 'Sesli harfle başlayan kelimenin önüne "an" gelir.'],
  [/\bI am (engineer|student|teacher|doctor|nurse|driver|worker|manager|waiter|lawyer|pilot|chef|farmer|architect)\b/i, (m, a) => `I am ${/^[aeiou]/i.test(a) ? 'an' : 'a'} ${a}`, 'Meslek söylerken önüne "a" ya da "an" gelir.'],
  [/\b(two|three|four|five|six|seven|eight|nine|ten|many|few|\d+) (brother|sister|friend|book|room|car|cat|dog|hour|year|day|week|month|minute|egg|language|country|job|problem|thing|phone|egg|cup|bottle|glass)\b(?!'|s)/i, (m, a, b) => /^1$/.test(a) ? m : `${a} ${({ country: 'countries', glass: 'glasses' })[b.toLowerCase()] || b + 's'}`, 'Birden fazla olunca isim çoğul olur.'],
  [/\b(interested) (?:about|for|with)\b/i, '$1 in', '"interested" kelimesinden sonra "in" gelir.'],
  [/\b(good|bad) (?:in|on) (english|math|maths|cooking|football|sports|driving|music|singing|drawing)\b/i, '$1 at $2', '"good" ve "bad" kelimelerinden sonra "at" gelir.'],
  [/\b(married|marry) with\b/i, (m, a) => a === 'married' ? 'married to' : 'marry', '"married to" denir, "with" kullanılmaz.'],
  [/\bdepends? (?:to|from|of)\b/i, 'depends on', '"depend" kelimesinden sonra "on" gelir.'],
  [/\b(enjoy|finish|avoid|mind|suggest) to (\w+)/i, (m, a, b) => `${a} ${ing(b)}`, 'Bu fiilden sonra -ing gelir.'],
  [/\b(want|need|decide|hope|plan) (go|work|learn|buy|speak|live|see|eat|sleep|play|be|have|make|travel|study)\b/i, '$1 to $2', 'Bu fiilden sonra "to" gelir.'],
  [/\bvery much (good|big|nice|beautiful|important|happy|tired)\b/i, 'very $1', 'Sıfatın önüne sadece "very" gelir.'],
  [/\bi very (like|love|want)\b( [^.]*)?/i, (m, v, a) => `I ${v}${a || ''} very much`, '"very" fiilin önüne gelmez, "very much" sona gelir.'],
  [/\b(there) have\b/i, '$1 are', '"Var" derken "there is" ya da "there are" kullanılır.'],
  [/\bthere is (many|two|three|four|five|six|seven|eight|nine|ten|a lot of (?:people|cars|rooms|books|shops|trees))\b/i, 'there are $1', 'Çoğul bir şey varsa "there are" denir.'],
  [/\bIn (my opinion) I think\b/i, 'In $1,', 'İkisi aynı şey, biri yeter.'],
  [/\bhow I can\b/i, 'how can I', 'Soruda yardımcı fiil öne gelir.'],
  [/\b(I) didn't (have|had) never\b/i, '$1 have never', 'İki olumsuz bir arada olmaz.'],
  [/\b(don't|didn't|doesn't|can't) (\w+ )?(nothing|nobody|nowhere)\b/i, (m, a, b, c) => `${a} ${b || ''}${({ nothing: 'anything', nobody: 'anybody', nowhere: 'anywhere' })[c.toLowerCase()]}`, 'İki olumsuz bir arada olmaz.']
];
function ing(v) { return /[^aeiou]e$/.test(v) ? v.slice(0, -1) + 'ing' : /^(run|swim|get|stop|sit|shop|plan|cut|put|win)$/.test(v) ? v + v.slice(-1) + 'ing' : v + 'ing'; }
export function duzelt(soz) {
  let t = soz.trim().replace(/\s+/g, ' ').replace(/[’‘]/g, "'").replace(/\b(dont|doesnt|didnt|cant|wont|isnt|arent|wasnt|havent)\b/gi, m => m.slice(0, -1) + "'t").replace(/\bi\b/g, 'I'); const N = [];
  for (const [r, y, a] of KURAL) { if (N.length > 2) break; const u = t.replace(r, y); if (u !== t) { t = u; N.push(a); } }
  return { t: t.charAt(0).toUpperCase() + t.slice(1), N: [...new Set(N)] };
}
// ne yapmak istiyor? tekrar, yavaş, anlamadım, bilmiyorum, kısa, yabancı dil
export function niyet(soz, SZ) {
  const t = duz(soz), K = t.trim().split(' ').filter(Boolean); if (!K.length) return 'bos'; if (/ ((can|could|will|would) you|please|sorry) .*(repeat|again|slow)| (repeat|again|slow|slowly) please | (pardon|what did you say|say that again|one more time|repeat please) |^ (repeat|slowly|slower|again) /.test(t) && K.length < 9) return 'tekrar';
  if (/^ (sorry )?(i )?(dont|didnt|do not|did not|cant) (understand|get it)( you| it| that)? $| what does .* mean | what is the meaning /.test(t) && K.length < 9) return 'anlamadim';
  const b = K.filter(k => SZ?.[k] || SZ?.[k.replace(/(s|es|ed|ing|d)$/, '')] || SZ?.[k.replace(/(ing|ed)$/, 'e')] || SAYI.includes(k) || /^\d/.test(k) || /^(dont|doesnt|didnt|cant|couldnt|wont|wouldnt|isnt|arent|wasnt|werent|havent|hasnt|its|thats|ive|ill|youre|theyre|hes|shes|lets|im|id|were)$/.test(k)).length;
  if (K.length > 1 && b / K.length < .45 || K.length === 1 && !b && /[çğıöşü]/.test(t)) return 'yabanci'; if (/^ (i )?(dont know|do not know|no idea|i have no idea|not sure|i am not sure) $/.test(t)) return 'bilmem'; if (K.length < 3) return 'kisa'; return 'tamam';
}
