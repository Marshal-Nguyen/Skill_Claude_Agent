/* global CFE */
// ============================================================
// CiteFlow — 17 email template builders
// Each returns full HTML for a given {mode, width} config
// ============================================================

window.CFE_EMAILS = (function(){
  const { shell, body, primaryBtn, secondaryBtn, alertBanner, otpBlock, infoRow, scoreCard, subScores, divider, securityNote, plainLink, signature, teaserList, withUnsub, mark, T, font, mono } = CFE;

  const P = (mode, kicker, title, lede, children) => body({ mode, kicker, title, lede, children });

  // 1. Email Verification
  function email_verification({ mode, width }) {
    const content = P(mode, 'WELCOME TO CITEFLOW', 'Verify your email to get started',
      'Confirm <strong>alex@acme.com</strong> so we can set up citation tracking, AI reports, and unlock your 3 free monitored URLs.',
      primaryBtn({ mode, label: 'Verify email →' }) +
      plainLink({ mode, url: 'https://app.citeflow.com/verify?t=n9x2.k4p.vT8aQz...' }) +
      securityNote({ mode, text: 'This link expires in 24 hours. If you didn\'t sign up, you can ignore this email.' }) +
      signature(mode)
    );
    return shell({ mode, width, preheader: 'One click to verify and start monitoring your first URL.', content });
  }

  // 2. Magic Link Sign-In
  function magic_link({ mode, width }) {
    const content = P(mode, 'ONE-TAP SIGN-IN', 'Sign in to CiteFlow',
      'Click below to sign in to your account. This link is single-use and tied to this device.',
      primaryBtn({ mode, label: 'Sign in to CiteFlow →' }) +
      plainLink({ mode, url: 'https://app.citeflow.com/magic?t=h2.mR9k.xP1...' }) +
      securityNote({ mode, text: 'Expires in 15 minutes. Never forward this email.' }) +
      signature(mode)
    );
    return shell({ mode, width, preheader: 'Single-use sign-in link. Expires in 15 minutes.', content });
  }

  // 3. Password Reset
  function password_reset({ mode, width }) {
    const content = P(mode, 'PASSWORD RESET', 'Reset your password',
      'We received a request to reset the password for <strong>alex@acme.com</strong>. Click below to choose a new one.',
      primaryBtn({ mode, label: 'Reset password →' }) +
      plainLink({ mode, url: 'https://app.citeflow.com/reset?t=aR.9z8m.pK2...' }) +
      securityNote({ mode, text: 'If you didn\'t request this, ignore it — your password stays the same. Link expires in 1 hour.' }) +
      signature(mode)
    );
    return shell({ mode, width, preheader: 'Reset your CiteFlow password. Link expires in 1 hour.', content });
  }

  // 4. OTP Sign-In
  function otp_signin({ mode, width }) {
    const content = P(mode, 'SIGN-IN CODE', 'Here\'s your sign-in code',
      'Enter this code on the sign-in screen to access your CiteFlow account.',
      otpBlock({ mode, code: '482 917', expiry: '10 minutes' }) +
      securityNote({ mode, text: 'Never share this code. CiteFlow staff will never ask for it.' }) +
      signature(mode)
    );
    return shell({ mode, width, preheader: 'Your 6-digit CiteFlow sign-in code.', content });
  }

  // 5. OTP Email Verification
  function otp_verification({ mode, width }) {
    const content = P(mode, 'VERIFY YOUR EMAIL', 'One code, one step to go',
      'Enter this 6-digit code in the CiteFlow verification screen to confirm <strong>alex@acme.com</strong>.',
      otpBlock({ mode, code: '308 246', expiry: '10 minutes' }) +
      securityNote({ mode, text: 'Didn\'t sign up? You can ignore this message.' }) +
      signature(mode)
    );
    return shell({ mode, width, preheader: 'Your verification code: one step to finish signing up.', content });
  }

  // 6. OTP Password Reset
  function otp_password_reset({ mode, width }) {
    const content = P(mode, 'PASSWORD RESET CODE', 'Your password reset code',
      'Enter this code on the password reset screen to continue.',
      otpBlock({ mode, code: '917 403', expiry: '10 minutes' }) +
      alertBanner({ mode, variant: 'warning', title: 'Never share this code.', body: 'Anyone with this 6-digit code can reset your CiteFlow password. If you didn\'t request a reset, ignore this email.' }) +
      signature(mode)
    );
    return shell({ mode, width, preheader: 'Password reset code inside. Never share it.', content });
  }

  // 7. Change Email Confirmation
  function change_email({ mode, width }) {
    const content = P(mode, 'EMAIL CHANGE REQUEST', 'Confirm your new email',
      'You asked to change the email on your CiteFlow account. Confirm to complete the change.',
      infoRow({ mode, rows: [
        { label: 'CURRENT EMAIL', value: 'alex@acme.com' },
        { label: 'NEW EMAIL', value: 'alex.chen@acme.io' },
        { label: 'REQUESTED', value: 'Apr 22, 2026 · 14:32 UTC' },
      ]}) +
      primaryBtn({ mode, label: 'Confirm email change →' }) +
      securityNote({ mode, text: 'If you didn\'t request this, contact support immediately. Your old email still works until you confirm.' }) +
      signature(mode)
    );
    return shell({ mode, width, preheader: 'Confirm the switch to alex.chen@acme.io.', content });
  }

  // 8. Delete Account OTP
  function delete_account({ mode, width }) {
    const t = T[mode];
    const lossList = `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 24px;background:${t.destructiveTint};border:1px solid ${t.destructive};border-radius:12px;">
  <tr><td style="padding:16px 18px;">
    <div style="font-family:${mono};font-size:10px;letter-spacing:1.6px;text-transform:uppercase;color:${t.destructive};font-weight:700;margin-bottom:10px;">YOU WILL LOSE</div>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
      ${['12 monitored URLs and their full citation history','84 AI visibility reports (all time)','All team workspaces you own (3)','Billing history & invoices'].map(x => `
      <tr><td style="padding:4px 0;font-family:${font};font-size:13px;color:${t.text};">
        <span style="color:${t.destructive};font-weight:700;">×</span>&nbsp;&nbsp;${x}
      </td></tr>`).join('')}
    </table>
  </td></tr>
</table>`;
    const content = P(mode, 'ACCOUNT DELETION', 'Confirm account deletion',
      'Enter this code on the confirmation screen to permanently delete your CiteFlow account. This cannot be undone.',
      otpBlock({ mode, code: '741 028', expiry: '10 minutes' }) +
      alertBanner({ mode, variant: 'destructive', title: 'This cannot be undone.', body: 'Deletion is immediate and permanent. Data cannot be recovered after confirmation.' }) +
      lossList +
      primaryBtn({ mode, label: 'Delete my account', dest: true }) +
      signature(mode)
    );
    return shell({ mode, width, preheader: 'Last step to permanently delete your account.', content });
  }

  // 9. Account Deleted Confirmation
  function account_deleted({ mode, width }) {
    const content = P(mode, 'ACCOUNT DELETED', 'Your account is gone.',
      'As you requested, we\'ve permanently deleted your CiteFlow account and all associated data on Apr 22, 2026. No further emails or charges will follow.',
      infoRow({ mode, rows: [
        { label: 'ACCOUNT', value: 'alex@acme.com' },
        { label: 'DELETED ON', value: 'Apr 22, 2026' },
        { label: 'FINAL BILLING', value: 'Nothing pending' },
      ]}) +
      `<p style="margin:0 0 24px;font-family:${CFE.font};font-size:14px;line-height:1.6;color:${T[mode].textMuted};">Thank you for having been part of CiteFlow. If you ever want to come back, your seat is saved — just start a new account with the same email.</p>` +
      signature(mode)
    );
    return shell({ mode, width, preheader: 'Your CiteFlow account has been deleted.', content });
  }

  // 10. User Banned
  function user_banned({ mode, width }) {
    const content = P(mode, 'ACCOUNT SUSPENDED', 'Your account has been suspended',
      'Access to CiteFlow has been restricted following a review of activity on your account.',
      alertBanner({ mode, variant: 'destructive', title: 'Reason: Scraping beyond allowed rate limits.', body: 'Our systems detected automated requests exceeding 400% of your tier quota between Apr 18–21. This violates §4.2 of the Terms of Service.' }) +
      infoRow({ mode, rows: [
        { label: 'SUSPENDED ON', value: 'Apr 22, 2026' },
        { label: 'RESTORATION ELIGIBLE', value: 'May 22, 2026' },
        { label: 'APPEAL BY', value: 'Apr 29, 2026' },
      ]}) +
      primaryBtn({ mode, label: 'Submit an appeal' }) +
      signature(mode)
    );
    return shell({ mode, width, preheader: 'Account suspended. Appeal within 7 days.', content });
  }

  // 11. User Unbanned
  function user_unbanned({ mode, width }) {
    const content = P(mode, 'ACCOUNT RESTORED', 'Welcome back.',
      'Your appeal was reviewed and your CiteFlow account has been reinstated. All monitored URLs, reports, and team access are intact.',
      alertBanner({ mode, variant: 'success', title: 'Access restored.', body: 'Effective immediately. Monitoring resumed on your 12 URLs at 04:00 UTC on Apr 22.' }) +
      primaryBtn({ mode, label: 'Sign back in →' }) +
      signature(mode)
    );
    return shell({ mode, width, preheader: 'Your CiteFlow account is active again.', content });
  }

  // 12. Team Invitation
  function team_invitation({ mode, width }) {
    const t = T[mode];
    const inviter = `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 24px;padding:16px;background:${t.surfaceAlt};border:1px solid ${t.border};border-radius:12px;">
  <tr>
    <td style="width:48px;vertical-align:middle;">
      <div style="width:40px;height:40px;border-radius:50%;background:#5200FF;color:#fff;text-align:center;line-height:40px;font-family:${font};font-size:16px;font-weight:700;">DK</div>
    </td>
    <td style="padding-left:12px;vertical-align:middle;font-family:${font};font-size:14px;color:${t.text};line-height:1.5;">
      <strong>Daniel Kim</strong><br>
      <span style="color:${t.textMuted};font-size:13px;">Admin · daniel@acme.com</span>
    </td>
  </tr>
</table>`;
    const team = `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 28px;padding:28px 20px;background:${t.surfaceAlt};border:1px solid ${t.border};border-radius:16px;">
  <tr><td align="center">
    <div style="width:64px;height:64px;border-radius:16px;background:${t.accent};color:${t.accentInk};display:inline-block;line-height:64px;font-family:${font};font-size:26px;font-weight:800;">A</div>
    <div style="margin-top:12px;font-family:${font};font-size:20px;font-weight:800;color:${t.text};">Acme Growth</div>
    <div style="margin-top:4px;font-family:${mono};font-size:10px;letter-spacing:1.6px;text-transform:uppercase;color:${t.textFaint};">8 MEMBERS · PREMIUM TIER</div>
  </td></tr>
</table>`;
    const content = P(mode, 'TEAM INVITATION', 'You\'re invited to Acme Growth',
      '<strong>Daniel Kim</strong> invited you to join <strong>Acme Growth</strong> on CiteFlow — shared URLs, AI reports, and billing.',
      inviter + team +
      primaryBtn({ mode, label: 'Accept invitation →' }) +
      securityNote({ mode, text: 'Invitation expires in 7 days. You can decline quietly by ignoring this email.' }) +
      signature(mode)
    );
    return shell({ mode, width, preheader: 'Daniel Kim invited you to join Acme Growth on CiteFlow.', content });
  }

  // 13. Renewal Reminder
  function renewal_reminder({ mode, width }) {
    const content = P(mode, 'RENEWAL IN 3 DAYS', 'Heads up: your plan renews soon',
      'Your CiteFlow Premium subscription renews on <strong>Apr 25, 2026</strong>. No action needed if everything looks right below.',
      infoRow({ mode, rows: [
        { label: 'PLAN', value: 'Premium · Annual' },
        { label: 'CYCLE', value: 'Apr 25, 2026 → Apr 25, 2027' },
        { label: 'AMOUNT', value: '$831.00 USD' },
        { label: 'PAYMENT METHOD', value: 'Visa •• 4242' },
      ]}) +
      secondaryBtn({ mode, label: 'Manage subscription' }) +
      `<p style="margin:18px 0 0;font-family:${font};font-size:13px;color:${T[mode].textMuted};line-height:1.5;">To cancel or switch to monthly, manage your plan before Apr 25.</p>` +
      signature(mode)
    );
    return withUnsub(shell({ mode, width, preheader: 'CiteFlow Premium renews in 3 days — $831.00.', content }));
  }

  // 14. Payment Failed (variant)
  function payment_failed({ mode, width, attempt=1 }) {
    const t = T[mode];
    const total = attempt === 1 ? 'Attempt 1 of 5' : attempt === 3 ? 'Attempt 3 of 5' : 'Attempt 5 of 5 — final';
    const suspend = attempt === 1 ? 'Apr 29, 2026 (7 days)' : attempt === 3 ? 'Apr 27, 2026 (3 days)' : 'Apr 24, 2026 (24 hours)';
    const variant = attempt === 1 ? 'warning' : attempt === 3 ? 'warning' : 'destructive';
    const countdown = attempt === 5
      ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 24px;background:${t.destructiveTint};border:1px solid ${t.destructive};border-radius:12px;">
           <tr><td align="center" style="padding:22px 16px;">
             <div style="font-family:${mono};font-size:10px;letter-spacing:2px;text-transform:uppercase;color:${t.destructive};font-weight:700;">SUSPENSION IN</div>
             <div style="font-family:Arial Black, Impact, sans-serif;font-size:44px;font-weight:900;letter-spacing:-1px;color:${t.destructive};margin-top:6px;line-height:1;">24:00:00</div>
             <div style="font-family:${font};font-size:12px;color:${t.textMuted};margin-top:8px;">Final retry at Apr 23, 23:00 UTC</div>
           </td></tr>
         </table>`
      : '';
    const content = P(mode, `PAYMENT FAILED · ${total.toUpperCase()}`, attempt === 5 ? 'Final notice: update your card today' : attempt === 3 ? 'Third attempt failed — action needed' : 'We couldn\'t charge your card',
      attempt === 5
        ? 'Your CiteFlow Premium plan will be suspended within 24 hours if the charge fails one more time. Monitored URLs and reports will pause — but nothing is deleted.'
        : attempt === 3
        ? 'We\'ve retried your payment 3 times without success. Suspension starts Apr 27 unless the card is updated.'
        : 'Your $831.00 payment on <strong>Visa •• 4242</strong> was declined. We\'ll retry automatically over the next 7 days.',
      alertBanner({ mode, variant, title: `Decline reason: insufficient_funds`, body: `Stripe charge <span class="mono" style="font-family:${mono};">ch_3P9kAqB...</span> failed at ${attempt === 5 ? '23:00' : '09:14'} UTC. ${attempt === 5 ? 'No further retries will happen.' : 'Next retry in 48 hours.'}` }) +
      countdown +
      infoRow({ mode, rows: [
        { label: 'AMOUNT DUE', value: '$831.00 USD' },
        { label: 'ATTEMPT', value: total },
        { label: 'SUSPENDS ON', value: suspend },
        { label: 'CARD', value: 'Visa •• 4242 (exp 04/26)' },
      ]}) +
      primaryBtn({ mode, label: 'Update payment method →', dest: attempt === 5 }) +
      signature(mode)
    );
    return withUnsub(shell({ mode, width, preheader: attempt === 5 ? 'FINAL NOTICE: 24h until suspension.' : `Payment failed — attempt ${attempt}/5.`, content }));
  }

  // 15. Add-on Expiry
  function addon_expiry({ mode, width }) {
    const content = P(mode, 'ADD-ON EXPIRES IN 3 DAYS', 'Your AI Report boost is ending',
      'Your AI Report Boost add-on expires on <strong>Apr 25, 2026</strong>. Any unused reports will not roll over.',
      infoRow({ mode, rows: [
        { label: 'ADD-ON', value: 'AI Report Boost · 20 reports' },
        { label: 'REMAINING USAGE', value: '14 / 20 unused' },
        { label: 'EXPIRES', value: 'Apr 25, 2026 · 23:59 UTC' },
      ]}) +
      secondaryBtn({ mode, label: 'Go to dashboard' }) +
      `<p style="margin:18px 0 0;font-family:${font};font-size:13px;color:${T[mode].textMuted};line-height:1.5;">Use your remaining 14 reports before expiry, or re-purchase the pack anytime.</p>` +
      signature(mode)
    );
    return withUnsub(shell({ mode, width, preheader: '14 unused AI reports expire in 3 days.', content }));
  }

  // 16. AI Report Ready ⭐ flagship
  function ai_report_ready({ mode, width }) {
    const content = P(mode, 'REPORT #R-00842 READY', 'Your AI visibility report is ready.',
      'We finished scanning <strong>acme.com/pricing</strong> across ChatGPT, Claude, Perplexity, Gemini, and Google AI Overviews. Here\'s the summary.',
      scoreCard({ mode, score: 72, url: 'acme.com/pricing', date: 'Apr 22, 2026', tier: 'Premium' }) +
      subScores({ mode, scores: [
        { label: 'Citability',   value: 81 },
        { label: 'Platform Coverage', value: 68 },
        { label: 'Technical',    value: 54 },
      ]}) +
      teaserList({ mode, items: [
        { text: 'Cited by ChatGPT in 7 of 10 test queries — strongest platform.', tone: 'good' },
        { text: 'Gemini fails to render your schema markup (missing FAQ type).', tone: 'warn' },
        { text: 'Perplexity cites a competitor 2.3× more often for "pricing comparison".', tone: 'bad' },
      ]}) +
      primaryBtn({ mode, label: 'View full report →' }) +
      `<div style="margin:0 0 28px;">
        ${secondaryBtn({ mode, label: 'Download PDF (EN)' })}
      </div>` +
      signature(mode)
    );
    return shell({ mode, width, preheader: 'Score: 72/100 · STRONG. ChatGPT strongest, Gemini needs schema fixes.', content });
  }

  // 17. Team Contact (internal)
  function team_contact({ mode, width }) {
    const t = T[mode];
    const content = P(mode, 'INTERNAL · CONTACT FORM', 'New message from website',
      null,
      infoRow({ mode, rows: [
        { label: 'FROM', value: 'Priya Sharma &lt;priya@northwind.co&gt;' },
        { label: 'COMPANY', value: 'Northwind Ventures' },
        { label: 'SUBJECT', value: 'Enterprise pricing + SSO' },
        { label: 'RECEIVED', value: 'Apr 22, 2026 · 16:08 UTC' },
      ]}) +
      `<div style="margin:0 0 24px;padding:18px 20px;background:${t.surfaceAlt};border:1px solid ${t.border};border-radius:12px;font-family:${font};font-size:14px;line-height:1.6;color:${t.text};">
        Hi team — we\'re a 40-person content org looking to track GEO across 200+ URLs. Do you offer enterprise pricing with SAML SSO? Happy to jump on a call this week.<br><br>Thanks,<br>Priya
      </div>` +
      `<p style="margin:0;font-family:${mono};font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:${t.textFaint};">Reply directly to route back to the sender.</p>`
    );
    return shell({ mode, width, preheader: 'New contact form — Northwind Ventures, 200+ URLs, enterprise + SSO.', content });
  }

  return {
    email_verification, magic_link, password_reset, otp_signin, otp_verification,
    otp_password_reset, change_email, delete_account, account_deleted, user_banned,
    user_unbanned, team_invitation, renewal_reminder, payment_failed, addon_expiry,
    ai_report_ready, team_contact
  };
})();
