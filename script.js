:root{
  --bg:#0b0d10;--panel:#0f141a;--soft:#1f2933;--text:#eaf1fa;--muted:#9ab0c7;
  --gold:#eacb6b;--ok:#3ad7a4;--bad:#f87171;--brand:#67b7ff;--chip:#151c24
}
body.theme-sam{--gold:#eacb6b;--brand:#67b7ff}
body.theme-waldor{--gold:#c084fc;--brand:#38bdf8}
body.theme-guy{--gold:#38bdf8;--brand:#818cf8}
body.theme-bard{--gold:#f472b6;--brand:#fbbf24}
body.theme-bard-dimio{--gold:#a78bfa;--brand:#f87171}
body.theme-thrain{--gold:#fb923c;--brand:#f87171}

*{box-sizing:border-box}
body{
  margin:0;
  background:radial-gradient(900px 600px at 75% -15%, rgba(234,203,107,.10), transparent 55%),var(--bg);
  color:var(--text);
  font-family:system-ui,-apple-system,Segoe UI,Inter,Roboto
}
body.theme-waldor{background:radial-gradient(900px 600px at 75% -15%, rgba(192,132,252,.12), transparent 55%),var(--bg)}
body.theme-guy{background:radial-gradient(900px 600px at 75% -15%, rgba(56,189,248,.14), transparent 55%),var(--bg)}
body.theme-bard{background:radial-gradient(900px 600px at 75% -15%, rgba(244,114,182,.12), transparent 55%),var(--bg)}
body.theme-bard-dimio{background:radial-gradient(900px 600px at 75% -15%, rgba(167,139,250,.15), transparent 55%),var(--bg)}
body.theme-thrain{background:radial-gradient(900px 600px at 75% -15%, rgba(251,146,60,.12), transparent 55%),var(--bg)}
body.dm-active{background:radial-gradient(900px 600px at 75% -15%, rgba(248,113,113,.11), transparent 55%),var(--bg)}

header{border-bottom:1px solid var(--soft);background:rgba(11,13,16,.95);backdrop-filter:blur(8px)}
.wrap{max-width:980px;margin:0 auto;padding:12px 16px}
.header-flex{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.header-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.level-controls{display:flex;align-items:center;gap:4px}
.char-identity{display:flex;align-items:center;gap:12px}
.avatar,.dm-emblem{
  width:52px;height:52px;border-radius:14px;object-fit:cover;
  border:2px solid var(--gold);background:#151c24;flex-shrink:0;
  box-shadow:0 4px 14px rgba(0,0,0,.5)
}
.dm-emblem{display:flex;align-items:center;justify-content:center;font-size:26px;border-color:#f87171}
h1{margin:0;font-size:19px}
h2{margin:0;font-size:17px}
.sub{color:var(--muted);font-size:12px;margin-top:2px}
.muted{color:var(--muted);font-weight:400}

.insp-coin,.persona-btn{
  padding:3px 9px;border-radius:999px;font-size:11px;font-weight:800;
  border:1px solid var(--soft);background:#121821;color:var(--muted);transition:all .2s
}
.insp-coin.active{
  border-color:var(--gold);background:rgba(234,203,107,.18);color:var(--gold);
  box-shadow:0 0 12px rgba(234,203,107,.28)
}
.persona-btn{border-color:var(--gold);color:var(--gold);background:rgba(244,114,182,.12)}
.persona-btn.dimio{border-color:#a78bfa;color:#ddd6fe;background:rgba(139,92,246,.22)}

.toolbar{position:sticky;top:0;z-index:9;background:rgba(11,13,16,.94);border-bottom:1px solid var(--soft);backdrop-filter:blur(8px)}
.toolbar-flex{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.tabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px}
.tab{padding:7px 11px;border-radius:10px;border:1px solid var(--soft);background:#121821;color:#cfe0f3;cursor:pointer;font-size:13px;white-space:nowrap}
.tab.active{border-color:var(--gold);background:linear-gradient(180deg,rgba(234,203,107,.18),rgba(234,203,107,.06));color:#f7e7ac;font-weight:700}

.playstyle-toggle,.mode-switch-pill{display:flex;background:#121821;border:1px solid var(--soft);border-radius:11px;padding:2px;gap:2px}
.play-btn{border:none;background:transparent;padding:5px 9px;font-size:11px;border-radius:8px;color:var(--muted)}
.play-btn.active{background:rgba(103,183,255,.18);color:#eaf1fa;border:1px solid rgba(103,183,255,.45)}
#btnAppModeDm.active{background:rgba(248,113,113,.22);border-color:rgba(248,113,113,.55);color:#fecaca}

select,input,textarea{background:#121821;border:1px solid var(--soft);color:var(--text);border-radius:11px;padding:8px 10px;font-size:13px;outline:none;font-family:inherit}
textarea{width:100%;resize:vertical;line-height:1.5}
textarea:focus,input:focus,select:focus{border-color:var(--gold)}

button,.file-btn{border:1px solid var(--soft);background:linear-gradient(180deg,#1b232c,#141a22);color:var(--text);padding:8px 12px;border-radius:11px;cursor:pointer;font-size:13px;font-weight:600;transition:transform .12s,border-color .2s;display:inline-flex;align-items:center;justify-content:center}
button:active,.file-btn:active{transform:scale(.96)}
button.primary{border-color:var(--gold);background:linear-gradient(180deg,rgba(234,203,107,.22),rgba(234,203,107,.08));color:#f7e7ac}
button.dmg{border-color:rgba(248,113,113,.45);color:#fca5a5}
button.heal{border-color:rgba(58,215,164,.45);color:#6ee7b7}

/* Info Icon Button */
.info-btn{
  width:24px;height:24px;min-width:24px;padding:0;border-radius:50%;
  font-size:12px;font-weight:800;line-height:1;
  border:1px solid rgba(103,183,255,.45);background:rgba(103,183,255,.12);color:#bfe0ff;
  flex-shrink:0
}
.info-btn:hover{border-color:var(--gold);color:var(--gold);background:rgba(234,203,107,.16)}

main{max-width:980px;margin:0 auto;padding:12px 16px 40px}
.panel{background:var(--panel);border:1px solid var(--soft);border-radius:14px;padding:14px;margin-bottom:12px}
.label{color:var(--muted);font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.04em}
.small{font-size:12px;color:var(--muted)}
.bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center}

/* Turn Bar */
.turn-bar{
  display:flex;align-items:center;gap:6px;flex-wrap:wrap;
  background:var(--panel);border:1px solid var(--soft);border-radius:12px;
  padding:8px 12px;margin-bottom:10px
}
.turn-chip{padding:5px 10px;font-size:12px;border-radius:8px;background:#121821;border:1px solid var(--soft)}
.turn-chip.used{opacity:.42;text-decoration:line-through;border-color:#26303d}
.turn-chip.conc-on{border-color:var(--brand);background:rgba(103,183,255,.16);color:#bfe0ff;opacity:1;text-decoration:none}

/* HP & Stats */
.hp-header{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px}
.hp-big{font-size:28px;font-weight:900;margin-top:2px;display:flex;align-items:center;gap:8px}
.temp-badge{font-size:12px;padding:2px 8px;border-radius:999px;background:rgba(103,183,255,.16);border:1px solid var(--brand);color:#bfe0ff}
.stat-pills{display:flex;gap:6px}
.pill{background:#121821;border:1px solid var(--soft);border-radius:10px;padding:6px 10px;display:flex;flex-direction:column;align-items:center;min-width:52px}
.pill span{font-size:10px}
.pill b{font-size:15px;color:var(--gold)}

.progress{height:12px;border:1px solid #2b3a4a;border-radius:999px;overflow:hidden;margin:10px 0;background:#0a0e12}
.progress>i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#3ad7a4,#10b981);transition:width .25s ease,background .25s ease}
.progress.low>i{background:linear-gradient(90deg,#f87171,#dc2626)}

/* Death Saves */
.death-box{background:rgba(248,113,113,.08);border:1px solid rgba(248,113,113,.4);border-radius:12px;padding:10px 12px;margin-bottom:10px}
.death-rows{display:flex;gap:16px;flex-wrap:wrap}
.death-track{display:flex;align-items:center;gap:8px}
.pip.succ{border-color:var(--ok);background:rgba(58,215,164,.3)}
.pip.fail{border-color:var(--bad);background:rgba(248,113,113,.3)}

.hp-controls{display:flex;gap:6px;flex-wrap:wrap}
.hp-controls button{flex:1;min-width:52px}
.rest-row{display:flex;gap:8px;align-items:center;margin-top:10px;padding-top:10px;border-top:1px dashed var(--soft);flex-wrap:wrap}

/* Ability Grid & Skills */
.ability-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}
@media(max-width:600px){.ability-grid{grid-template-columns:repeat(3,1fr)}}
.ab-box{background:#121821;border:1px solid var(--soft);border-radius:12px;padding:8px 6px;text-align:center;cursor:pointer;transition:border-color .2s}
.ab-box:hover{border-color:var(--gold)}
.ab-name{font-size:11px;color:var(--muted);font-weight:700}
.ab-mod{font-size:19px;font-weight:900;color:#eaf1fa;margin:2px 0}
.ab-score{font-size:11px;color:#8fa6bf}

.skills-details{margin-top:12px;padding-top:10px;border-top:1px dashed var(--soft)}
.skills-details summary{cursor:pointer;font-size:13px;font-weight:700;color:var(--gold);user-select:none}
.saves-row{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px}
.skills-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-top:8px}
@media(max-width:540px){.skills-grid{grid-template-columns:1fr}}

.skill-row-wrap{
  display:flex;align-items:center;gap:6px;
  background:#121821;border:1px solid var(--soft);border-radius:9px;
  padding:4px 6px 4px 10px
}
.skill-row-wrap.prof{border-color:rgba(234,203,107,.45);background:rgba(234,203,107,.06)}
.skill-roll-area{
  flex:1;display:flex;justify-content:space-between;align-items:center;
  background:transparent;border:none;padding:4px 4px 4px 0;font-size:12px;text-align:left
}
.skill-roll-area b{color:var(--gold)}

.skill-btn{
  display:flex;justify-content:space-between;align-items:center;
  background:#121821;border:1px solid var(--soft);border-radius:9px;
  padding:7px 10px;font-size:12px;text-align:left
}
.skill-btn.prof{border-color:rgba(234,203,107,.45);background:rgba(234,203,107,.06)}
.skill-btn b{color:var(--gold)}

/* Resources & Actions */
.res-list,.act-list,.party-list,.gear-list{display:grid;gap:8px}
.res-item{display:flex;justify-content:space-between;align-items:center;background:#121821;border:1px solid var(--soft);border-radius:11px;padding:10px 12px;gap:10px}
.pips{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.pip{width:22px;height:22px;border-radius:50%;border:2px solid var(--gold);background:rgba(234,203,107,.2);cursor:pointer}
.pip.used{border-color:#3b4b61;background:transparent}

.toggle-pill{padding:4px 9px;font-size:11px;border-radius:999px;border:1px solid var(--soft);background:#121821;color:var(--muted)}
.toggle-pill.on{border-color:var(--gold);background:rgba(234,203,107,.16);color:var(--gold)}

.act-btn{display:flex;justify-content:space-between;align-items:center;text-align:left;background:#121821;border:1px solid var(--soft);border-radius:11px;padding:10px 12px;width:100%;gap:10px}
.act-btn:hover{border-color:var(--brand)}
.act-meta{font-size:12px;color:var(--gold);font-weight:800;text-align:right;white-space:nowrap}
.phys-formula{
  display:inline-block;margin-top:4px;padding:3px 8px;border-radius:7px;
  background:rgba(103,183,255,.12);border:1px solid rgba(103,183,255,.35);
  color:#bfe0ff;font-size:11px;font-weight:700
}

/* Inventory & Gold */
.gold-header{display:flex;justify-content:space-between;align-items:center}
.gold-val{font-size:28px;font-weight:900;color:var(--gold);margin-top:2px}
.upgrade-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media(max-width:520px){.upgrade-grid{grid-template-columns:1fr}}
.gear-item{display:flex;justify-content:space-between;align-items:center;background:#121821;border:1px solid var(--soft);border-radius:10px;padding:8px 12px;font-size:13px;gap:8px}
.conc-pill{
  display:inline-block;padding:1px 6px;border-radius:6px;font-size:10px;font-weight:800;
  background:rgba(103,183,255,.16);border:1px solid rgba(103,183,255,.45);color:#bfe0ff;margin-left:5px
}

/* Dice */
.dice-result-box{text-align:center;padding:16px;background:#0a0e13;border:1px solid var(--soft);border-radius:12px;margin-bottom:12px;transition:transform .15s}
.dice-result-box.pop{animation:dicePop .28s ease}
@keyframes dicePop{0%{transform:scale(.95)}50%{transform:scale(1.03)}100%{transform:scale(1)}}
.roll-total{font-size:44px;font-weight:900;color:var(--gold);line-height:1.1;margin:4px 0}
.roll-total.crit{color:#3ad7a4;text-shadow:0 0 22px rgba(58,215,164,.55)}
.roll-total.fumble{color:#f87171;text-shadow:0 0 18px rgba(248,113,113,.45)}
.mode-row{display:flex;gap:6px;margin-bottom:10px}
.mode-btn{flex:1;font-size:12px;padding:7px}
.mode-btn.active{border-color:var(--brand);background:#182b3d;color:#bfe0ff}
.dice-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.die-btn{padding:14px 8px;font-size:16px;font-weight:800;border-color:#2b3b52}
.roll-log{display:grid;gap:6px;max-height:260px;overflow-y:auto;font-size:12px}
.log-row{display:flex;justify-content:space-between;padding:6px 8px;background:#121821;border-radius:8px;border:1px solid #1b2430;gap:8px}

/* Party & Companions */
.party-card{background:var(--panel);border:1px solid var(--soft);border-radius:13px;padding:12px;display:grid;gap:8px}
.party-card.hero-linked{border-color:rgba(234,203,107,.45)}
.party-card.active-turn{border-color:var(--brand);box-shadow:0 0 18px rgba(103,183,255,.2)}
.party-avatar{width:38px;height:38px;border-radius:10px;object-fit:cover;border:1px solid var(--gold);background:#151c24}
.cond-row{display:flex;gap:6px;flex-wrap:wrap}
.cond-chip{font-size:11px;padding:4px 9px;border-radius:999px;border:1px solid var(--soft);background:#121821;color:var(--muted);cursor:pointer}
.cond-chip.on{border-color:var(--bad);background:rgba(248,113,113,.15);color:#fca5a5;font-weight:700}
.roster-chip{font-size:12px;padding:6px 11px;border-radius:999px;border:1px solid var(--soft);background:#121821;color:#cfe0f3;cursor:pointer;font-weight:600}
.roster-chip.in-party{border-color:var(--ok);background:rgba(58,215,164,.14);color:#6ee7b7}

/* DM Mode Grids */
.dm-party-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
@media(max-width:740px){.dm-party-grid{grid-template-columns:1fr}}
.dm-hero-card{
  background:#121821;border:1px solid var(--soft);border-radius:13px;padding:11px;
  display:grid;gap:8px
}
.dm-stat-row{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;text-align:center}
.dm-mini-stat{background:#0b0f15;border:1px solid #1b2430;border-radius:8px;padding:5px 4px}
.dm-mini-stat span{display:block;font-size:10px;color:var(--muted)}
.dm-mini-stat b{font-size:13px;color:var(--gold)}

.dm-secret-form{display:grid;grid-template-columns:1.2fr 1.4fr .8fr .8fr;gap:8px}
@media(max-width:640px){.dm-secret-form{grid-template-columns:1fr 1fr}}

.dm-cond-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
@media(max-width:600px){.dm-cond-grid{grid-template-columns:repeat(2,1fr)}}
.dm-cond-btn{
  justify-content:space-between;background:#121821;border:1px solid var(--soft);
  border-radius:10px;padding:8px 10px;font-size:12px
}
.dm-cond-btn:hover{border-color:var(--gold)}

.dm-dc-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}
@media(max-width:640px){.dm-dc-grid{grid-template-columns:repeat(3,1fr)}}
.dm-dc-card{background:#121821;border:1px solid var(--soft);border-radius:9px;padding:7px;text-align:center}
.dm-dc-card span{display:block;font-size:10px;color:var(--muted)}
.dm-dc-card b{font-size:14px;color:var(--gold)}

.rule-item{padding:8px 0;border-bottom:1px solid #19222d;font-size:13px;line-height:1.45}
.rule-item:last-child{border-bottom:none}

/* Modals */
.modal-backdrop{
  position:fixed;inset:0;z-index:60;background:rgba(4,6,9,.84);backdrop-filter:blur(8px);
  display:flex;align-items:center;justify-content:center;padding:16px
}
.modal-card{
  width:100%;max-width:540px;max-height:90vh;overflow-y:auto;
  background:#0f141a;border:1px solid var(--gold);border-radius:18px;padding:18px;
  box-shadow:0 22px 55px rgba(0,0,0,.78)
}
.info-meta-grid{
  display:grid;grid-template-columns:repeat(2,1fr);gap:6px;
  background:#121821;border:1px solid var(--soft);border-radius:11px;padding:9px 11px;
  margin:10px 0;font-size:12px
}
.dc-example-row{
  display:flex;justify-content:space-between;gap:10px;padding:6px 9px;
  background:#121821;border-radius:8px;border:1px solid #1b2430;font-size:12px;margin-bottom:5px
}
.choice-card{
  background:#121821;border:1px solid var(--soft);border-radius:12px;padding:10px 12px;
  margin-bottom:8px;cursor:pointer;transition:border-color .15s,background .15s
}
.choice-card.selected{border-color:var(--gold);background:rgba(234,203,107,.12)}

.toast{position:fixed;left:50%;bottom:20px;transform:translateX(-50%) translateY(20px);background:#141b24;border:1px solid var(--gold);color:#f7e7ac;padding:9px 16px;border-radius:999px;font-size:13px;font-weight:600;opacity:0;pointer-events:none;z-index:99;transition:opacity .2s,transform .2s}
.toast.show{opacity:1;transform:translateX(-50%) translateY(0)}
