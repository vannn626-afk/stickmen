// ---------- Otak Jam 3 Pagi vs Otak Pas Lagi Ujian (12 Shots, 64.8s) ----------
const HERO = { cols: ['#2f63c9', '#2f63c9'], hat: 'none', belt: false };
const HERO_PJ = { cols: ['#3a86ff', '#dbeafe'], hat: 'none', belt: false };
const WORKER_LAB = { cols: ['#f8fafc', '#f8fafc'], vest: '#e2e8f0', hat: 'none', belt: false };
const WORKER_CHILL = { cols: ['#ff595e', '#ffd23a'], hat: 'none', belt: false };
const C = (base, extra) => Object.assign({}, base, extra);
const walkLegs = (t, sp = 10, amp = .52) => ({ L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .65], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .65] });
const walkArms = (t, sp = 10, amp = .58) => ({ L: [.3 - Math.sin(t * sp) * amp, -.3], R: [.3 + Math.sin(t * sp) * amp, -.3] });
const handheld = (t, a = 4) => shake(t * .38, a, 1, 2);

const SHOTS = [];

// 0 — Hook: Otak manusia itu sebenarnya punya kapasitas super jenius (0.00 - 4.00)
SHOTS.push({ start: 0.0, end: 4.0, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4);
  const cam = { x: 540 + hh[0], y: 920 + hh[1], z: 1 + lt * .035, r: Math.sin(t * .7) * .008 };
  applyCam(ctx, cam, .2);
  drawSky(ctx, '#1b1f4b', '#4d3b9c', -300, 1950);
  // comic radial sunburst behind brain
  applyCam(ctx, cam, .5);
  ctx.save(); ctx.translate(540, 560); ctx.rotate(t * .25);
  for (let i = 0; i < 16; i++) {
    ctx.rotate(TAU / 16);
    path(ctx, [[0, 0], [-42, -900], [42, -900]]);
    ctx.fillStyle = 'rgba(255,225,110,.09)'; ctx.fill();
  }
  ctx.restore();
  applyCam(ctx, cam, 1);
  const popIn = backOut(clamp(lt / .45));
  drawBrainHolo(ctx, 540, 520, 1.05 * popIn, t);
  drawStick(ctx, C(HERO, {
    x: 540, y: 1210, s: 560, bob: Math.sin(t * 4) * .008,
    arms: { L: [2.2 + Math.sin(t * 5) * .12, .35], R: [2.2 - Math.sin(t * 5) * .12, .35] },
    face: { eyes: 'wide', mouth: 'grin', browUp: .8 }
  }));
  sparkle(ctx, 250, 420, 44 * (.6 + .4 * Math.sin(t * 7)), 1);
  sparkle(ctx, 840, 460, 38 * (.6 + .4 * Math.cos(t * 6)), 1);
} });

// 1 — Jam 3 pagi waktu kita lagi merem (4.00 - 8.50)
SHOTS.push({ start: 4.0, end: 8.5, tr: 'whip', draw(ctx, lt, t) {
  const wake = lt > 2.65;
  const zZoom = wake ? kf(lt, [[2.65, 1.06], [4.3, 1.65, easeIn]]) : 1 + lt * .02;
  const sh = wake && lt < 3.0 ? shake(t * 5, 14, 1, 9) : handheld(t, 3);
  const cam = { x: lerp(540, 360, clamp((lt - 2.65) / 1.4)) + sh[0], y: lerp(940, 880, clamp((lt - 2.65) / 1.4)) + sh[1], z: zZoom, r: 0 };
  applyCam(ctx, cam, 1);
  drawRoomBG(ctx, '#202b54', '#33427a', '#4a3d5c', 1130);
  drawWindowNight(ctx, 130, 310, 290, 330, t);
  drawWallClock(ctx, 790, 430, 118, 3, 0, Math.abs(Math.sin(t * 6)));
  drawBed(ctx, 540, 1080, 740, 260, '#2ec4b6');
  // hero head peeking above pillow
  ctx.save(); ctx.translate(310, 895); ctx.rotate(.15);
  circle(ctx, 0, 0, 92); fillStroke(ctx, HEAD, 7);
  if (!wake) {
    // sleeping eyes + Zzz
    line(ctx, -46, -4, -14, -4, 7, INK); line(ctx, 14, -4, 46, -4, 7, INK);
    ellipse(ctx, 0, 34, 14, 18); fillStroke(ctx, '#5a1e24', 5);
    const zp = (t * .9) % 1;
    text(ctx, 'Zzz', 70 + zp * 65, -80 - zp * 95, 42 * (1 - zp * .3), '#dbeafe', INK, 6);
  } else {
    // WIDE AWAKE GLOWING EYES
    circle(ctx, -32, -8, 25); fillStroke(ctx, '#fff', 6); circle(ctx, -32, -8, 7); ctx.fillStyle = INK; ctx.fill();
    circle(ctx, 32, -8, 25); fillStroke(ctx, '#fff', 6); circle(ctx, 32, -8, 7); ctx.fillStyle = INK; ctx.fill();
    line(ctx, -20, 38, 20, 38, 6, INK);
    burst(ctx, 0, -105, 85 * backOut(clamp((lt - 2.65) / .25)), 11, '#ffd23a');
  }
  ctx.restore();
} });

// 2 — Para pekerja di dalam kepalamu berubah jadi ilmuwan NASA (8.50 - 13.80)
SHOTS.push({ start: 8.5, end: 13.8, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4);
  const cam = { x: 540 + hh[0], y: 920 + hh[1], z: 1 + lt * .025, r: Math.sin(t * .8) * .005 };
  applyCam(ctx, cam, 1);
  drawLabBG(ctx, t);
  // 4 mini scientist stick-figures sprinting & gesturing
  const workers = [
    { x: lerp(-60, 260, easeOut(clamp(lt / 1.1))), y: 1120, s: 370, flip: 1, ph: 0 },
    { x: lerp(1140, 810, easeOut(clamp((lt - .2) / 1.1))), y: 1120, s: 370, flip: -1, ph: 1.5 },
    { x: 540 + Math.sin(t * 2.5) * 35, y: 1150, s: 430, flip: 1, ph: 2.8 }
  ];
  workers.forEach((w, idx) => {
    const running = lt < 1.3;
    drawStick(ctx, C(WORKER_LAB, {
      x: w.x, y: w.y, s: w.s, flip: w.flip, bob: Math.abs(Math.sin(t * 8 + w.ph)) * -.015,
      legs: running ? walkLegs(t + w.ph, 12) : POSE.idle.legs,
      arms: idx === 2 ? { L: [2.2, .3], R: [2.1, .2] } : walkArms(t + w.ph, 10),
      face: { eyes: 'normal', mouth: 'grin', browUp: .5 }
    }));
    drawGlasses(ctx, w.x, w.y - .77 * w.s, w.s, false);
  });
  // floating NASA badge pop
  const bp = backOut(clamp((lt - 1.6) / .35));
  if (bp > 0) {
    ctx.save(); ctx.translate(540, 520); ctx.scale(bp, bp);
    circle(ctx, 0, 0, 128); fillStroke(ctx, '#1b3a8a', 8);
    text(ctx, 'NASA', 0, -4, 58, '#fff', INK, 6, 'Poppins', 700);
    text(ctx, 'MODE: ON', 0, 46, 22, '#ffd23a', INK, 0, 'Poppins', 700);
    ctx.restore();
  }
} });

// 3 — Rencana bisnis 10 tahun & solusi semua masalah hidup (13.80 - 18.60)
SHOTS.push({ start: 13.8, end: 18.6, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 920 + hh[1], z: 1.02 + lt * .02, r: 0 };
  applyCam(ctx, cam, 1);
  drawLabBG(ctx, t);
  drawWhiteboard(ctx, 130, 340, 820, 520, clamp(lt / 3.4), t);
  // scientist pointing at whiteboard
  const sx = 230 + Math.sin(t * 2) * 18;
  drawStick(ctx, C(WORKER_LAB, {
    x: sx, y: 1170, s: 410, flip: 1,
    arms: { L: [.4, -.2], R: [2.35 + Math.sin(t * 9) * .15, .1] },
    face: { eyes: 'wide', mouth: 'grin', look: [.5, -.4] }
  }));
  drawGlasses(ctx, sx, 1170 - .77 * 410, 410, false);
  // second scientist cheering on right
  drawStick(ctx, C(WORKER_LAB, {
    x: 860, y: 1170, s: 390, flip: -1, bob: Math.abs(Math.sin(t * 7)) * -.02,
    arms: POSE.handsUp.arms,
    face: { eyes: 'happy', mouth: 'grin' }
  }));
  drawGlasses(ctx, 860, 1170 - .77 * 390, 390, false);
} });

// 4 — Hafal lirik lagu iklan tahun 2000-an akurasi 100% (18.60 - 23.10)
SHOTS.push({ start: 18.6, end: 23.1, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4);
  const cam = { x: 540 + hh[0], y: 920 + hh[1], z: 1 + lt * .03, r: Math.sin(t * .9) * .006 };
  applyCam(ctx, cam, 1);
  drawLabBG(ctx, t);
  // spinning retro CD
  const cdScale = backOut(clamp(lt / .4));
  ctx.save(); ctx.translate(360, 560); ctx.scale(cdScale, cdScale);
  drawCD(ctx, 0, 0, 145, t);
  ctx.restore();
  text(ctx, 'IKLAN 2000-AN', 360, 748, 32, '#1c2b59', '#fff', 6, 'Poppins', 700);
  // 100% accuracy circular gauge on right
  const pct = clamp(lt / 2.8);
  const gx = 740, gy = 560, gr = 122;
  circle(ctx, gx, gy, gr); fillStroke(ctx, '#ffffff', 8);
  ctx.beginPath(); ctx.arc(gx, gy, gr - 16, -Math.PI / 2, -Math.PI / 2 + pct * TAU);
  ctx.lineWidth = 22; ctx.strokeStyle = '#2ec4b6'; ctx.lineCap = 'round'; ctx.stroke();
  text(ctx, `${Math.round(pct * 100)}%`, gx, gy + 4, 54, '#1c2b59', INK, 0, 'Poppins', 700);
  if (pct >= .99) sparkle(ctx, gx + 95, gy - 95, 52, 1);
  // proud scientist below
  drawStick(ctx, C(WORKER_LAB, {
    x: 540, y: 1185, s: 440, bob: Math.sin(t * 5) * .008,
    arms: { L: [2.1, .3], R: [2.1, .3] },
    face: { eyes: 'happy', mouth: 'grin', blush: true }
  }));
  drawGlasses(ctx, 540, 1185 - .77 * 440, 440, false);
} });

// 5 — Tidur dengan senyum bangga, yakin besok bantai ujian (23.10 - 28.00)
SHOTS.push({ start: 23.1, end: 28.0, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 920 + hh[1], z: 1.02 + lt * .02, r: 0 };
  applyCam(ctx, cam, 1);
  drawRoomBG(ctx, '#202b54', '#33427a', '#4a3d5c', 1130);
  drawWindowNight(ctx, 130, 310, 290, 330, t);
  drawBed(ctx, 540, 1080, 740, 260, '#2ec4b6');
  // proud sleeping hero head + dream bubble with A+
  ctx.save(); ctx.translate(310, 895); ctx.rotate(.1);
  circle(ctx, 0, 0, 92); fillStroke(ctx, HEAD, 7);
  // happy closed eyes + huge proud smile
  ctx.beginPath(); ctx.arc(-32, -2, 18, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.arc(32, -2, 18, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 18, 34, .25, Math.PI - .25); ctx.stroke();
  ellipse(ctx, -50, 22, 16, 10); ellipse(ctx, 50, 22, 16, 10); ctx.fillStyle = 'rgba(255,110,120,.38)'; ctx.fill();
  ctx.restore();
  // dream cloud with A+
  const dp = backOut(clamp((lt - .5) / .5));
  if (dp > 0) {
    circle(ctx, 455, 740, 18 * dp); fillStroke(ctx, '#fff', 5);
    circle(ctx, 510, 680, 26 * dp); fillStroke(ctx, '#fff', 5);
    ctx.save(); ctx.translate(700, 520 + Math.sin(t * 2.5) * 10); ctx.scale(dp, dp);
    drawCloud(ctx, 0, 20, 155, 7);
    text(ctx, 'NILAI: A+', 0, -5, 48, '#2a9d8f', INK, 6, 'Poppins', 700);
    star5(ctx, -110, -70, 26, t * 2); star5(ctx, 115, -60, 22, -t * 2);
    ctx.restore();
  }
} });

// 6 — Keesokan harinya, kertas ujian dibagikan (28.00 - 31.10)
SHOTS.push({ start: 28.0, end: 31.1, tr: 'whip', draw(ctx, lt, t) {
  const landT = 1.35;
  const hit = lt > landT && lt < landT + .28;
  const sh = hit ? shake(t * 9, 15, 1, 4) : handheld(t, 3);
  const cam = { x: 540 + sh[0], y: 920 + sh[1], z: 1 + lt * .025, r: 0 };
  applyCam(ctx, cam, 1);
  drawClassroomBG(ctx, t);
  // Hero sitting behind desk
  drawStick(ctx, C(HERO, {
    x: 540, y: 1210, s: 520, bob: Math.sin(t * 3) * .005,
    arms: { L: [.65, -.5], R: [.65, -.5] },
    face: { eyes: 'smug', mouth: 'smirk', browOne: 1 }
  }));
  drawDesk(ctx, 540, 1020, 660, 220);
  // Flying exam paper landing on desk
  const fp = easeOut(clamp((lt - .65) / .7));
  const px = lerp(1240, 540, fp), py = lerp(680, 995, fp), prot = lerp(.65, -.05, fp);
  drawExamPaper(ctx, px, py, 240, 150, prot, 'title', 1);
  if (lt > landT && lt < landT + .45) {
    const a = 1 - (lt - landT) / .45;
    puff(ctx, 410, 1000, 48, lt, '#fff', 2, a);
    puff(ctx, 670, 1000, 48, lt, '#fff', 5, a);
  }
} });

// 7 — Kamu baca soal nomor 1. Gampang banget! (31.10 - 36.60)
SHOTS.push({ start: 31.1, end: 36.6, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 920 + hh[1], z: 1.06 + lt * .02, r: 0 };
  applyCam(ctx, cam, 1);
  drawClassroomBG(ctx, t);
  // Hero close-up smugly reading exam paper
  drawStick(ctx, C(HERO, {
    x: 340, y: 1290, s: 660, bob: Math.sin(t * 3.5) * .005, headTilt: -.05 + Math.sin(t * 2) * .03,
    arms: { L: [.8, -.4], R: [1.5, -.8] },
    face: { eyes: 'smug', mouth: 'grin', look: [.5, .15], browOne: 1 }
  }));
  // Giant crisp exam paper tilted on right
  drawExamPaper(ctx, 710, 740 + Math.sin(t * 2.8) * 8, 360, 460, .06, 'q1', 1);
  // Floating EASY badge
  const ep = backOut(clamp((lt - 1.6) / .4));
  if (ep > 0) {
    ctx.save(); ctx.translate(710, 445); ctx.scale(ep, ep); ctx.rotate(-.08);
    rrect(ctx, -140, -45, 280, 90, 20); fillStroke(ctx, '#ffd23a', 7);
    text(ctx, 'GAMPANG!', 0, 2, 42, '#221c22', INK, 0, 'Poppins', 700);
    ctx.restore();
    sparkle(ctx, 880, 410, 42, 1);
  }
} });

// 8 — Panggil otakmu... suasana ternyata udah berubah total! (36.60 - 43.80)
SHOTS.push({ start: 36.6, end: 43.8, tr: 'whip', draw(ctx, lt, t) {
  const inside = lt >= 3.2;
  const hh = handheld(t, inside ? 6 : 3);
  const cam = { x: 540 + hh[0], y: 920 + hh[1], z: inside ? 1 + (lt - 3.2) * .025 : 1 + lt * .08, r: 0 };
  applyCam(ctx, cam, 1);
  if (!inside) {
    drawClassroomBG(ctx, t);
    drawStick(ctx, C(HERO, {
      x: 540, y: 1260, s: 620,
      arms: { L: [.4, -.2], R: { ik: [.16, -.78], bend: 1 } },
      face: { eyes: 'normal', mouth: 'flat', look: [0, -.4], browUp: .4 }
    }));
    // pulsing signal rings around temple
    for (let k = 0; k < 3; k++) {
      const p = ((lt * 1.4 + k * .33) % 1);
      ctx.save(); ctx.globalAlpha = 1 - p;
      circle(ctx, 645, 780, 20 + p * 120);
      ctx.lineWidth = 7; ctx.strokeStyle = '#ff595e'; ctx.stroke();
      ctx.restore();
    }
    text(ctx, 'HALO OTAK?!', 540, 480, 48, '#ff595e', '#fff', 9, 'Poppins', 700);
  } else {
    // crash transition inside brain: whiteboard falling + sunset lights on!
    const ilt = lt - 3.2;
    drawPicnicBrainBG(ctx, t);
    // shattered lab board tilting & falling away
    const drop = easeIn(clamp(ilt / .9));
    if (drop < 1) {
      ctx.save(); ctx.translate(540, 560 + drop * 700); ctx.rotate(drop * .6);
      rrect(ctx, -260, -140, 520, 280, 14); fillStroke(ctx, '#ffffff', 7);
      text(ctx, 'LIBUR DULU BOS', 0, 0, 42, '#e0392f', INK, 0, 'Poppins', 700);
      ctx.restore();
    }
    // shocked question marks
    const qp = backOut(clamp((ilt - .6) / .35));
    text(ctx, '?!?!', 540, 620, 110 * qp, '#ffe14d', INK, 12, 'Poppins', 700);
  }
} });

// 9 — Gelar tikar, bakar jagung pakai buku catatan, muter dangdut koplo! (43.80 - 52.90)
SHOTS.push({ start: 43.8, end: 52.9, tr: 'cut', draw(ctx, lt, t) {
  const beat = Math.pow(Math.abs(Math.sin(t * 9.5)), 4);
  const sh = [Math.sin(t * 25) * beat * 10, beat * 12];
  const cam = { x: 540 + sh[0], y: 930 + sh[1], z: 1 + beat * .025, r: Math.sin(t * 4.5) * .012 };
  applyCam(ctx, cam, 1);
  drawPicnicBrainBG(ctx, t);
  // woven picnic mat (tikar)
  drawTikar(ctx, 480, 1140, 740, 195);
  // burning notebook campfire in center
  drawCampfireNotes(ctx, 470, 1085, 1.05, t);
  // worker 1 (left) roasting corn with sunglasses + beach hat
  drawStick(ctx, C(WORKER_CHILL, {
    x: 250, y: 1120, s: 380, flip: 1, bob: beat * -.035,
    arms: { L: [.6, -.2], R: [1.35 + Math.sin(t * 6) * .12, -.3] },
    face: { eyes: 'happy', mouth: 'grin' }
  }));
  drawGlasses(ctx, 250, 1120 - .77 * 380, 380, true);
  drawBeachHat(ctx, 250, 1120 - .79 * 380, 380);
  drawCornStick(ctx, 372, 955 + Math.sin(t * 6) * 8, 1.0, .6);
  // worker 2 (middle-right) dancing koplo with hands up
  drawStick(ctx, C(WORKER_CHILL, {
    x: 660, y: 1100, s: 370, flip: -1, bob: beat * -.045, lean: Math.sin(t * 9.5) * .09,
    arms: { L: [2.2 + Math.sin(t * 9.5) * .4, .3], R: [2.2 - Math.sin(t * 9.5) * .4, .3] },
    legs: walkLegs(t, 9.5, .28),
    face: { eyes: 'happy', mouth: 'grin' }
  }));
  drawGlasses(ctx, 660, 1100 - .77 * 370, 370, true);
  // giant vibrating speaker on far right
  drawSpeaker(ctx, 880, 1110, 1.05, t);
  // floating music notes & KOPLO banner
  const notes = ['♪', '♫', '♬'];
  for (let i = 0; i < 4; i++) {
    const p = (t * .8 + i * .25) % 1;
    text(ctx, notes[i % 3], 820 - p * 280, 820 - p * 340 + Math.sin(t * 8 + i) * 20, 54, '#ffe14d', INK, 7);
  }
  text(ctx, 'KOPLO MAX!', 540, 480 + beat * -12, 62, '#ffe14d', INK, 10, 'Poppins', 700);
} });

// 10 — Satu pekerja nyengir sambil nekan tombol darurat BLANK (52.90 - 57.10)
SHOTS.push({ start: 52.9, end: 57.1, tr: 'whip', draw(ctx, lt, t) {
  const pressT = 2.05;
  const pressed = easeOut(clamp((lt - pressT) / .18));
  const hit = lt > pressT && lt < pressT + .35;
  const sh = hit ? shake(t * 12, 22, 1, 7) : handheld(t, 4);
  const cam = { x: 540 + sh[0], y: 920 + sh[1], z: 1.04 + lt * .03, r: 0 };
  applyCam(ctx, cam, 1);
  drawPicnicBrainBG(ctx, t);
  // grinning brain worker with sunglasses pressing the button
  const handY = lerp(-.68, -.36, pressed);
  drawStick(ctx, C(WORKER_CHILL, {
    x: 340, y: 1210, s: 520, flip: 1, headTilt: .05,
    arms: { L: [.8, -1.6], R: { ik: [.52, handY], bend: 1 } },
    face: { eyes: 'smug', mouth: 'grin' }
  }));
  drawGlasses(ctx, 340, 1210 - .77 * 520, 520, true);
  // big red BLANK button
  drawBlankButton(ctx, 690, 1050, 1.05, pressed);
  // comic yellow burst + flash on press
  if (hit) {
    const bp = 1 - (lt - pressT) / .35;
    burst(ctx, 690, 960, 210 * (1.2 - bp * .4), 13, '#ffe14d');
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = `rgba(255,255,255,${bp * .55})`; ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }
} });

// 11 — Bengong menatap kertas kosong, pasrah nulis huruf C untuk semua esai (57.10 - 64.80)
SHOTS.push({ start: 57.1, end: 64.8, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 2.5);
  const cam = { x: 540 + hh[0], y: 920 + hh[1], z: lerp(1.08, .98, clamp(lt / 6.5)), r: 0 };
  applyCam(ctx, cam, 1);
  drawClassroomBG(ctx, t);
  // Hero staring blankly with tiny pupils + sweat drop
  drawStick(ctx, C(HERO, {
    x: 330, y: 1240, s: 560,
    arms: { L: [.35, -.1], R: [.95, -.55] },
    face: { eyes: 'wide', pupil: .22, mouth: 'o', browUp: .3 }
  }));
  // dripping cartoon sweat
  const swp = (lt * .9) % 1;
  sweat(ctx, 435, 765 + swp * 75, 22, 1 - swp * .7);
  // gentle empty wind line drifting across top
  const wx = ((lt * 260) % 1400) - 200;
  ctx.beginPath(); ctx.moveTo(wx, 430); ctx.quadraticCurveTo(wx + 90, 405, wx + 170, 430);
  ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineCap = 'round'; ctx.stroke();
  // Essay sheet filling up with giant red C's starting around lt=2.6
  const cProg = clamp((lt - 2.6) / 3.2);
  drawExamPaper(ctx, 730, 770, 340, 440, .04, 'essay_c', cProg);
  if (lt > 5.4) {
    const bp = backOut(clamp((lt - 5.4) / .4));
    ctx.save(); ctx.translate(540, 430); ctx.scale(bp, bp);
    rrect(ctx, -235, -48, 470, 96, 20); fillStroke(ctx, '#e0392f', 7);
    text(ctx, 'ESAI = AUTO C', 0, 2, 46, '#fff', INK, 0, 'Poppins', 700);
    ctx.restore();
  }
} });
