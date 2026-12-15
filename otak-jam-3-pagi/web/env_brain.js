// ---------- custom cartoon environments & props: Otak Jam 3 Pagi ----------

function drawRoomBG(ctx, wallTop, wallBot, floorCol, floorY) {
  const g = ctx.createLinearGradient(0, -300, 0, floorY);
  g.addColorStop(0, wallTop); g.addColorStop(1, wallBot);
  ctx.fillStyle = g; ctx.fillRect(-1500, -1000, 4080, floorY + 1000);
  // baseboard
  ctx.fillStyle = mix(wallBot, '#221c22', .22);
  ctx.fillRect(-1500, floorY - 26, 4080, 26);
  line(ctx, -1500, floorY - 26, 2580, floorY - 26, 5, INK);
  // floor
  ctx.fillStyle = floorCol;
  ctx.fillRect(-1500, floorY, 4080, 1500);
  line(ctx, -1500, floorY, 2580, floorY, 6, INK);
}

function drawWindowNight(ctx, x, y, w, h, t) {
  ctx.save();
  rrect(ctx, x, y, w, h, 14);
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#101938'); g.addColorStop(1, '#263975');
  fillStroke(ctx, g, 8);
  ctx.save(); rrect(ctx, x, y, w, h, 14); ctx.clip();
  // stars
  const R = rng(42);
  for (let i = 0; i < 14; i++) {
    const sx = x + 20 + R() * (w - 40), sy = y + 20 + R() * (h - 50);
    const tw = .5 + .5 * Math.sin(t * 3 + i * 1.7);
    circle(ctx, sx, sy, 3 + tw * 2.5); ctx.fillStyle = `rgba(255,248,196,${.5 + .5 * tw})`; ctx.fill();
  }
  // crescent moon
  const mx = x + w * .72, my = y + h * .3;
  circle(ctx, mx, my, 36); ctx.fillStyle = '#ffe98a'; ctx.fill();
  circle(ctx, mx + 14, my - 8, 32); ctx.fillStyle = '#182552'; ctx.fill();
  ctx.restore();
  // mullions
  line(ctx, x + w / 2, y, x + w / 2, y + h, 7, INK);
  line(ctx, x, y + h / 2, x + w, y + h / 2, 7, INK);
  rrect(ctx, x, y, w, h, 14); fillStroke(ctx, null, 8);
  // windowsill
  rrect(ctx, x - 16, y + h - 4, w + 32, 22, 8); fillStroke(ctx, '#e8dcc8', 6);
  ctx.restore();
}

function drawWallClock(ctx, x, y, r, hour, min, pulse = 0) {
  ctx.save();
  ctx.translate(x, y);
  const sc = 1 + pulse * .08;
  ctx.scale(sc, sc);
  // outer rim
  circle(ctx, 0, 0, r); fillStroke(ctx, '#ff595e', 8);
  circle(ctx, 0, 0, r * .84); fillStroke(ctx, '#fffdf7', 5);
  // hour ticks
  for (let i = 0; i < 12; i++) {
    const a = i * TAU / 12 - Math.PI / 2;
    const len = i % 3 === 0 ? r * .18 : r * .1;
    line(ctx, Math.cos(a) * (r * .74 - len), Math.sin(a) * (r * .74 - len),
         Math.cos(a) * r * .74, Math.sin(a) * r * .74, i % 3 === 0 ? 6 : 3.5, INK);
  }
  // hands
  const ha = ((hour % 12) + min / 60) * TAU / 12 - Math.PI / 2;
  const ma = (min / 60) * TAU - Math.PI / 2;
  line(ctx, 0, 0, Math.cos(ha) * r * .44, Math.sin(ha) * r * .44, 9, INK);
  line(ctx, 0, 0, Math.cos(ma) * r * .64, Math.sin(ma) * r * .64, 6, '#e0392f');
  circle(ctx, 0, 0, 9); fillStroke(ctx, '#ffd23a', 4);
  // digital pill below clock
  rrect(ctx, -78, r + 14, 156, 48, 14); fillStroke(ctx, '#1b1d2e', 5);
  text(ctx, '03:00', 0, r + 39, 32, '#5effa8', INK, 0, 'Poppins', 700);
  ctx.restore();
}

function drawBed(ctx, x, y, w, h, blanketCol = '#2ec4b6') {
  ctx.save();
  // headboard
  rrect(ctx, x - w * .52, y - h * 1.15, 34, h * 1.65, 10); fillStroke(ctx, '#8b5a3c', 7);
  // footboard
  rrect(ctx, x + w * .48, y - h * .55, 30, h * 1.05, 10); fillStroke(ctx, '#8b5a3c', 7);
  // mattress
  rrect(ctx, x - w * .5, y - h * .4, w, h * .6, 16); fillStroke(ctx, '#f7f3eb', 7);
  // pillow
  rrect(ctx, x - w * .45, y - h * .72, w * .26, h * .38, 22); fillStroke(ctx, '#fff', 6);
  // blanket
  rrect(ctx, x - w * .22, y - h * .52, w * .72, h * .72, 22); fillStroke(ctx, blanketCol, 7);
  // blanket fold
  rrect(ctx, x - w * .24, y - h * .54, 44, h * .74, 14); fillStroke(ctx, '#cbf3f0', 6);
  // bedframe rail
  rrect(ctx, x - w * .5, y + h * .1, w, h * .3, 10); fillStroke(ctx, '#a06a48', 7);
  ctx.restore();
}

function drawBrainHolo(ctx, x, y, s, t) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 3.2) * 12);
  ctx.scale(s, s);
  // soft aura
  const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 220);
  g.addColorStop(0, 'rgba(255,220,90,.65)');
  g.addColorStop(.55, 'rgba(130,220,255,.25)');
  g.addColorStop(1, 'rgba(130,220,255,0)');
  ctx.fillStyle = g; circle(ctx, 0, 0, 220); ctx.fill();
  // cartoon pink brain lobes
  const blobs = [[-55, -25, 58], [55, -25, 58], [-78, 22, 48], [78, 22, 48], [-25, -52, 54], [25, -52, 54], [-35, 35, 48], [35, 35, 48], [0, 8, 52]];
  ctx.beginPath(); blobs.forEach(([bx, by, br]) => { ctx.moveTo(bx + br, by); ctx.arc(bx, by, br, 0, TAU); });
  ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#ff9bb3'; ctx.fill();
  // brain folds
  ctx.lineWidth = 6; ctx.strokeStyle = '#c45b78'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(-40, -15, 24, .3, 2.7); ctx.stroke();
  ctx.beginPath(); ctx.arc(42, -10, 24, .5, 2.9); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 25, 22, 3.4, 5.9); ctx.stroke();
  // orbiting symbols
  const syms = ['E=mc²', 'IQ 999', 'π', '∑'];
  syms.forEach((sym, i) => {
    const a = t * 1.1 + i * TAU / syms.length;
    const ox = Math.cos(a) * 175, oy = Math.sin(a) * 115;
    text(ctx, sym, ox, oy, 34, '#ffe14d', INK, 7, 'Poppins', 700);
  });
  ctx.restore();
}

function drawLabBG(ctx, t) {
  drawRoomBG(ctx, '#dff0ff', '#b9d8f5', '#879cb3', 1120);
  // tiled wall grid
  ctx.save(); ctx.strokeStyle = 'rgba(40,80,130,.12)'; ctx.lineWidth = 3;
  for (let gx = -200; gx < 1300; gx += 120) line(ctx, gx, -100, gx, 1120, 3, 'rgba(40,80,130,.12)');
  for (let gy = 0; gy < 1120; gy += 120) line(ctx, -200, gy, 1300, gy, 3, 'rgba(40,80,130,.12)');
  ctx.restore();
  // spinning gears top corners
  for (const [gx, gy, gr, dir] of [[150, 280, 62, 1], [248, 340, 42, -1.5], [930, 290, 56, -1]]) {
    ctx.save(); ctx.translate(gx, gy); ctx.rotate(t * .7 * dir);
    for (let i = 0; i < 8; i++) {
      ctx.rotate(TAU / 8);
      rrect(ctx, -11, -gr - 14, 22, 24, 5); fillStroke(ctx, '#ffd23a', 4);
    }
    circle(ctx, 0, 0, gr); fillStroke(ctx, '#ffbe2e', 5);
    circle(ctx, 0, 0, gr * .36); fillStroke(ctx, '#dff0ff', 5);
    ctx.restore();
  }
  // top NASA BRAIN banner
  rrect(ctx, 290, 225, 500, 74, 18); fillStroke(ctx, '#1c2b59', 6);
  text(ctx, 'BRAIN LAB 03:00', 540, 264, 34, '#6cf2ff', INK, 0, 'Poppins', 700);
}

function drawWhiteboard(ctx, x, y, w, h, prog, t) {
  ctx.save();
  // stand legs
  line(ctx, x + 50, y + h, x + 20, y + h + 140, 12, '#627285');
  line(ctx, x + w - 50, y + h, x + w - 20, y + h + 140, 12, '#627285');
  // frame & board
  rrect(ctx, x, y, w, h, 16); fillStroke(ctx, '#ffffff', 8);
  rrect(ctx, x + 10, y + 10, w - 20, h - 20, 10); fillStroke(ctx, '#f9fcff', 3, '#b8cde0');
  // title
  text(ctx, 'RENCANA BISNIS 2036', x + w * .5, y + 54, 34, '#1d3557', INK, 0, 'Poppins', 700);
  // axes
  const ox = x + 65, oy = y + h - 75, cw = w - 140, ch = h - 180;
  line(ctx, ox, oy, ox + cw, oy, 6, INK);
  line(ctx, ox, oy, ox, oy - ch, 6, INK);
  // soaring chart curve
  const p = clamp(prog);
  const pts = [
    [ox, oy],
    [ox + cw * .28, oy - ch * .18],
    [ox + cw * .55, oy - ch * .42],
    [ox + cw * .82, oy - ch * .85],
    [ox + cw * .96, oy - ch * .98]
  ];
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  const maxSeg = p * (pts.length - 1);
  let rx = pts[0][0], ry = pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    if (maxSeg >= i) {
      ctx.lineTo(pts[i][0], pts[i][1]); rx = pts[i][0]; ry = pts[i][1];
    } else if (maxSeg > i - 1) {
      const f = maxSeg - (i - 1);
      rx = lerp(pts[i - 1][0], pts[i][0], f);
      ry = lerp(pts[i - 1][1], pts[i][1], f);
      ctx.lineTo(rx, ry);
    }
  }
  ctx.lineWidth = 10; ctx.strokeStyle = '#2ec4b6'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  // rocket icon at tip
  if (p > .15) {
    ctx.save(); ctx.translate(rx, ry); ctx.rotate(-.65 + Math.sin(t * 14) * .04);
    ctx.beginPath(); ctx.moveTo(0, -34); ctx.quadraticCurveTo(22, -4, 16, 26); ctx.lineTo(-16, 26); ctx.quadraticCurveTo(-22, -4, 0, -34); ctx.closePath();
    fillStroke(ctx, '#ff595e', 5);
    circle(ctx, 0, -2, 8); fillStroke(ctx, '#8fd8ff', 4);
    // flame
    ctx.beginPath(); ctx.moveTo(-9, 26); ctx.lineTo(0, 48 + Math.sin(t * 30) * 8); ctx.lineTo(9, 26); ctx.closePath();
    fillStroke(ctx, '#ffd23a', 4);
    ctx.restore();
  }
  // checklist badge
  if (p > .5) {
    const ba = easeOut(inv(.5, .8, p));
    ctx.save(); ctx.translate(x + 190, y + 150); ctx.scale(ba, ba);
    rrect(ctx, -110, -45, 220, 90, 14); fillStroke(ctx, '#fff3b0', 5);
    text(ctx, 'SOLUSI HIDUP', 0, -14, 22, '#221c22', INK, 0, 'Poppins', 700);
    text(ctx, 'SELESAI 100%', 0, 18, 22, '#2a9d8f', INK, 0, 'Poppins', 700);
    ctx.restore();
  }
  ctx.restore();
}

function drawCD(ctx, x, y, r, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * 2.5);
  circle(ctx, 0, 0, r); fillStroke(ctx, '#e2e8f0', 7);
  // rainbow wedges
  const cols = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#9b5de5'];
  cols.forEach((c, i) => {
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 4, i * .55, i * .55 + .42); ctx.closePath();
    ctx.fillStyle = c; ctx.globalAlpha = .35; ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 4, Math.PI + i * .55, Math.PI + i * .55 + .42); ctx.closePath();
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  circle(ctx, 0, 0, r * .33); fillStroke(ctx, '#cbd5e1', 5);
  circle(ctx, 0, 0, r * .16); fillStroke(ctx, '#dff0ff', 5);
  ctx.restore();
}

function drawClassroomBG(ctx, t) {
  drawRoomBG(ctx, '#fff5dc', '#f7e3b5', '#d9b07e', 1150);
  // chalkboard
  rrect(ctx, 130, 260, 820, 390, 14); fillStroke(ctx, '#8b5a3c', 8);
  rrect(ctx, 152, 282, 776, 346, 8); fillStroke(ctx, '#265c42', 5);
  text(ctx, 'UJIAN AKHIR', 540, 395, 62, '#f8fafc', INK, 0, 'Poppins', 700);
  text(ctx, 'WAKTU: 60 MENIT', 540, 480, 30, '#cfe8d5', INK, 0, 'Poppins', 700);
  // chalk tray
  rrect(ctx, 150, 636, 780, 22, 6); fillStroke(ctx, '#a66d48', 5);
}

function drawDesk(ctx, x, y, w, h) {
  ctx.save();
  // desk legs
  rrect(ctx, x - w * .44, y + 10, 24, h, 6); fillStroke(ctx, '#5c677d', 6);
  rrect(ctx, x + w * .44 - 24, y + 10, 24, h, 6); fillStroke(ctx, '#5c677d', 6);
  // tabletop
  rrect(ctx, x - w * .5, y - 24, w, 46, 12); fillStroke(ctx, '#c98a4b', 7);
  ctx.restore();
}

function drawExamPaper(ctx, x, y, w, h, rot, mode = 'title', prog = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -w / 2, -h / 2, w, h, 10); fillStroke(ctx, '#ffffff', 6);
  if (mode === 'title') {
    text(ctx, 'SOAL UJIAN', 0, -h * .28, 30, '#e0392f', INK, 0, 'Poppins', 700);
    for (let i = 0; i < 4; i++) line(ctx, -w * .34, -h * .08 + i * 36, w * .34, -h * .08 + i * 36, 6, '#94a3b8');
  } else if (mode === 'q1') {
    text(ctx, 'NO. 1 (ESAI)', 0, -h * .32, 32, '#1d3557', INK, 0, 'Poppins', 700);
    for (let i = 0; i < 5; i++) line(ctx, -w * .36, -h * .12 + i * 38, w * (i === 4 ? .1 : .36), -h * .12 + i * 38, 7, '#64748b');
  } else if (mode === 'essay_c') {
    text(ctx, 'LEMBAR ESAI', 0, -h * .34, 30, '#1d3557', INK, 0, 'Poppins', 700);
    for (let i = 0; i < 3; i++) {
      const ly = -h * .12 + i * 74;
      text(ctx, `${i + 1}.`, -w * .34, ly, 28, '#475569', INK, 0, 'Poppins', 700, 'left');
      line(ctx, -w * .2, ly + 14, w * .36, ly + 14, 5, '#cbd5e1');
      if (prog > (i + .2) / 3.2) {
        const sc = backOut(clamp((prog - (i + .2) / 3.2) * 4));
        ctx.save(); ctx.translate(20, ly - 4); ctx.scale(sc, sc);
        text(ctx, 'C', 0, 0, 56, '#e0392f', INK, 5, 'Poppins', 700);
        ctx.restore();
      }
    }
  }
  ctx.restore();
}

function drawPicnicBrainBG(ctx, t) {
  // warm chaotic dangdut party sunset inside the brain
  drawRoomBG(ctx, '#ff9f43', '#ff6b6b', '#5f27cd', 1120);
  // party bunting flags
  ctx.beginPath(); ctx.moveTo(-40, 260); ctx.quadraticCurveTo(540, 390, 1120, 260);
  ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  const fcols = ['#ffe14d', '#2ec4b6', '#ff595e', '#4cc9f0', '#9b5de5'];
  for (let i = 0; i < 9; i++) {
    const u = (i + .5) / 9;
    const fx = lerp(-40, 1120, u);
    const fy = (1 - u) * (1 - u) * 260 + 2 * (1 - u) * u * 390 + u * u * 260;
    const sway = Math.sin(t * 5 + i) * 6;
    path(ctx, [[fx - 26, fy], [fx + 26, fy], [fx + sway, fy + 64]]);
    fillStroke(ctx, fcols[i % fcols.length], 5);
  }
}

function drawTikar(ctx, x, y, w, h) {
  ctx.save(); ctx.translate(x, y);
  path(ctx, [[-w * .42, -h * .5], [w * .42, -h * .5], [w * .54, h * .5], [-w * .54, h * .5]]);
  fillStroke(ctx, '#2ec4b6', 7);
  // woven stripes
  for (let i = -3; i <= 3; i++) {
    line(ctx, i * w * .11, -h * .48, i * w * .135, h * .48, 5, 'rgba(255,230,90,.65)');
  }
  line(ctx, -w * .46, 0, w * .46, 0, 5, '#ff595e');
  ctx.restore();
}

function drawCampfireNotes(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // burning stack of notebooks
  ctx.save(); ctx.rotate(-.16); rrect(ctx, -90, -18, 130, 42, 6); fillStroke(ctx, '#fff', 5);
  text(ctx, 'CATATAN', -25, 4, 20, '#221c22', INK, 0, 'Poppins', 700); ctx.restore();
  ctx.save(); ctx.rotate(.18); rrect(ctx, -40, -14, 130, 42, 6); fillStroke(ctx, '#fef3c7', 5);
  text(ctx, 'RUMUS', 25, 8, 20, '#e0392f', INK, 0, 'Poppins', 700); ctx.restore();
  // animated flames
  const f1 = Math.sin(t * 16) * 10, f2 = Math.cos(t * 13) * 12;
  ctx.beginPath(); ctx.moveTo(-64, -8); ctx.quadraticCurveTo(-72, -88, -14 + f1, -135);
  ctx.quadraticCurveTo(18, -95, 22 + f2, -148); ctx.quadraticCurveTo(75, -80, 62, -8); ctx.closePath();
  fillStroke(ctx, '#ff6b35', 6);
  ctx.beginPath(); ctx.moveTo(-36, -8); ctx.quadraticCurveTo(-30, -64, f2 * .5, -96);
  ctx.quadraticCurveTo(36, -62, 34, -8); ctx.closePath();
  fillStroke(ctx, '#ffd23a', 4);
  ctx.restore();
}

function drawCornStick(ctx, x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  line(ctx, 0, 15, 0, 72, 6, '#8b5a3c');
  ellipse(ctx, 0, -12, 20, 42, 0); fillStroke(ctx, '#ffd23a', 5);
  // grill marks
  for (let i = -2; i <= 2; i++) line(ctx, -13, -12 + i * 13, 13, -12 + i * 13, 3, '#c97c24');
  ctx.restore();
}

function drawSpeaker(ctx, x, y, s, t) {
  const beat = Math.pow(Math.abs(Math.sin(t * 9.5)), 3);
  const sc = s * (1 + beat * .09);
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc * (1 - beat * .04));
  rrect(ctx, -95, -240, 190, 240, 20); fillStroke(ctx, '#2b2d42', 8);
  // top tweeter
  circle(ctx, 0, -172, 42); fillStroke(ctx, '#4a4e69', 6);
  circle(ctx, 0, -172, 16 + beat * 4); fillStroke(ctx, '#ffd23a', 4);
  // big bass woofer
  circle(ctx, 0, -72, 64); fillStroke(ctx, '#3a3e59', 6);
  circle(ctx, 0, -72, 26 + beat * 8); fillStroke(ctx, '#ff595e', 5);
  // sound wave arcs
  for (let k = 0; k < 2; k++) {
    const p = (t * 2.4 + k * .5) % 1;
    ctx.save(); ctx.globalAlpha = 1 - p;
    ctx.beginPath(); ctx.arc(-95, -110, 40 + p * 95, Math.PI * .7, Math.PI * 1.3);
    ctx.lineWidth = 8; ctx.strokeStyle = '#ffe14d'; ctx.lineCap = 'round'; ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function drawBlankButton(ctx, x, y, s, press = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // hazard pedestal
  path(ctx, [[-170, 80], [170, 80], [140, 0], [-140, 0]]);
  fillStroke(ctx, '#ffd23a', 8);
  // hazard stripes
  ctx.save(); path(ctx, [[-170, 80], [170, 80], [140, 0], [-140, 0]]); ctx.clip();
  ctx.fillStyle = '#221c22';
  for (let i = -3; i <= 3; i++) {
    path(ctx, [[i * 68, 0], [i * 68 + 30, 0], [i * 68 + 10, 80], [i * 68 - 20, 80]]); ctx.fill();
  }
  ctx.restore();
  path(ctx, [[-170, 80], [170, 80], [140, 0], [-140, 0]]); fillStroke(ctx, null, 8);
  // red dome button
  const py = press * 34;
  rrect(ctx, -118, -72 + py, 236, 86 - py * .5, 42); fillStroke(ctx, '#e0392f', 8);
  ellipse(ctx, -38, -48 + py, 36, 12, -.2); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
  text(ctx, 'BLANK', 0, -24 + py, 44, '#fff', INK, 7, 'Poppins', 700);
  ctx.restore();
}

function drawGlasses(ctx, x, y, s, sunglasses = false) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const col = sunglasses ? '#1b1d2e' : 'rgba(180,235,255,.45)';
  rrect(ctx, -.12, -.035, .105, .072, .018); fillStroke(ctx, col, .014);
  rrect(ctx, .015, -.035, .105, .072, .018); fillStroke(ctx, col, .014);
  line(ctx, -.015, 0, .015, 0, .014, INK);
  if (sunglasses) {
    line(ctx, -.095, -.015, -.05, .015, .009, 'rgba(255,255,255,.6)');
    line(ctx, .04, -.015, .085, .015, .009, 'rgba(255,255,255,.6)');
  }
  ctx.restore();
}

function drawBeachHat(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, -.12, .29, .058, -.05); fillStroke(ctx, '#f4d35e', .015);
  ctx.beginPath(); ctx.arc(0, -.13, .16, Math.PI, 0); ctx.closePath(); fillStroke(ctx, '#f4d35e', .015);
  rrect(ctx, -.155, -.155, .31, .035, .01); fillStroke(ctx, '#ee4266', .01);
  ctx.restore();
}
