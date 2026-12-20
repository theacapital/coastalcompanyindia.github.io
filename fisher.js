/* Dawn at sea above "Today's catch": one fisherman hooks a catch and throws it
   into the menu below, one item after another. Decoration only: nothing on the
   page depends on it, and it takes no taps. */
(function () {
  var scene = document.getElementById('fisher');
  if (!scene) return;

  // ---------- The catches, drawn like the item they are for ----------
  var BODY = {
    // length, half depth, back, side, belly, fin, marks
    seer: [104, 12, '#2F5573', '#9DB6C6', '#F2F6F8', '#35566F', 'spots'],
    pomfret: [80, 27, '#7C8FA0', '#C9D5DE', '#F7FAFB', '#8FA1B0', ''],
    blackpomfret: [80, 26, '#39424C', '#6C7883', '#AEB8C0', '#39424C', ''],
    mackerel: [92, 14, '#1F6B6A', '#8FC0BB', '#F4F7F2', '#3C7A78', 'bars'],
    sardine: [78, 11, '#2D6A93', '#BFD3DF', '#FAFCFC', '#7F9DB1', 'line'],
    tuna: [98, 19, '#1C3A63', '#7F9BB8', '#EDF2F6', '#E0B040', 'finlets'],
    ladyfish: [98, 10, '#A88B5A', '#E3D2A8', '#FBF6E6', '#C9AE78', 'line'],
    carp: [92, 21, '#7A6138', '#D6B777', '#F8EFD6', '#C2763F', 'scales'],
    pearlspot: [78, 24, '#3F5A3C', '#8FA56F', '#DDE3BE', '#5C7440', 'bands']
  };
  function look(id, cat) {
    if (cat !== 'fish') return cat;
    if (/black_pomfret/.test(id)) return 'blackpomfret';
    if (/pomfret/.test(id)) return 'pomfret';
    if (/mackerel/.test(id)) return 'mackerel';
    if (/sardine|mathi|netholi/.test(id)) return 'sardine';
    if (/tuna/.test(id)) return 'tuna';
    if (/lady/.test(id)) return 'ladyfish';
    if (/rohu|katla|roopchand/.test(id)) return 'carp';
    if (/karimeen|tilapia/.test(id)) return 'pearlspot';
    return 'seer';
  }
  // Every catch looks left, with its mouth near x = 4.
  function catchArt(kind) {
    var open = '<svg viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg">';
    if (kind === 'prawns') return open +
      '<g fill="none" stroke="#C4573A" stroke-width="1.6" stroke-linecap="round"><path d="M20 28 C6 18 4 8 12 2 M22 26 C14 14 18 6 26 2"/><path d="M36 46 L30 58 M46 49 L42 62 M56 49 L55 62 M66 46 L68 58"/></g>' +
      '<path d="M10 33 C22 16 48 10 68 16 C92 23 104 40 98 58 L88 56 C88 46 80 40 68 42 C50 50 28 46 10 33 Z" fill="#F0926B"/>' +
      '<path d="M10 33 C22 16 48 10 68 16 C92 23 104 40 98 58 C94 40 82 28 64 25 C44 22 24 26 10 33 Z" fill="#FFC3A2"/>' +
      '<path d="M44 15 C40 25 42 38 48 46 M60 15 C56 24 58 36 64 43 M75 19 C71 27 72 35 77 41 M88 28 C83 33 82 39 85 45" fill="none" stroke="#C4573A" stroke-width="2"/>' +
      '<path d="M98 56 L112 62 L102 66 L104 70 L88 64 L88 55 Z" fill="#D8653F"/><circle cx="24" cy="29" r="2.8" fill="#1B2430"/></svg>';
    if (kind === 'crab') return open +
      '<g fill="none" stroke="#B4472C" stroke-width="4" stroke-linecap="round"><path d="M36 46 L16 54 M38 51 L22 65 M84 46 L104 54 M82 51 L98 65"/><path d="M40 36 C30 32 24 26 24 18 M80 36 C90 32 96 26 96 18"/></g>' +
      '<path d="M24 20 C10 18 10 2 24 2 L22 10 L31 5 C35 14 32 20 24 20 Z M96 20 C110 18 110 2 96 2 L98 10 L89 5 C85 14 88 20 96 20 Z" fill="#E0643F"/>' +
      '<path d="M30 42 C34 24 86 24 90 42 C86 62 34 62 30 42 Z" fill="#D9582F"/><path d="M34 39 C42 28 78 28 86 39 C74 34 46 34 34 39 Z" fill="#F59A72"/>' +
      '<path d="M52 28 V21 M68 28 V21" stroke="#B4472C" stroke-width="2.4"/><circle cx="52" cy="20" r="3" fill="#1B2430"/><circle cx="68" cy="20" r="3" fill="#1B2430"/></svg>';
    if (kind === 'squid') return open +
      '<g fill="none" stroke="#D88FA0" stroke-width="4" stroke-linecap="round"><path d="M40 30 C28 24 18 28 4 22"/><path d="M40 33 C28 31 18 36 6 32"/><path d="M40 37 C28 39 20 38 6 42"/><path d="M40 40 C30 46 20 44 8 52"/></g>' +
      '<path d="M84 22 C94 4 108 8 116 35 C108 62 94 66 84 48 Z" fill="#D88FA0"/>' +
      '<path d="M36 26 C50 18 90 18 116 35 C90 52 50 52 36 44 Z" fill="#F3C3CB"/><path d="M40 27 C58 20 92 22 114 34 C90 28 60 27 40 33 Z" fill="#FFE6E9"/>' +
      '<g fill="#C9778B" opacity=".6"><circle cx="64" cy="38" r="1.8"/><circle cx="76" cy="42" r="1.5"/><circle cx="86" cy="36" r="1.8"/><circle cx="72" cy="33" r="1.3"/></g><circle cx="44" cy="35" r="4" fill="#fff"/><circle cx="43.4" cy="35" r="2.4" fill="#1B2430"/></svg>';

    var b = BODY[kind] || BODY.seer, w = b[0], d = b[1], m = b[6], e = 4 + w * 0.86, i, marks = '';
    var top = 35 - d, low = 35 + d, tail = Math.max(13, d * 0.95);
    var body = 'M4 36 C' + (4 + w * 0.16) + ' ' + (top - d * 0.18) + ' ' + (4 + w * 0.52) + ' ' + (top - d * 0.22) + ' ' + e + ' 33 L' + e + ' 37.5 C' + (4 + w * 0.5) + ' ' + (low + d * 0.22) + ' ' + (4 + w * 0.15) + ' ' + (low + d * 0.14) + ' 4 36 Z';
    function at(x, y) { return (4 + w * x).toFixed(1) + ' ' + (35 + d * y).toFixed(1); }
    if (m === 'spots') for (i = 0; i < 11; i++) marks += '<circle cx="' + (4 + w * (0.28 + i * 0.047)) + '" cy="' + (34 + (i % 3) * 2.6) + '" r="1.3" fill="' + b[2] + '" opacity=".7"/>';
    if (m === 'bars') for (i = 0; i < 9; i++) marks += '<path d="M' + at(0.26 + i * 0.06, -0.72 + i * 0.03) + ' q3 4 0 8" stroke="#0E4746" stroke-width="2" fill="none"/>';
    if (m === 'bands') for (i = 0; i < 5; i++) marks += '<path d="M' + at(0.3 + i * 0.1, -0.66) + ' L' + at(0.31 + i * 0.1, 0.5) + '" stroke="#2F4630" stroke-width="3.4" opacity=".4" stroke-linecap="round"/>';
    if (m === 'line') marks = '<path d="M' + at(0.2, -0.1) + ' L' + at(0.82, 0) + '" stroke="#E3B84F" stroke-width="2.2" opacity=".8"/>';
    if (m === 'scales') for (i = 0; i < 12; i++) marks += '<path d="M' + at(0.3 + (i % 6) * 0.08, i < 6 ? -0.4 : 0.02) + ' q5 4 0 8" stroke="#9A7A42" stroke-width="1.4" fill="none" opacity=".7"/>';
    if (m === 'finlets') for (i = 0; i < 4; i++) marks += '<path d="M' + at(0.64 + i * 0.05, -0.66 + i * 0.13) + ' l4 -4 l0 5 Z M' + at(0.64 + i * 0.05, 0.7 - i * 0.13) + ' l4 4 l0 -5 Z" fill="#E0B040"/>';
    return open + '<defs><linearGradient id="fsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + b[2] + '"/><stop offset=".42" stop-color="' + b[3] + '"/><stop offset="1" stop-color="' + b[4] + '"/></linearGradient></defs>' +
      '<path d="M' + (e - 3) + ' 35.2 L' + (e + 17) + ' ' + (33 - tail) + ' Q' + (e + 8) + ' 35 ' + (e + 17) + ' ' + (37 + tail) + ' Z" fill="' + b[5] + '"/>' +
      '<path d="M' + at(0.34, -0.82) + ' Q' + at(0.48, -1.55) + ' ' + at(0.62, -1.2) + ' Q' + at(0.6, -0.9) + ' ' + at(0.74, -0.45) + ' Z M' + at(0.46, 0.8) + ' Q' + at(0.58, 1.5) + ' ' + at(0.66, 1.15) + ' Q' + at(0.64, 0.9) + ' ' + at(0.74, 0.45) + ' Z" fill="' + b[5] + '"/>' +
      '<path d="' + body + '" fill="url(#fsk)"/>' + marks +
      '<path d="M' + at(0.21, -0.6) + ' Q' + at(0.28, 0) + ' ' + at(0.2, 0.6) + '" fill="none" stroke="' + b[2] + '" stroke-width="1.6" opacity=".65"/>' +
      '<path d="M' + at(0.27, 0.12) + ' Q' + at(0.38, 0.1) + ' ' + at(0.41, 0.5) + ' Q' + at(0.32, 0.5) + ' ' + at(0.27, 0.12) + ' Z" fill="' + b[5] + '" opacity=".9"/>' +
      '<circle cx="' + (4 + w * 0.115) + '" cy="' + (35 - d * 0.16) + '" r="3" fill="#fff"/><circle cx="' + (3.6 + w * 0.115) + '" cy="' + (35 - d * 0.16) + '" r="1.8" fill="#111A24"/></svg>';
  }

  // ---------- The picture ----------
  // Units: the scene is 260 high and as wide as the screen needs. The sea starts at SEA.
  var SEA = 152, H = 260;
  function waves(len, high, y, down) { // longer than any screen; CSS slides it by one step
    var d = 'M-' + (len * 2) + ' ' + y, count = Math.ceil(3600 / len) + 4;
    for (var i = 0; i < count; i++) d += ' q' + len / 4 + ' -' + high + ' ' + len / 2 + ' 0 t' + len / 2 + ' 0';
    return d + (down ? ' V' + down + ' H-' + (len * 2) + ' Z' : '');
  }
  function palm(x, y, s, lean) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 Q' + lean * 0.3 + ' -24 ' + lean + ' -44" fill="none" stroke="#154579" stroke-width="3.4"/>' +
      '<path transform="translate(' + lean + ' -44)" d="M0 0 Q-12 -13 -25 -3 Q-12 -6 0 0 Q-15 -3 -20 12 Q-9 2 0 0 Q4 -15 19 -14 Q8 -9 0 0 Q15 -8 26 5 Q12 -1 0 0 Q11 2 13 16 Q3 8 0 0 Z" fill="#154579"/></g>';
  }
  scene.innerHTML =
    '<svg class="fs-svg" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><defs>' +
      '<radialGradient id="fg-sun"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".85"/><stop offset=".22" stop-color="#E9A866" stop-opacity=".5"/><stop offset=".55" stop-color="#AE7E44" stop-opacity=".16"/><stop offset="1" stop-color="#AE7E44" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="fg-disc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1D2"/><stop offset="1" stop-color="#F2B36B"/></linearGradient>' +
      '<linearGradient id="fg-sea" gradientUnits="userSpaceOnUse" x1="0" y1="' + (SEA - 6) + '" x2="0" y2="' + H + '"><stop offset="0" stop-color="#1F66A8"/><stop offset=".45" stop-color="#12457C" stop-opacity=".85"/><stop offset="1" stop-color="#06244A" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="fg-front" gradientUnits="userSpaceOnUse" x1="0" y1="' + SEA + '" x2="0" y2="' + (SEA + 70) + '"><stop offset="0" stop-color="#2C7BC0" stop-opacity=".78"/><stop offset="1" stop-color="#0E3463" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="fg-hull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9AE6E"/><stop offset="1" stop-color="#83532B"/></linearGradient>' +
      '<linearGradient id="fg-shirt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B4492F"/><stop offset="1" stop-color="#DE7350"/></linearGradient>' +
      '<radialGradient id="fg-lamp"><stop offset="0" stop-color="#FFE3A8" stop-opacity=".9"/><stop offset=".3" stop-color="#F4B860" stop-opacity=".35"/><stop offset="1" stop-color="#F4B860" stop-opacity="0"/></radialGradient>' +
    '<clipPath id="fg-sky"><rect x="-200" y="-200" width="400" height="222"/></clipPath></defs>' +
    '<g id="fs-sun"><circle r="165" fill="url(#fg-sun)" clip-path="url(#fg-sky)"/><circle r="25" fill="url(#fg-disc)"/></g>' +
    '<g fill="none" stroke="#BFD6EC" stroke-width="1.8" stroke-linecap="round" opacity=".7"><path id="fs-gull1" d="M-9 0 Q-5 -6 0 0 Q5 -6 9 0"/><path id="fs-gull2" d="M-7 0 Q-4 -5 0 0 Q4 -5 7 0"/></g>' +
    '<g id="fs-land"><path d="M-400 160 V118 C-200 108 -60 112 0 122 C60 124 130 138 190 160 Z" fill="#154579"/>' + palm(26, 127, 1, -8) + palm(50, 129, 0.78, 10) + palm(84, 134, 0.6, -5) + '</g>' +
    '<g class="fs-w1"><path d="' + waves(160, 9, SEA - 4, H) + '" fill="url(#fg-sea)"/></g>' +
    '<g id="fs-shine" fill="#FFD9A0"><ellipse cy="157" rx="30" ry="1.8"/><ellipse cy="165" rx="20" ry="1.6"/><ellipse cy="173" rx="26" ry="1.5"/><ellipse cy="182" rx="14" ry="1.3"/><ellipse cy="191" rx="18" ry="1.1"/></g>' +
    '<g id="fs-school" fill="#8FBBE2"></g>' +
    '<path id="fs-deep" fill="none" stroke="#DCE9F5" stroke-width="1"/>' +
    '<g id="fs-hook"><path d="M0 -5 V2 A3.4 3.4 0 0 1 -6.8 2" fill="none" stroke="#EAF1F8" stroke-width="1.6"/></g>' +
    '<g id="fs-boat" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M-104 -40 C-92 -19 -68 -13 -42 -12 H42 C70 -13 94 -24 110 -50 C100 -30 80 -20 42 -19 H-42 C-74 -20 -94 -26 -104 -40 Z" fill="#5B371B"/>' +
      '<path d="M-76 -14 V-76 Q-76 -84 -66 -82" fill="none" stroke="#8A5A2E" stroke-width="3"/><circle class="fs-lamp" cx="-64" cy="-66" r="46" fill="url(#fg-lamp)"/>' +
      '<path d="M-64 -82 V-77 M-69 -76 H-59 L-58 -60 H-70 Z" fill="#FFE7B5" stroke="#6E4522" stroke-width="2"/>' +
      '<path d="M-46 -31 Q-42 -40 -36 -31 M-37 -31 Q-30 -42 -27 -31" fill="#C5D5E1" stroke="#7F97AA" stroke-width="1.2"/>' +
      '<path d="M-54 -13 L-50 -31 H-24 L-20 -13 Z" fill="#B98A4E"/><path d="M-52 -25 H-22 M-53 -19 H-21 M-44 -31 L-46 -13 M-37 -31 V-13 M-30 -31 L-28 -13" stroke="#7C5327" stroke-width="1.5"/>' +
      '<path d="M-14 -10 C-18 -26 -8 -34 8 -34 L34 -33 C44 -32 45 -20 44 -10 Z" fill="#F3F6FA"/><path d="M20 -33 C32 -28 34 -20 33 -11 M6 -34 C18 -28 20 -20 19 -11 M-13 -20 C6 -24 28 -24 44 -21" fill="none" stroke="#3A77B4" stroke-width="1.3" opacity=".75"/>' +
      '<path id="fs-arm2" fill="none" stroke="#6E4326" stroke-width="6.5"/>' +
      '<g id="fs-man"><path d="M-9 -28 C-13 -46 -9 -62 4 -64 C17 -65 22 -50 20 -28 Z" fill="url(#fg-shirt)"/><path d="M-9 -29 H20" stroke="#7E2F1D" stroke-width="2.4"/>' +
        '<path d="M2 -62 L3 -70 H12 L12 -62 Q7 -58 2 -62 Z" fill="#754826"/>' +
        '<path d="M-2 -80 C-2 -92 18 -93 19 -80 C20 -72 16 -66 9 -66 C2 -66 -2 -71 -2 -80 Z" fill="#8F5C36"/><path d="M19 -81 Q24 -77 19 -75 Z" fill="#8F5C36"/>' +
        '<path d="M-4 -80 C-8 -95 2 -101 11 -100 C21 -99 24 -91 20 -85 C12 -89 4 -87 -4 -80 Z" fill="#F6EEDF"/><path d="M-5 -84 C2 -94 13 -95 21 -90" fill="none" stroke="#C8553D" stroke-width="2.4"/><path d="M-4 -84 C-13 -84 -17 -76 -15 -66 C-11 -72 -8 -76 -3 -77 Z" fill="#F6EEDF"/>' +
        '<circle cx="14" cy="-81" r="1.5" fill="#14202E"/><path d="M10 -74 Q15 -77 20 -73.5" fill="none" stroke="#1B140E" stroke-width="2.6"/><path id="fs-smile" fill="#FFF6E8" stroke="#4A2A16" stroke-width="1.2"/><circle cx="2" cy="-78" r="2.2" fill="#7B4C2A"/></g>' +
      '<path id="fs-rod" fill="none" stroke="#E6C58E" stroke-width="3"/><circle id="fs-reel" r="4.6" fill="#F6EEDF" stroke="#94672F" stroke-width="2.2"/>' +
      '<path id="fs-arm1" fill="none" stroke="#8F5C36" stroke-width="7"/><path id="fs-sleeve" fill="none" stroke="#DE7350" stroke-width="10.5"/>' +
      '<path d="M-104 -40 C-94 -20 -72 -13 -42 -12 H42 C72 -13 96 -24 110 -50 C110 -16 94 14 62 19 H-62 C-92 14 -104 -10 -104 -40 Z" fill="url(#fg-hull)"/>' +
      '<path d="M-101 -24 C-88 -7 -66 -2 -42 -1 H42 C70 -2 92 -10 107 -30" fill="none" stroke="#C8553D" stroke-width="4.5"/><path d="M-94 -6 C-82 6 -64 9 -42 9 H42 C66 9 86 5 99 -10" fill="none" stroke="#6B4220" stroke-width="1.5" opacity=".7"/>' +
      '<path d="M-104 -40 C-94 -20 -72 -13 -42 -12 H42 C72 -13 96 -24 110 -50" fill="none" stroke="#F6EEDF" stroke-width="3.6"/>' +
    '</g>' +
    '<g class="fs-w2"><path d="' + waves(120, 8, SEA + 8, SEA + 70) + '" fill="url(#fg-front)"/><path d="' + waves(120, 8, SEA + 8) + '" fill="none" stroke="#9CC8EE" stroke-width="1.2" opacity=".45"/></g>' +
    '<g id="fs-rings" fill="none" stroke="#DCE9F5"><ellipse rx="20" ry="4.4"/><ellipse rx="11" ry="2.4"/></g>' +
    '<path id="fs-line" fill="none" stroke="#F6EEDF" stroke-width="1.2"/>' +
    '<g id="fs-float"><path d="M0 -9 V-4" stroke="#F6EEDF" stroke-width="1.6"/><circle r="4.6" fill="#E0533A"/><path d="M-4.6 0 A4.6 4.6 0 0 0 4.6 0 Z" fill="#fff"/></g>' +
    '<path id="fs-crown" fill="#BFDDF5"/><g id="fs-drops" fill="#D7EAFA"></g></svg>' +
    '<div class="fs-burst"></div><div class="fs-catch"></div>';

  function $(id) { return document.getElementById(id); }
  function set(el, key, v) { el.setAttribute(key, v); }
  var svg = scene.querySelector('.fs-svg'), flyer = scene.querySelector('.fs-catch'), burst = scene.querySelector('.fs-burst');
  var boat = $('fs-boat'), man = $('fs-man'), rod = $('fs-rod'), reel = $('fs-reel'), arm1 = $('fs-arm1'), arm2 = $('fs-arm2'), sleeve = $('fs-sleeve');
  var line = $('fs-line'), deep = $('fs-deep'), hook = $('fs-hook'), bob = $('fs-float'), rings = $('fs-rings'), crown = $('fs-crown'), smile = $('fs-smile');
  var gulls = [$('fs-gull1'), $('fs-gull2')];
  var i, html = '';
  for (i = 0; i < 18; i++) html += '<circle r="' + (1.4 + (i * 7 % 5) * 0.4) + '" opacity="0"/>';
  $('fs-drops').innerHTML = html;
  var drops = [].slice.call($('fs-drops').children);
  html = '';
  for (i = 0; i < 6; i++) html += '<path d="M-13 0 C-6 -7 6 -6 11 0 L18 -5 L16 0 L18 5 L11 0 C6 6 -6 7 -13 0 Z"/>';
  $('fs-school').innerHTML = html;
  var school = [].slice.call($('fs-school').children);
  html = '<svg viewBox="-60 -60 120 120"><circle r="34" fill="none" stroke="#D8B47C" stroke-width="3"/>';
  for (i = 0; i < 12; i++) html += '<path d="M0 -38 q4 8 0 11 q-4 -3 0 -11 Z" fill="#BFDDF5" transform="rotate(' + i * 30 + ') translate(0 ' + (i % 2 ? -10 : 0) + ')"/>';
  burst.innerHTML = html + '</svg>';

  // ---------- One catch, in seconds ----------
  var CAST = 1.1, SWIM = 2.7, BITE = 3.3, PULL = 4.1, FLY = 5.25, END = 5.9;
  var LEN = 100, GRIP = [41, -45], SHOULDER = [8, -56], HIP = [5, -28];
  var W = 1000, k = 1, size = 70;
  var t = 0, clock = 0, last = 0, raf = 0, caught = 0, turn = 0, round = 1, landed = false;
  var target = null, from = null, kind = '';

  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = clamp(x); return x * x * (3 - 2 * x); }
  function out(x) { x = 1 - clamp(x); return 1 - x * x * x; }
  function back(x) { x = clamp(x) - 1; return 1 + 2.4 * x * x * x + 1.4 * x * x; } // a little too far, then settles
  function part(a, b) { return clamp((t - a) / (b - a)); }
  function mix(a, b, p) { return a + (b - a) * p; }
  function spin(p, o, deg) {
    var r = deg * Math.PI / 180, x = p[0] - o[0], y = p[1] - o[1];
    return [o[0] + x * Math.cos(r) - y * Math.sin(r), o[1] + x * Math.sin(r) + y * Math.cos(r)];
  }
  function n(v) { return v.toFixed(1); }
  function pt(p) { return n(p[0]) + ' ' + n(p[1]); }

  function measure() {
    k = scene.clientHeight / H; W = scene.clientWidth / k;
    set(svg, 'viewBox', '0 0 ' + n(W) + ' ' + H);
    size = flyer.offsetWidth / k;
    var sun = Math.min(W * 0.84, W / 2 + 430);
    set($('fs-sun'), 'transform', 'translate(' + n(sun) + ' 140)');
    set($('fs-shine'), 'transform', 'translate(' + n(sun) + ' 0)');
    set($('fs-land'), 'transform', 'translate(' + (W < 620 ? -62 : 0) + ' 0)');
  }

  // One fisherman for the whole menu: every card in stock gets its turn, in order.
  function cards() { return [].slice.call(document.querySelectorAll('#catch-grid .fish-card:not(.out)')); }
  function choose() {
    var all = cards();
    round = Math.max(1, all.length);
    target = all.length ? all[turn++ % all.length] : null;
    landed = false; from = null;
    var next = target ? look(target.getAttribute('data-id') || '', target.getAttribute('data-cat')) : 'seer';
    if (next !== kind) { kind = next; flyer.innerHTML = catchArt(kind); }
  }

  function draw() {
    var phone = W < 620;
    var bx = W * (phone ? 0.36 : 0.45) + Math.sin(clock * 0.2) * (phone ? 6 : 34);
    var pull = t > BITE && t < PULL ? Math.sin(part(BITE, PULL) * Math.PI) : 0;
    var nib = t > SWIM && t < BITE ? Math.abs(Math.sin(part(SWIM, BITE) * Math.PI * 3)) : 0;
    var by = SEA + Math.sin(clock * 1.5) * 2.4 + pull * 3, roll = Math.sin(clock * 1.15 + 0.6) * 1.5 + pull * 3.2;
    set(boat, 'transform', 'translate(' + n(bx) + ' ' + n(by) + ') rotate(' + roll.toFixed(2) + ')');
    function world(p) { p = spin(p, [0, 0], roll); return [p[0] + bx, p[1] + by]; }

    // He swings back, casts, waits, strikes and throws. The rod bends with the weight.
    var a, lean, load = 0;
    if (t < CAST) {
      var wind = CAST * 0.42, c1 = ease(t / wind), c2 = back((t - wind) / (CAST * 0.4));
      a = t < wind ? mix(-40, -118, c1) : mix(-118, -34, c2);
      lean = t < wind ? -9 * c1 : mix(-9, 5, c2);
      load = t < wind ? 0 : -16 * Math.sin(part(wind, CAST * 0.75) * Math.PI);
    } else if (t < SWIM) { a = -34 + Math.sin(clock * 1.7) * 1.2; lean = mix(5, 1, ease(part(CAST, CAST + 0.5))); }
    else if (t < BITE) { a = -34 + nib * 4; lean = 1 + nib * 3; load = 5 + nib * 13; }
    else if (t < PULL) { var u1 = ease(part(BITE, PULL)); a = mix(-34, -82, u1); lean = mix(1, -13, u1); load = 5 + 29 * Math.sin(part(BITE, PULL) * Math.PI * 0.9); }
    else { var f1 = back(part(PULL, PULL + 0.55)); a = mix(-82, -40, f1); lean = mix(-13, 0, f1); load = 14 * (1 - part(PULL, PULL + 0.12)) - 14 * Math.sin(part(PULL + 0.05, PULL + 0.4) * Math.PI); }

    set(man, 'transform', 'rotate(' + n(lean) + ' ' + HIP[0] + ' ' + HIP[1] + ')');
    set(smile, 'd', t > BITE ? 'M10.5 -71.5 Q15 -65.5 18.5 -71.5 Z' : 'M11 -71 Q15 -69 18 -71 Z');
    var grip = spin(GRIP, HIP, lean * 0.8), sh = spin(SHOULDER, HIP, lean), dir = [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)];
    function along(len) { return [grip[0] + dir[0] * len, grip[1] + dir[1] * len]; }
    var tipIn = along(LEN); tipIn = [tipIn[0] + load * 0.25, tipIn[1] + load];
    set(rod, 'd', 'M' + pt(along(-16)) + ' L' + pt(grip) + ' Q' + pt(along(LEN * 0.62)) + ' ' + pt(tipIn));
    set(reel, 'cx', n(along(6)[0])); set(reel, 'cy', n(along(6)[1] + 4));
    var elbow = [(sh[0] + grip[0]) / 2 - 1, Math.max(sh[1], grip[1]) + 9];
    set(arm1, 'd', 'M' + pt(sh) + ' Q' + pt(elbow) + ' ' + pt(grip));
    set(arm2, 'd', 'M' + pt([sh[0] + 5, sh[1]]) + ' Q' + pt([elbow[0] + 8, elbow[1] + 3]) + ' ' + pt(along(12)));
    set(sleeve, 'd', 'M' + pt(sh) + ' L' + pt([mix(sh[0], elbow[0], 0.55), mix(sh[1], elbow[1], 0.55)]));
    var tip = world(tipIn);

    // Line, float and hook.
    var fx = bx + (phone ? 152 : 172), surf = SEA + 6 + Math.sin(clock * 2.1) * 1.6, low = SEA + 50;
    var rest = [tip[0] + Math.sin(clock * 2.3) * 2.5, tip[1] + 30], end = rest, sag = 0, wet = 0;
    if (t < CAST) {
      var c = part(CAST * 0.5, CAST);
      end = [mix(rest[0], fx, ease(c)), mix(rest[1], surf, c * c) - Math.sin(c * Math.PI) * 22];
      sag = 16 * Math.sin(c * Math.PI);
    } else if (t < BITE) { end = [fx + (nib ? Math.sin(t * 40) * 1.2 : 0), surf + nib * 9]; sag = 15 * part(CAST, CAST + 0.3) * (1 - part(SWIM, BITE)); wet = out(part(CAST, CAST + 0.5)); }
    else if (t < PULL) { var u = ease(part(BITE, PULL)); end = [mix(fx, rest[0], ease(part(BITE + 0.28, PULL))), mix(surf, rest[1], u)]; }
    set(line, 'd', 'M' + pt(tip) + ' Q' + pt([(tip[0] + end[0]) / 2 + sag * 0.5, (tip[1] + end[1]) / 2 + sag]) + ' ' + pt(end));
    set(bob, 'transform', 'translate(' + pt(end) + ')');
    var hk = [fx + Math.sin(clock * 1.3) * 2, mix(surf, low, wet)];
    if (wet) set(deep, 'd', 'M' + pt(end) + ' L' + pt(hk));
    set(deep, 'opacity', wet ? '.5' : '0');
    set(hook, 'transform', 'translate(' + pt(hk) + ')');
    set(hook, 'opacity', wet ? '1' : '0');

    // Rings while the float sits, a crown of water when the catch breaks out.
    var plop = part(CAST, CAST + 0.9), w = plop < 1 ? plop : (clock * 0.6) % 1;
    set(rings, 'transform', 'translate(' + n(fx) + ' ' + n(SEA + 8) + ') scale(' + (0.35 + w * 1.5).toFixed(2) + ')');
    set(rings, 'opacity', t > CAST && t < BITE ? ((1 - w) * (plop < 1 ? 0.95 : 0.45)).toFixed(2) : '0');
    var s0 = BITE + 0.2, s = part(s0, s0 + 0.75), hi = Math.sin(Math.min(1, s * 1.15) * Math.PI) * 30;
    if (s > 0 && s < 1) {
      var r0 = 13 + s * 15, yb = SEA + 10, cr = 'M' + n(fx - r0) + ' ' + yb;
      [-1, -0.45, 0.2, 0.85].forEach(function (v, j) { // four tongues of water, leaning outwards
        var x1 = fx + r0 * (-1 + (j + 1) * 0.5), x0 = x1 - r0 * 0.5, tx = fx + v * r0 * 1.25, ty = yb - hi * [0.7, 1, 0.9, 0.65][j];
        cr += ' C' + n(x0) + ' ' + n(yb - hi * 0.4) + ' ' + n(tx - 3) + ' ' + n(ty + 4) + ' ' + n(tx) + ' ' + n(ty) + ' C' + n(tx + 3) + ' ' + n(ty + 6) + ' ' + n(x1 - 1) + ' ' + n(yb - hi * 0.3) + ' ' + n(x1) + ' ' + n(yb - (j < 3 ? hi * 0.22 : 0));
      });
      set(crown, 'd', cr + ' Z');
    }
    set(crown, 'opacity', s > 0 && s < 1 ? (0.8 * (1 - s * s)).toFixed(2) : '0');

    // The catch: swims to the hook, is pulled out, then flies into its card.
    var crab = kind === 'crab', hang = crab ? 0 : 90, half = crab ? 0.24 : 0.46;
    var rot = 0, big = 1, see = 0, mouth = null, mid = null, path = null;
    function centre(m, deg) { return spin(crab ? [m[0], m[1] + size * half] : [m[0] + size * half, m[1]], m, deg); }
    if (t >= CAST + 0.1 && t < SWIM) {
      var sw = part(CAST + 0.1, SWIM), far = Math.min(250, W - fx + 10);
      mouth = [hk[0] - 4 + far * (1 - out(sw)), hk[1] + 2 + Math.sin(sw * 9) * 7 * (1 - sw)];
      rot = Math.sin(clock * 9) * 3.5 * (1.2 - sw); see = 0.75 * clamp(sw / 0.25);
    } else if (t >= SWIM && t < BITE) {
      mouth = [hk[0] - 4 - nib * 3, hk[1] + 2 + nib * 8]; rot = nib * (crab ? 5 : 14); see = 0.75;
    } else if (t >= BITE && t < PULL) {
      var p = ease(part(BITE, PULL)), up = ease(part(BITE, BITE + 0.35));
      mouth = [mix(hk[0] - 4, end[0], up), mix(low + 2, end[1] + 5, p)];
      rot = mix(0, hang, up) + Math.sin(t * 26) * 10 * p; see = mix(0.75, 1, clamp(p * 2.4));
    }
    if (mouth) { mid = centre(mouth, rot); if (t >= BITE) from = [mid[0], mid[1], rot]; }
    else if (t >= PULL && t < FLY && from) {
      var box = scene.getBoundingClientRect(), q = part(PULL, FLY), to = [bx - 40, SEA - 30], r = null;
      if (target && target.isConnected) {
        r = target.querySelector('.art').getBoundingClientRect();
        to = [(r.left + r.width / 2 - box.left) / k, (r.top + r.height / 2 - box.top) / k];
        // A card further down the page: the catch drops out of sight towards it.
        to[1] = Math.min(to[1], (window.innerHeight - box.top + 130) / k);
      }
      path = function (v) { return [mix(from[0], to[0], v), mix(from[1], to[1], v * v * (1.75 - 0.75 * v)) - Math.sin(v * Math.PI) * 30]; };
      mid = path(q);
      rot = mix(from[2], to[0] < from[0] ? -360 : 360, out(q) * 0.35 + q * 0.65);
      big = 1 + 0.5 * Math.sin(q * Math.PI * 0.8);
      see = q > 0.92 ? (1 - q) / 0.08 : 1;
      if (q > 0.95 && !landed) { landed = true; land(to, r); }
    }
    flyer.style.opacity = see.toFixed(2);
    if (mid) flyer.style.transform = 'translate(' + n(mid[0] * k) + 'px,' + n(mid[1] * k) + 'px) translate(-50%,-50%) rotate(' + n(rot) + 'deg) scale(' + big.toFixed(2) + ')';

    // Water: thrown up by the strike, then dripping off the flying catch.
    drops.forEach(function (d, i) {
      var x = 0, y = 0, o = 0;
      if (i < 10) {
        var g = part(s0, s0 + 0.9 + (i % 3) * 0.12);
        if (g > 0 && g < 1) { x = fx + (i - 4.5) * 8.5 * g; y = SEA + 6 - (56 + (i * 5 % 7) * 7) * g + 100 * g * g; o = 1 - g * g; }
      } else if (path) {
        var born = (i - 10) * 0.085, age = part(PULL, FLY) - born;
        if (age > 0 && age < 0.42) { var b = path(born); x = b[0] + (i % 2 ? 5 : -5); y = b[1] + 14 + age * age * 420; o = 0.9 * (1 - age / 0.42); }
      }
      if (o) { set(d, 'cx', n(x)); set(d, 'cy', n(y)); }
      set(d, 'opacity', o.toFixed(2));
    });

    // Life around him.
    school.forEach(function (f, i) {
      var left = i % 2, sc = 0.55 + (i % 3) * 0.2, span = W + 120, x = (clock * (13 + i * 3) + i * span / 6 + i * 37) % span - 60;
      set(f, 'transform', 'translate(' + n(left ? W - x : x) + ' ' + n(SEA + 44 + (i * 29 % 46) + Math.sin(clock * 0.9 + i) * 3) + ') scale(' + (left ? sc : -sc) + ' ' + sc + ')');
      set(f, 'opacity', (0.16 + (i % 3) * 0.07).toFixed(2));
    });
    gulls.forEach(function (g, i) {
      var x = (clock * (9 + i * 3) + W * (0.16 + i * 0.1)) % (W + 60) - 30;
      set(g, 'transform', 'translate(' + n(x) + ' ' + n(34 + i * 17 + Math.sin(clock * 0.7 + i * 2) * 5) + ') scale(1 ' + (0.75 + 0.35 * Math.sin(clock * (4 + i))).toFixed(2) + ')');
    });
  }

  function land(to, r) {
    if (!r || !burst.animate) return;
    burst.style.left = to[0] * k + 'px'; burst.style.top = to[1] * k + 'px';
    burst.animate([{ opacity: 1, transform: 'translate(-50%,-50%) scale(.35)' }, { opacity: 0.85, transform: 'translate(-50%,-50%) scale(1)', offset: 0.45 }, { opacity: 0, transform: 'translate(-50%,-50%) scale(1.35)' }], { duration: 620, easing: 'cubic-bezier(.2,.8,.3,1)' });
    target.querySelector('.art').animate([{ transform: 'none' }, { transform: 'translateY(5px) scale(.975)' }, { transform: 'translateY(-2px) scale(1.02)' }, { transform: 'none' }], { duration: 460, easing: 'ease-out' });
  }

  function step(now) {
    raf = requestAnimationFrame(step);
    var dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now; clock += dt;
    if (caught < round) { // one round of the menu, then he rests
      if (!t) choose();
      t += dt;
      if (t >= END) { t = 0; caught++; }
    } else t = Math.min(CAST + 0.09, t + dt);
    draw();
  }
  function start() {
    if (raf) return;
    if (caught >= round) { caught = 0; t = 0; }
    scene.classList.add('on'); last = performance.now(); raf = requestAnimationFrame(step);
  }
  function stop() { scene.classList.remove('on'); cancelAnimationFrame(raf); raf = 0; }
  function still() { stop(); choose(); turn = 0; caught = 0; clock = 1; t = SWIM - 0.5; draw(); t = 0; }

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)'), inView = false;
  measure();
  still();
  window.addEventListener('resize', function () { measure(); if (!raf) still(); });
  // Another filter is another menu: he starts again with its first card.
  document.getElementById('filters').addEventListener('click', function (e) {
    if (!e.target.closest('[data-filter]')) return;
    if (caught >= round) { t = 0; caught = 0; } else caught = t ? -1 : 0; // a throw under way does not count
    turn = 0; round = 1;
  });
  if (!('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (en) {
    inView = en[en.length - 1].isIntersecting;
    if (inView && !calm.matches) start(); else stop();
  }, { threshold: 0.35 }).observe(scene);
  if (calm.addEventListener) calm.addEventListener('change', function () { if (calm.matches) still(); else if (inView) start(); });
})();
