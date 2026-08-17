/* global */
// ============================================================
// CiteFlow Email System — shared tokens + builders
// Real table-based HTML, render-ready for React Email port.
// ============================================================

window.CFE = (function(){

  // ---------- Tokens -----------------------------------------
  const T = {
    light: {
      bg: '#F4F4F4',
      surface: '#FFFFFF',
      surfaceAlt: '#F8F8F8',
      surfaceTint: '#F5F5F5',
      border: '#E5E5E5',
      borderStrong: '#D4D4D4',
      text: '#0F0F10',
      textMuted: '#6B6B6B',
      textFaint: '#949494',
      accent: '#3CFFD0',
      accentInk: '#0F0F10',
      accentTint: 'rgba(60,255,208,0.12)',
      destructive: '#FF5D5D',
      destructiveTint: 'rgba(255,93,93,0.10)',
      warning: '#B97B00',
      warningTint: 'rgba(255,176,32,0.14)',
      success: '#0A7D5B',
      successTint: 'rgba(60,255,208,0.18)',
      divider: '#EDEDED',
      codeBg: '#F5F5F5',
    },
    dark: {
      bg: '#07070A',
      surface: '#131313',
      surfaceAlt: '#161617',
      surfaceTint: '#1A1A1A',
      border: '#1F1F1F',
      borderStrong: '#2A2A2A',
      text: '#FFFFFF',
      textMuted: '#949494',
      textFaint: '#6B6B6B',
      accent: '#3CFFD0',
      accentInk: '#0F0F10',
      accentTint: 'rgba(60,255,208,0.08)',
      destructive: '#FF5D5D',
      destructiveTint: 'rgba(255,93,93,0.10)',
      warning: '#FFB020',
      warningTint: 'rgba(255,176,32,0.10)',
      success: '#3CFFD0',
      successTint: 'rgba(60,255,208,0.10)',
      divider: '#1A1A1A',
      codeBg: '#1A1A1A',
    }
  };

  const font = `-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif`;
  const mono = `"SF Mono", Menlo, Consolas, "Liberation Mono", monospace`;

  // ---------- Small helpers ----------------------------------
  function logo(color) {
    // Inline SVG wordmark — 140x32
    return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 96" width="140" height="32" style="display:block">
  <rect x="8" y="8" width="80" height="80" rx="18" fill="#3CFFD0"/>
  <path d="M38 34 Q52 22 62 30 Q52 36 48 48 Q44 40 38 34 Z" fill="#0F0F10"/>
  <circle cx="52" cy="58" r="14" fill="none" stroke="#0F0F10" stroke-width="5"/>
  <text x="108" y="62" font-family="Arial Black, Impact, sans-serif" font-size="40" font-weight="900" fill="${color}" letter-spacing="-0.5">CITEFLOW</text>
</svg>`;
  }

  function mark(size = 22) {
    return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}" style="display:block">
  <rect width="64" height="64" rx="14" fill="#3CFFD0"/>
  <path d="M20 22 Q32 12 42 20 Q32 26 28 38 Q24 30 20 22 Z" fill="#0F0F10"/>
  <circle cx="32" cy="40" r="12" fill="none" stroke="#0F0F10" stroke-width="4.5"/>
</svg>`;
  }

  // ---------- Building blocks --------------------------------
  function shell({ mode, width, preheader = '', content }) {
    const t = T[mode];
    const w = width;
    return `
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="${mode === 'dark' ? 'dark' : 'light'}">
<title>CiteFlow</title>
<style>
  body { margin:0; padding:0; background:${t.bg}; }
  table { border-collapse:collapse; }
  img { border:0; display:block; }
  a { color:${t.text}; }
  .mono { font-family:${mono}; }
  @media (max-width:${w+40}px) {
    .container { width:100% !important; }
    .pad { padding-left:20px !important; padding-right:20px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:${t.bg};font-family:${font};color:${t.text};-webkit-font-smoothing:antialiased;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${preheader}</div>
<center style="width:100%;background:${t.bg};padding:24px 16px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="${w}" class="container" style="width:${w}px;max-width:100%;background:${t.surface};border:1px solid ${t.border};">
  <!-- Header -->
  <tr><td class="pad" style="padding:28px 36px 24px 36px;border-bottom:1px solid ${t.border};">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
      <tr>
        <td align="left" style="vertical-align:middle;">${logo(t.text)}</td>
        <td align="right" style="vertical-align:middle;font-family:${mono};font-size:10px;color:${t.textFaint};letter-spacing:1.6px;text-transform:uppercase;">
          AI&nbsp;VISIBILITY,<br>MEASURED.
        </td>
      </tr>
    </table>
  </td></tr>
  <!-- Mint divider -->
  <tr><td style="height:2px;background:${t.accent};line-height:2px;font-size:0;">&nbsp;</td></tr>
  <!-- Body -->
  ${content}
  <!-- Footer -->
  ${footer(t, w)}
</table>
</center>
</body>
</html>`;
  }

  function footer(t, w) {
    return `
<tr><td class="pad" style="padding:24px 36px 28px 36px;border-top:1px solid ${t.border};background:${t.surfaceAlt};">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
    <tr>
      <td style="vertical-align:top;">${mark(22)}</td>
      <td style="padding-left:10px;vertical-align:middle;font-family:${font};font-size:12px;color:${t.textMuted};line-height:1.5;">
        <strong style="color:${t.text};">CiteFlow</strong> &nbsp;·&nbsp; AI visibility, measured.
      </td>
    </tr>
  </table>
  <p style="margin:14px 0 0;font-family:${mono};font-size:10px;letter-spacing:1.4px;text-transform:uppercase;color:${t.textFaint};line-height:1.7;">
    CiteFlow Inc. · 2261 Market St #4420 · San Francisco, CA 94114<br>
    <a href="#" style="color:${t.textMuted};text-decoration:underline;">View in browser</a>
    &nbsp;·&nbsp;
    <a href="#" style="color:${t.textMuted};text-decoration:underline;">Privacy</a>
    &nbsp;·&nbsp;
    <a href="#" style="color:${t.textMuted};text-decoration:underline;">Terms</a>
    <span class="unsub"></span>
  </p>
</td></tr>`;
  }

  // Inject unsub link only when required
  function withUnsub(html) {
    return html.replace('<span class="unsub"></span>', '&nbsp;·&nbsp;<a href="#" style="color:#949494;text-decoration:underline;">Unsubscribe</a>');
  }

  function body({ mode, kicker, title, lede, children }) {
    const t = T[mode];
    return `
<tr><td class="pad" style="padding:40px 36px 36px 36px;">
  ${kicker ? `<p style="margin:0 0 14px;font-family:${mono};font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:${t.accent === '#3CFFD0' && mode==='light' ? '#0A7D5B' : t.accent};font-weight:700;">${kicker}</p>` : ''}
  ${title ? `<h1 style="margin:0 0 ${lede?'14px':'24px'};font-family:${font};font-size:32px;line-height:1.1;letter-spacing:-0.8px;font-weight:800;color:${t.text};">${title}</h1>` : ''}
  ${lede ? `<p style="margin:0 0 28px;font-family:${font};font-size:16px;line-height:1.55;color:${t.textMuted};">${lede}</p>` : ''}
  ${children}
</td></tr>`;
  }

  function primaryBtn({ mode, label, href='#', dest }) {
    const t = T[mode];
    const bg = dest ? t.destructive : t.accent;
    const color = dest ? '#FFFFFF' : t.accentInk;
    return `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 28px;">
  <tr><td bgcolor="${bg}" style="border-radius:8px;">
    <a href="${href}" style="display:inline-block;padding:15px 30px;font-family:${font};font-size:15px;font-weight:700;letter-spacing:0.2px;color:${color};text-decoration:none;border-radius:8px;">
      ${label}
    </a>
  </td></tr>
</table>`;
  }

  function secondaryBtn({ mode, label, href='#' }) {
    const t = T[mode];
    return `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="display:inline-block;margin:0 8px 8px 0;">
  <tr><td style="border-radius:8px;border:1px solid ${t.accent};">
    <a href="${href}" style="display:inline-block;padding:13px 22px;font-family:${font};font-size:14px;font-weight:600;color:${mode==='light'?'#0A7D5B':t.accent};text-decoration:none;border-radius:8px;">
      ${label}
    </a>
  </td></tr>
</table>`;
  }

  function alertBanner({ mode, variant='info', title, body }) {
    const t = T[mode];
    let accent, tint, icon;
    if (variant === 'warning') {
      accent = t.warning; tint = t.warningTint; icon = '!';
    } else if (variant === 'destructive') {
      accent = t.destructive; tint = t.destructiveTint; icon = '✕';
    } else if (variant === 'success') {
      accent = mode==='light'?'#0A7D5B':t.accent; tint = t.successTint; icon = '✓';
    } else {
      accent = mode==='light'?'#0A7D5B':t.accent; tint = t.accentTint; icon = 'i';
    }
    return `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 24px;background:${tint};border:1px solid ${accent};border-radius:10px;">
  <tr>
    <td style="padding:14px 16px;vertical-align:top;width:32px;">
      <div style="width:22px;height:22px;border-radius:50%;background:${accent};color:${variant==='warning'?'#0F0F10':'#FFFFFF'};font-family:${font};font-size:13px;font-weight:800;text-align:center;line-height:22px;">${icon}</div>
    </td>
    <td style="padding:14px 16px 14px 0;font-family:${font};">
      <div style="font-size:14px;font-weight:700;color:${t.text};margin-bottom:4px;">${title}</div>
      <div style="font-size:13px;line-height:1.55;color:${t.textMuted};">${body}</div>
    </td>
  </tr>
</table>`;
  }

  function otpBlock({ mode, code='482917', expiry='10 minutes' }) {
    const t = T[mode];
    return `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 14px;">
  <tr><td align="center" style="background:${t.codeBg};border:1px solid ${t.border};border-radius:14px;padding:28px 20px;">
    <div style="font-family:${mono};font-size:34px;font-weight:700;letter-spacing:10px;color:${t.text};line-height:1;">
      ${code}
    </div>
  </td></tr>
</table>
<p class="mono" style="margin:0 0 28px;font-family:${mono};font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:${t.textFaint};">
  Code expires in ${expiry}
</p>`;
  }

  function infoRow({ mode, rows }) {
    const t = T[mode];
    return `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 28px;border:1px solid ${t.border};border-radius:12px;overflow:hidden;">
  ${rows.map((r, i) => `
  <tr>
    <td style="padding:14px 18px;font-family:${mono};font-size:10px;letter-spacing:1.6px;text-transform:uppercase;color:${t.textFaint};border-top:${i===0?'none':`1px solid ${t.divider}`};width:40%;">
      ${r.label}
    </td>
    <td style="padding:14px 18px;font-family:${font};font-size:14px;font-weight:600;color:${t.text};border-top:${i===0?'none':`1px solid ${t.divider}`};text-align:right;">
      ${r.value}
    </td>
  </tr>`).join('')}
</table>`;
  }

  function scoreCard({ mode, score=72, band='Strong', url='acme.com/pricing', date='Apr 22, 2026', tier='Premium' }) {
    const t = T[mode];
    let scoreColor, bandLabel;
    if (score >= 90) { scoreColor = t.accent; bandLabel = 'EXCEPTIONAL'; }
    else if (score >= 70) { scoreColor = mode==='light'?'#0A7D5B':t.accent; bandLabel = 'STRONG'; }
    else if (score >= 40) { scoreColor = t.warning; bandLabel = 'DEVELOPING'; }
    else { scoreColor = t.destructive; bandLabel = 'NEEDS WORK'; }

    // Donut via SVG with dasharray
    const circumference = 2 * Math.PI * 70;
    const offset = circumference - (score/100) * circumference;
    const donut = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180" style="display:block;margin:0 auto;">
  <circle cx="90" cy="90" r="70" fill="none" stroke="${t.border}" stroke-width="14"/>
  <circle cx="90" cy="90" r="70" fill="none" stroke="${scoreColor}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}" transform="rotate(-90 90 90)"/>
  <text x="90" y="94" text-anchor="middle" font-family="Arial Black, Impact, sans-serif" font-size="48" font-weight="900" fill="${t.text}">${score}</text>
  <text x="90" y="116" text-anchor="middle" font-family="${mono}" font-size="10" letter-spacing="2" fill="${t.textMuted}">/ 100</text>
</svg>`;

    return `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 28px;background:${t.surfaceAlt};border:1px solid ${t.border};border-radius:16px;">
  <tr><td align="center" style="padding:36px 20px 20px;">
    ${donut}
    <p style="margin:18px 0 0;font-family:${mono};font-size:11px;letter-spacing:2px;text-transform:uppercase;font-weight:700;color:${scoreColor};">
      ${bandLabel}
    </p>
  </td></tr>
  <tr><td style="padding:0 24px 24px;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-top:1px solid ${t.divider};">
      <tr>
        <td style="padding:14px 0;width:33%;">
          <div style="font-family:${mono};font-size:9px;letter-spacing:1.6px;text-transform:uppercase;color:${t.textFaint};">URL</div>
          <div style="font-family:${font};font-size:13px;font-weight:600;color:${t.text};margin-top:3px;word-break:break-all;">${url}</div>
        </td>
        <td style="padding:14px 0 14px 16px;width:33%;border-left:1px solid ${t.divider};">
          <div style="font-family:${mono};font-size:9px;letter-spacing:1.6px;text-transform:uppercase;color:${t.textFaint};">SCANNED</div>
          <div style="font-family:${font};font-size:13px;font-weight:600;color:${t.text};margin-top:3px;">${date}</div>
        </td>
        <td style="padding:14px 0 14px 16px;width:33%;border-left:1px solid ${t.divider};">
          <div style="font-family:${mono};font-size:9px;letter-spacing:1.6px;text-transform:uppercase;color:${t.textFaint};">TIER</div>
          <div style="font-family:${font};font-size:13px;font-weight:600;color:${t.text};margin-top:3px;">${tier}</div>
        </td>
      </tr>
    </table>
  </td></tr>
</table>`;
  }

  function subScores({ mode, scores }) {
    const t = T[mode];
    return `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 28px;">
  ${scores.map((s, i) => {
    const color = s.value >= 70 ? (mode==='light'?'#0A7D5B':t.accent) : s.value >= 40 ? t.warning : t.destructive;
    return `
  <tr><td style="padding:${i===0?'0':'14px'} 0 0;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
      <tr>
        <td style="font-family:${font};font-size:13px;font-weight:600;color:${t.text};">${s.label}</td>
        <td align="right" style="font-family:${mono};font-size:13px;font-weight:700;color:${color};">${s.value}<span style="color:${t.textFaint};font-weight:400;">/100</span></td>
      </tr>
      <tr><td colspan="2" style="padding-top:8px;">
        <div style="height:6px;background:${t.border};border-radius:3px;position:relative;overflow:hidden;">
          <div style="width:${s.value}%;height:6px;background:${color};border-radius:3px;"></div>
        </div>
      </td></tr>
    </table>
  </td></tr>`;
  }).join('')}
</table>`;
  }

  function divider(mode, margin='24px 0') {
    const t = T[mode];
    return `<div style="height:1px;background:${t.border};margin:${margin};line-height:1px;font-size:0;">&nbsp;</div>`;
  }

  function securityNote({ mode, text }) {
    const t = T[mode];
    return `<p style="margin:0 0 14px;padding:14px 16px;background:${t.surfaceTint};border-left:3px solid ${t.border};font-family:${mono};font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:${t.textMuted};line-height:1.6;">${text}</p>`;
  }

  function plainLink({ mode, url }) {
    const t = T[mode];
    return `<p style="margin:0 0 24px;font-family:${font};font-size:13px;color:${t.textMuted};line-height:1.55;">
  Or copy this link into your browser:<br>
  <span style="font-family:${mono};font-size:12px;color:${t.text};word-break:break-all;">${url}</span>
</p>`;
  }

  function signature(mode) {
    const t = T[mode];
    return `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:28px 0 0;">
  <tr>
    <td style="vertical-align:middle;">${mark(18)}</td>
    <td style="padding-left:8px;font-family:${font};font-size:13px;color:${t.textMuted};">
      — The CiteFlow Team
    </td>
  </tr>
</table>`;
  }

  function teaserList({ mode, items }) {
    const t = T[mode];
    return `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 28px;">
  <tr><td style="padding:0 0 10px;font-family:${mono};font-size:10px;letter-spacing:1.8px;text-transform:uppercase;color:${t.textFaint};font-weight:700;">TOP FINDINGS</td></tr>
  ${items.map((it, i) => {
    const dotColor = it.tone === 'warn' ? t.warning : it.tone === 'bad' ? t.destructive : (mode==='light'?'#0A7D5B':t.accent);
    return `
  <tr><td style="padding:10px 0;border-top:1px solid ${t.divider};font-family:${font};font-size:14px;color:${t.text};">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td style="width:8px;padding-right:12px;vertical-align:top;padding-top:6px;">
          <div style="width:8px;height:8px;border-radius:50%;background:${dotColor};"></div>
        </td>
        <td style="font-size:14px;line-height:1.5;color:${t.text};">${it.text}</td>
      </tr>
    </table>
  </td></tr>`;
  }).join('')}
</table>`;
  }

  // ---------- Public API -------------------------------------
  return { T, font, mono, logo, mark, shell, body, primaryBtn, secondaryBtn, alertBanner, otpBlock, infoRow, scoreCard, subScores, divider, securityNote, plainLink, signature, teaserList, withUnsub };
})();
