// Tiny painted views of Orra. All pigments are local to the drawing, so
// multiple families can share a chapter without sharing SVG resources.
const light = {
  morning: ['#76b8ba','#f2dfab','#fff5b9','#74a39a','#467f70','#4daba3','#b1e5c7'],
  noon:    ['#72b5ce','#dedfba','#fff2c6','#72a3a8','#486f7c','#3799a6','#8dd7cd'],
  evening: ['#a27d93','#ffbc86','#ffefb0','#aa7772','#795869','#48818b','#a8bfb1'],
  village: ['#76aeac','#f6d79a','#fff1bd','#b8a273','#6d8b68','#478479','#93c4a0'],
  dusk:    ['#505b83','#d78e83','#ffe0a5','#805e76','#534662','#3e6379','#8494ab'],
  tide:    ['#33566a','#94b9b8','#d0e1cb','#628390','#345669','#2f727e','#99ceca'],
  dawn:    ['#d47860','#ffd58d','#fff9c4','#d68f64','#985748','#559393','#bae0b4'],
  moon:    ['#36567f','#afa4c5','#ffefc5','#787c9e','#4b6383','#398683','#98cfc2']
}

function sky(p, x, y, r) {
  return `
    <rect width="112" height="76" fill="${p[0]}"/>
    <path fill="${p[1]}" opacity=".38" d="M0 8 Q53 17 112 6 V49 H0Z"/>
    <path fill="${p[1]}" d="M0 26 Q29 20 67 24 T112 18 V47 H0Z"/>
    <circle fill="${p[2]}" opacity=".16" cx="${x}" cy="${y}" r="${r*1.8}"/>
    <circle fill="${p[2]}" opacity=".26" cx="${x}" cy="${y}" r="${r*1.24}"/>
    <circle fill="${p[2]}" cx="${x}" cy="${y}" r="${r}"/>
    <path fill="#ffedd1" opacity=".53" d="M0 15 Q18 16 21 13 T36 13 L51 15 L24 17 H0Z
      M57 22 Q67 19 72 21 Q78 16 88 20 L102 22Z M77 8 L93 7 Q97 5 104 7 L112 8Z"/>
    <path fill="${p[3]}" d="M0 25 L12 30 L17 29 L26 34 L38 27 L41 29 L47 24 L53 29
      L56 28 L65 34 L74 29 L80 32 L87 26 L90 27 L98 21 L104 26 L112 23 V51 H0Z"/>
    <path fill="${p[1]}" opacity=".54" d="M0 33 Q27 37 49 33 T112 33 V42 H0Z"/>
    <path fill="${p[4]}" d="M0 31 Q12 29 24 38 L33 36 L51 41 Q64 34 77 37 Q97 26 112 33 V48 H0Z"/>
    <path fill="${p[1]}" opacity=".44" d="M0 38 Q33 41 68 39 T112 40 V44 H0Z"/>
    <path fill="${p[5]}" d="M0 43 H112 V76 H0Z"/>
    <path fill="${p[6]}" d="M0 43 H112 V45 L87 44 L72 46 L48 45 L20 47 L30 45 H0Z
      M12 54 L31 52 L43 54Z M45 59 L69 57 L74 58Z M80 51 L94 50 L108 52Z
      M9 69 L39 67 L55 69Z M53 72 L86 70 L93 71Z"/>
    <path transform="translate(${x} 0)" fill="${p[2]}" opacity=".76"
      d="M-10 44 H9 L-2 46 H-8Z M-6 48 L13 47 L4 49Z M-7 51 H7 L-2 53Z
        M-12 56 L7 55 L11 56 L1 57Z M-7 61 L5 60 L12 61 L-4 62Z M-2 66 L4 65 L7 66Z"/>`
}

function tree(x,y,size,crown='#27594b',edge='#80a25a') {
  return `<g transform="translate(${x} ${y}) scale(${size})">
    <path fill="#163c37" d="M-6 1 Q2 -6 -3 -17 L-13 -24 L-4 -21 L-7 -27 L1 -18
      L5 -29 L4 -21 L13 -25 L4 -17 Q0 -5 6 1Z"/>
    <path fill="${crown}" d="M-18 -21 Q-20 -26 -12 -27 Q-12 -32 -4 -31 Q1 -36 7 -30
      Q17 -31 16 -26 Q23 -25 18 -21 L9 -21 L7 -23 Q2 -19 -5 -22 Q-10 -19 -18 -21Z"/>
    <path fill="${edge}" d="M-17 -25 Q-16 -27 -12 -27 Q-9 -33 -4 -31 Q1 -36 7 -30
      L3 -30 L0 -28 L-7 -29 L-10 -26Z M7 -27 Q13 -31 16 -26 L11 -27Z"/>
  </g>`
}

function birds(x,y) {
  return `<path transform="translate(${x} ${y})" stroke="#244344" stroke-width="1.4" fill="none"
    d="M0 0 Q3 0 5 3 Q6 0 10 -1 M13 -4 Q15 -4 16 -2 Q17 -4 20 -4 M10 6 L13 8 L16 5"/>`
}

function shore(gen) {
  const p=gen===3?light.evening:gen===2?light.noon:light.morning
  return sky(p,gen===2?39:75,gen===3?28:18,gen===3?12:9)+
    (gen===2 ? `
      <path fill="#366366" d="M0 46 V38 L12 37 L20 21 L29 18 L34 26 L31 34 L37 45
        L29 44 Q24 34 18 44Z"/>
      <path fill="#7b9b79" d="M12 37 L20 21 L29 18 L23 25 L22 30Z"/>` : '')+
    tree(97,43,.54,'#36685e','#81a65d')+
    `<path fill="#356346" d="M0 38 Q14 42 31 47 L50 50 L21 51 L5 55 H0Z
      M80 48 L91 43 L112 40 V52 L96 50Z"/>
    <path fill="#b0bb64" d="M0 38 Q19 43 28 43 L49 50 L20 47 L2 47Z M88 45 L112 41 V47Z"/>
    <path fill="#174341" d="M0 54 Q14 55 20 60 L36 64 L43 70 Q76 75 86 65 L112 54 V76 H0Z"/>
    <path fill="#538248" d="M0 51 L21 57 L37 64 L19 62 L4 56Z M112 55 L89 65 L92 61Z"/>`+
    (gen===2 ? tree(99,62,1.62) : tree(16,57,1.46,gen===3?'#2f4042':'#21534a',gen===3?'#be7542':'#96ad58'))+
    (gen===3?tree(5,57,.85)+birds(42,13):birds(gen===2?52:40,12))+
    `<path fill="#102f30" d="M0 60 L8 65 L10 54 L16 68 L24 63 L23 69 L38 76 H0Z
      M76 76 L91 66 L87 60 L96 65 L101 50 L104 63 L112 59 V76Z"/>
    <path fill="#e5ae54" d="M19 67 Q13 59 17 56 Q22 59 19 67 M23 68 Q23 60 27 61 Q29 64 23 68
      M94 68 Q87 61 90 58 Q94 58 94 68 M97 66 Q97 54 100 57 Q103 60 97 66"/>`
}

function tower(x,y,size) {
  return `<g transform="translate(${x} ${y}) scale(${size})">
    <path fill="none" stroke="#493a30" stroke-width="2.5" d="M-8 0 L-5 -27 M8 0 L5 -27 M-7 -16 L7 -2 M7 -16 L-7 -2"/>
    <path fill="#553b30" d="M-10 -19 H10 L8 -15 H-8Z M-13 -25 L-5 -31 L0 -37 L6 -31 L13 -25Z"/>
    <path fill="#d88441" d="M-13 -25 L0 -37 L-3 -28 L7 -27Z"/>
    <path fill="#ffda7b" d="M-4 -25 H4 V-20 H-4Z"/>
    <path fill="#ad512e" d="M-1 -36 V-45 L10 -43 L0 -40 V-36Z"/>
  </g>`
}

function village(s) {
  const dusk=s.charted
  return sky(dusk?light.dusk:light.village,86,dusk?28:15,dusk?10:8)+
    tree(9,42,.83)+tree(105,43,.58)+
    `<path fill="#25463a" d="M0 49 Q21 44 41 49 L64 53 L83 49 L112 47 V55 L87 54 L74 59 L32 55 L0 56Z"/>
    <path fill="#a3a45b" d="M6 49 L24 46 L60 49 L72 47 L99 51 L63 54 L23 51Z"/>
    <path fill="#533b32" d="M27 49 L26 42 L21 42 L34 31 L47 42 L43 42 V49Z"/>
    <path fill="#ca793a" d="M21 42 L34 31 L40 38 L32 36 L28 41Z"/>
    <path fill="#ffc565" d="M33 43 H37 V49 H33Z"/>`+
    (s.towers>1?tower(72,48,.8):'')+(s.towers?tower(51,51,1):'')+
    `<path fill="#143d39" d="M0 51 L16 57 L13 49 L19 54 L21 46 L24 60 L36 64 L59 76 H0Z
      M112 49 Q105 63 78 70 L70 76 H112Z"/>
    <path fill="none" stroke="#879a54" stroke-width="2" d="M4 48 L12 67 M15 68 L16 52 M20 72 L26 57 M95 71 L94 52 M98 69 L105 52"/>
    <path fill="#e2ab59" d="M5 54 Q0 44 4 42 Q8 44 5 54 M17 55 Q13 45 18 44 Q20 48 17 55 M26 62 Q24 55 30 51 L29 58Z
      M94 57 Q90 46 94 46 Q97 48 94 57 M103 57 Q102 48 107 47 Q110 51 103 57"/>`+
    (dusk?birds(19,11):birds(63,15))
}

function runner(x, y, scale) {
  return `<path transform="translate(${x} ${y}) scale(${scale})" fill="#112e30"
    d="M-10 0 L-8 -5 Q-17 -6 -20 -12 Q-14 -8 -8 -9 L1 -9 L5 -14 L4 -18
      L8 -16 L10 -18 L11 -15 L16 -14 L13 -11 L10 -11 L6 -5 L7 0 H4 L2 -5
      L-4 -5 L-7 0Z"/>`
}

function ridge(west, won) {
  const p=won?(west?light.moon:light.dawn):light.tide
  const land=west?
    tree(86,43,1.2,'#25424e','#658488')+tree(66,44,.82,'#24434b','#61a091')+
    tree(108,42,1.56,'#1d3d45','#609284')+
    `<path fill="#163c42" d="M47 48 L61 41 L68 42 L77 38 L85 40 L91 35 L112 35 V51 L96 49 L84 50Z"/>
    <path fill="#69ac92" d="M47 48 L61 41 L68 42 L77 38 L76 41 L66 45Z M85 40 L91 35 L103 35 L94 37Z"/>`:
    `<path fill="#773f43" d="M52 47 L63 39 L70 21 L75 18 L77 34 L82 31 L88 10 L94 5 L96 30
      L99 28 L104 16 L112 11 V52 L94 49 L83 51Z"/>
    <path fill="#c3663c" d="M52 47 L63 39 L70 21 L75 18 L68 40 L77 34 L82 31 L88 10 L94 5 L88 36
      L79 43 L62 45Z M95 39 L99 28 L104 16 L112 11 L107 26Z"/>
    <path fill="#f6b96a" d="M63 39 L70 21 L75 18 L70 29Z M82 31 L88 10 L94 5 L88 21Z M99 28 L104 16 L112 11Z"/>`
  const foreground=won?
    `<path fill="#112e30" d="M0 50 L23 52 L34 50 L52 51 L62 57 L47 61 L39 72 L34 76 H0Z"/>
    <path fill="#376659" d="M0 51 L34 51 L52 52 L59 56 L40 54 L35 56 L19 54 L14 59Z
       M48 60 L60 57 L47 61 L39 72Z"/>`+runner(42,51,1)+runner(13,52,.65)+(west?birds(6,11):birds(54,9)):
    `<path fill="#1e4959" d="M0 56 Q13 60 26 54 Q47 46 53 52 Q44 50 44 56 Q49 64 69 58
      Q85 51 101 56 L112 54 V76 H0Z"/>
    <path fill="#398b94" d="M0 64 Q19 67 34 59 Q63 69 79 60 Q87 56 103 58 Q91 58 90 62 Q92 67 112 64 V76 H0Z"/>
    <path fill="#c9eadc" d="M0 54 Q13 58 26 52 Q47 44 53 52 Q43 50 44 56 L37 53 L25 56 Q12 61 0 57Z
       M43 64 Q60 66 77 58 Q91 52 103 58 Q91 56 89 62 L83 60 Q61 71 43 64Z
       M14 70 Q22 69 35 64 L31 68Z M63 73 Q70 73 87 67 L82 71Z"/>`+
    `<path fill="#1b3b48" d="M0 44 L9 46 L17 59 L27 62 L32 76 H0Z"/>`
  return `<g${west?' transform="translate(112 0) scale(-1 1)"':''}>`+
    sky(p,37,won?21:25,won?16:9)+land+foreground+'</g>'
}

const dots=(color,points)=>points.map(([x,y,r])=>
  `<circle fill="${color}" cx="${x}" cy="${y}" r="${r}"/>`).join('')

const journeys={
  cell:`<rect width="112" height="76" fill="#103d50"/>
    <path fill="#116774" d="M0 0H112V18 Q86 5 72 25 T19 47 L0 58Z M66 76 Q96 66 112 37 V76Z"/>
    <path stroke="#398589" stroke-width="2" d="M0 24 Q12 17 15 4 Q29 26 63 0 M0 49 Q17 38 9 21 M81 76 Q85 62 112 60"/>
    <path stroke="#64dfbf" stroke-width="3" d="M48 43 C30 48 43 74 21 65 Q13 61 6 68"/>
    <ellipse transform="rotate(-27 58 33)" cx="58" cy="33" rx="26" ry="19" fill="#36bca8" stroke="#a4ffdb" stroke-width="3"/>
    <path fill="#208585" d="M35 39 Q42 49 60 43 T80 22 Q87 36 69 46 T35 39Z"/>
    ${dots('#155069',[[57,32,10],[70,22,3],[73,35,4],[47,42,3]])}
    ${dots('#baffdf',[[54,29,3],[62,33,2],[9,32,2],[87,13,1.5],[31,29,1.6],[81,64,2]])}
    ${dots('#ffdd86',[[58,36,2.5],[20,20,5],[95,48,5],[99,23,2],[67,63,3]])}`,
  reef:`<rect width="112" height="76" fill="#145576"/>
    <path fill="#20869a" d="M0 0H112V38 Q69 61 0 33Z"/>
    <path fill="#76d6c1" d="M0 0H112V5 Q97 11 78 8 T45 9 T0 6Z"/>
    <path fill="#c3f8d5" opacity=".35" d="M42 0H55L19 54L6 56Z M63 0H69L39 54Z M82 0H94L70 49Z"/>
    <path fill="#113952" d="M0 30 Q10 28 15 50 L40 61 L60 68 L89 55 L102 38 L112 35 V76H0Z"/>
    <path stroke="#fa8660" stroke-width="6" d="M35 70 Q26 59 36 46 L33 27 M32 54 L19 44 L18 35 M36 46 L48 39 L52 30 M31 62 L50 57 L58 46"/>
    <path stroke="#ffcf85" stroke-width="4" d="M18 37L15 32 M34 31L35 24 M48 39L46 31 M51 32L55 27 M55 51L65 50"/>
    <path fill="#61b692" d="M78 76 Q97 62 76 44 Q92 47 89 62 Q88 38 106 28 L97 59 L112 46 V76Z"/>
    <path fill="#ffce6e" d="M55 21 Q66 10 76 20 L84 14V27 L76 23 Q65 32 55 21 M70 35 Q78 28 84 34 L89 31V39L84 36 Q78 43 70 35"/>
    ${dots('#c7ffe1',[[23,22,2],[26,13,3],[69,43,1.3],[100,18,2]])}`,
  wind:`<rect width="112" height="76" fill="#80bad0"/>
    ${dots('#f7dfab',[[77,23,19]])}${dots('#fff5cc',[[77,23,14]])}
    <path fill="#ffedd1" d="M0 14 Q15 10 19 17 L39 19 H0Z M0 53 Q7 40 17 45 Q23 36 36 49 L64 51 L86 45 Q94 27 112 34 V76H0Z"/>
    <path fill="#dbaf8e" d="M0 59 L19 52 L57 57 L84 51 L103 48 L112 42 V76H0Z"/>
    <path fill="#a07d79" d="M0 76 V62 L15 58 L29 69 L55 73 L78 69 L104 55 L112 59 V76Z"/>
    <path stroke="#155978" stroke-width="3" d="M54 36 C72 47 63 64 88 60"/>
    <path fill="#135473" d="M43 22 Q51 25 55 19 Q71 11 97 15 Q72 24 64 35 Q58 44 48 42 Q30 31 9 42 Q21 21 43 22Z"/>
    <path fill="#238d93" d="M44 25 Q27 23 14 37 Q34 27 48 36Z M54 22 Q67 13 89 16 Q71 17 59 31Z"/>
    <path fill="#154e64" d="M44 26L39 15L47 20L51 12L53 24Z"/>
    ${dots('#b0ffde',[[33,27,2],[25,30,1.5],[45,25,1.5],[53,23,1.5],[66,20,2],[74,18,1.5]])}
    ${dots('#ffcf6d',[[89,60,3.5]])}`,
  cloud:sky(light.morning,53,15,10)+
    `<path fill="#87bdb0" d="M0 39 H112V76H0Z"/>
    <path fill="#d0dfbb" d="M0 49 Q25 56 61 46 L96 47 L53 52 L19 58 L0 57Z M48 66 Q69 58 112 59 V66Z"/>`+
    tree(95,66,1.85)+tree(14,73,2)+tree(58,65,.89)+
    `<path stroke="#275749" stroke-width="2" d="M11 27 Q15 62 38 25 Q37 48 53 40 M70 21 Q71 53 95 21 M74 21 V42"/>
    <path fill="#164139" d="M0 49 Q19 62 16 69 Q29 66 38 76H0Z M68 76 Q79 61 94 64 Q99 54 112 51 V76Z"/>
    ${dots('#ee9263',[[24,25,3],[19,21,2],[86,19,3],[80,21,2],[57,36,2]])}`+birds(40,17),
  orbit:`<rect width="112" height="76" fill="#17213f"/>
    <path fill="#433558" d="M0 18 Q40 53 112 8 V23 Q87 25 76 43 T0 52Z"/>
    ${dots('#fff1bf',[[10,10,1.4],[40,17,1],[17,39,1],[98,14,1.5],[92,45,1],[104,37,1.3],[33,27,1.6]])}
    ${dots('#93566a',[[63,32,27]])}${dots('#ec9161',[[63,32,23]])}
    ${dots('#ffecac',[[63,32,20]])}${dots('#1c213c',[[60,30,18.5]])}
    <path fill="#ffc971" d="M76 44L97 63L73 49L61 46Z"/>
    ${dots('#fffada',[[76,46,4]])}
    <path fill="#95dcd7" d="M0 47 Q42 44 84 76 H0Z"/>
    <path fill="#27688b" d="M0 50 Q37 47 76 76 H0Z"/>
    <path fill="#58ac9e" d="M0 57 L15 51 L29 55 L24 60 L43 67 L37 76 H23 L18 67Z"/>`
}

export function saveArt(state={},mode='shore') {
  const scene=Object.hasOwn(journeys,mode) ? journeys[mode]
    : state.won||state.route ? ridge((state.won?state.finish:state.route)==='west',state.won)
    : state.towers||state.charted||state.gen>=4 ? village(state) : shore(state.gen||1)
  return `<svg class="saveArt" viewBox="0 0 112 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"
    focusable="false" preserveAspectRatio="xMidYMid slice">
    <g fill="none" stroke="none" stroke-linecap="round" stroke-linejoin="round">${scene}</g></svg>`
}
