(function(){var st=document.createElement('style');st.textContent="\n  :root{ --ink:#1F2B22; --gold:#F5B820; --gold-deep:#A8760A; --blue:#3E8FD6; --red:#D7393A; color-scheme: light only; }\n  @media (prefers-color-scheme: dark){\n    :root:not([data-theme=\"light\"]){ --ink:#1F2B22; }\n    html,body{ background:#CFE9F5 !important; color:#1F2B22 !important; color-scheme: light only; }\n  }\n  :root[data-theme=\"dark\"]{ --ink:#1F2B22; }\n  html,body{ margin:0; height:100%; overflow:hidden; background:#CFE9F5; color:#1F2B22; color-scheme: light only;\n    overscroll-behavior:none; -webkit-user-select:none; user-select:none; -webkit-touch-callout:none;\n    font-family:\"Nunito Sans\",\"Segoe UI\",system-ui,sans-serif; }\n  #game{ position:fixed; inset:0; touch-action:none; }\n  #game canvas{ width:100% !important; height:100% !important; display:block; }\n  #game canvas{ display:block; width:100%; height:100%; }\n  #touch{ position:fixed; inset:0; z-index:5; touch-action:none; }\n  #labels,#nums{ position:fixed; inset:0; pointer-events:none; z-index:6; overflow:hidden; }\n  .pad{ position:absolute; left:0; top:0; display:flex; align-items:center; gap:4px; padding:2px 10px 2px 6px; border-radius:999px;\n    background:rgba(255,255,255,.95); font-family:\"Lilita One\",\"Trebuchet MS\",sans-serif; font-size:17px; color:var(--ink);\n    box-shadow:0 2px 0 rgba(0,0,0,.28); white-space:nowrap; will-change:transform; }\n  .pad.ing{ background:#DDEEFF; } .pad.fup{ background:#FFD34D; color:#4A3500; padding:2px 10px; }\n  .pad .ic{ font-size:15px; line-height:1; }\n  .pad.off{ opacity:.55; }\n  .num{ position:absolute; left:0; top:0; font-family:\"Lilita One\",\"Trebuchet MS\",sans-serif; font-size:22px; color:#fff; white-space:nowrap;\n    text-shadow:0 2px 0 #3A1E1E, 2px 0 0 #3A1E1E, -2px 0 0 #3A1E1E, 0 -2px 0 #3A1E1E; will-change:transform,opacity; display:none; }\n  .num.hurt{ color:#FFD2D2; } .num.gold{ color:#FFE27A; font-size:18px; } .num.crit{ color:#E9C3FF; font-size:28px; }\n  #hud{ position:fixed; inset:0; pointer-events:none; z-index:10; font-family:\"Lilita One\",\"Trebuchet MS\",sans-serif; }\n  #topbar{ position:absolute; left:0; right:0; top:0; padding:calc(env(safe-area-inset-top) + 10px) 10px 0; display:flex; justify-content:space-between; align-items:flex-start; gap:8px; pointer-events:none; }\n  .pill{ display:flex; align-items:center; gap:6px; background:rgba(31,28,40,.8); color:#fff; border-radius:999px; padding:3px 11px 3px 5px; font-size:19px; }\n  .pill i{ width:21px; height:21px; border-radius:50%; display:inline-block; background:var(--gold); box-shadow:inset 0 -3px 0 var(--gold-deep); font-style:normal; }\n  .pill.ing i{ border-radius:4px; width:21px; height:13px; background:var(--blue); box-shadow:inset 0 -3px 0 #245C92; }\n  .pill.sq i{ background:none; box-shadow:none; width:auto; height:auto; font-size:15px; }\n  .pill.up{ color:#9BF57E; } .pill.down{ color:#FF9A9A; }\n  .punch{ animation:punch .18s ease-out; }\n  @keyframes punch{ 0%{ transform:scale(1.22) } 100%{ transform:scale(1) } }\n  #res{ display:flex; flex-direction:column; align-items:flex-end; gap:5px; flex:0 0 auto; z-index:3; }\n  #wave{ background:rgba(255,255,255,.92); color:var(--ink); border-radius:12px; padding:5px 11px; font-size:15px; line-height:1.15; box-shadow:0 2px 0 rgba(0,0,0,.2); max-width:min(52vw,300px); }\n  #wave small{ display:block; font-family:\"Nunito Sans\",sans-serif; font-weight:800; font-size:12px; color:#56655A; }\n  #keepbar{ position:absolute; left:50%; transform:translateX(-50%); top:calc(env(safe-area-inset-top) + 64px); width:min(44vw,210px); text-align:center; color:#fff; font-size:13px; text-shadow:0 2px 0 rgba(0,0,0,.4); }\n  .bar{ height:9px; background:rgba(31,28,40,.72); border-radius:6px; overflow:hidden; margin-top:2px; border:2px solid rgba(255,255,255,.9); }\n  .bar .fill{ height:100%; width:100%; background:linear-gradient(#7BE35A,#43A62A); transform-origin:left; }\n  #bossbar{ position:absolute; left:50%; transform:translateX(-50%); top:calc(env(safe-area-inset-top) + 100px); width:min(78vw,380px); text-align:center; color:#fff; font-size:17px; text-shadow:0 2px 0 #3A1E1E; display:none; }\n  #bossbar .bar{ height:13px; } #bossbar .fill{ background:linear-gradient(#FF6B6B,#C62828); }\n  #toast{ position:absolute; left:50%; top:30%; transform:translate(-50%,-50%); color:#fff; font-size:clamp(20px,5.6vw,30px); text-align:center;\n    text-shadow:0 3px 0 #3A1E1E, 0 0 12px rgba(0,0,0,.25); opacity:0; transition:opacity .25s; white-space:nowrap; }\n  #toast.show{ opacity:1; }\n  #intro{ position:absolute; left:0; right:0; top:38%; text-align:center; color:#fff; pointer-events:none; opacity:0; transform:translateX(-30px); transition:opacity .3s, transform .3s; }\n  #intro.show{ opacity:1; transform:none; }\n  #intro small{ display:inline-block; background:#C62828; padding:2px 12px; border-radius:6px; font-size:15px; letter-spacing:1px; }\n  #intro div{ font-size:clamp(28px,8vw,46px); text-shadow:0 4px 0 #3A1E1E; margin-top:4px; }\n  #joy{ position:fixed; z-index:9; width:120px; height:120px; margin:-60px 0 0 -60px; border-radius:50%; background:rgba(255,255,255,.28); border:2px solid rgba(255,255,255,.55); display:none; pointer-events:none; }\n  #knob{ position:absolute; left:50%; top:50%; width:54px; height:54px; margin:-27px 0 0 -27px; border-radius:50%; background:rgba(255,255,255,.85); box-shadow:0 3px 8px rgba(0,0,0,.2); }\n\n  #cardPick{ position:fixed; inset:0; z-index:26; display:none; align-items:center; justify-content:flex-start; padding:calc(env(safe-area-inset-top) + 14px) 12px calc(env(safe-area-inset-bottom) + 14px); background:rgba(26,20,34,.78); backdrop-filter:blur(3px); overflow-y:auto; overflow-x:hidden; -webkit-overflow-scrolling:touch; touch-action:pan-y; overscroll-behavior:contain; }\n  #cardPick>:first-child{ margin-top:auto; }\n  #cardPick>:last-child{ margin-bottom:auto; }\n  #cardPick.show{ display:flex; flex-direction:column; gap:10px; }\n  #cardPick h3{ margin:0; font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:24px; color:#FFE9A8; text-shadow:0 3px 0 rgba(0,0,0,.45); text-align:center; }\n  #cardPick p{ margin:0 0 4px; font-family:\"Nunito Sans\",sans-serif; font-weight:800; font-size:12px; color:#EDE4D6; text-align:center; }\n  #cardRow{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; width:100%; max-width:640px; min-width:0; }\n  .battlecard{ display:flex; flex-direction:column; gap:6px; align-items:center; text-align:center; border:3px solid #F5B820; border-radius:18px; padding:14px 8px;\n    background:linear-gradient(180deg,#FFFDF6,#F6E9CE); box-shadow:0 6px 0 rgba(0,0,0,.35); cursor:pointer; font-family:\"Nunito Sans\",sans-serif; }\n  .battlecard:active{ transform:translateY(3px); box-shadow:0 3px 0 rgba(0,0,0,.35); }\n  .loadsec{ width:100%; max-width:640px; margin:0 auto 10px; min-width:0; }\n  .loadsec h4{ margin:0 0 5px; font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:15px; color:#FFE9A8; text-align:center; }\n  .loadrow{ display:flex; gap:8px; justify-content:center; flex-wrap:wrap; }\n  .loadpick{ flex:1 1 104px; max-width:200px; padding:8px 6px; min-width:0; }\n  .loadpick b{ font-size:13px; }\n  .loadpick .good,.loadpick .bad{ font-size:11px; }\n  .loadpick .loadico{ width:36px; height:36px; }\n  .loadpick.sel{ outline:3px solid #F5B820; }\n  .loadnote{ overflow-wrap:anywhere; line-height:1.45; font-family:\"Nunito Sans\",sans-serif; font-weight:800; font-size:11.5px; color:#EDE4D6; text-align:center; background:rgba(0,0,0,.25); border-radius:12px; padding:7px 10px; }\n  .loadgo{ margin-top:4px; }\n  .loadfoot{ position:sticky; bottom:calc(-14px - env(safe-area-inset-bottom)); display:grid; grid-template-columns:1fr 2fr; gap:8px; width:100%; max-width:640px; margin:4px auto 0; padding:10px 0 calc(env(safe-area-inset-bottom) + 12px); background:linear-gradient(rgba(26,20,34,0),rgba(26,20,34,.92) 30%); z-index:2; }\n  .loadfoot .btn{ margin:0; width:100%; padding:13px 8px; font-size:18px; }\n  .loadfoot .btn.back{ background:linear-gradient(#EDE6DA,#CFC5B4); color:#3A3046; }\n  .loadheroes{ display:flex; gap:7px; overflow-x:auto; overflow-y:hidden; padding:2px 2px 8px; -webkit-overflow-scrolling:touch; touch-action:pan-x; scroll-snap-type:x proximity; max-width:100%; min-width:0; }\n  .loadheroes .loadhero{ scroll-snap-align:start; }\n  .loadhero{ flex:0 0 auto; width:82px; border:2px solid rgba(255,255,255,.18); border-radius:14px; background:rgba(255,253,246,.94); padding:5px 4px; display:flex; flex-direction:column; align-items:center; gap:1px; cursor:pointer; font-family:\"Nunito Sans\",sans-serif; }\n  .loadhero .spr{ height:56px; width:auto; min-width:44px; }\n  .loadhero span{ font-size:10px; font-weight:800; color:#2A2433; text-align:center; line-height:1.1; }\n  .loadhero i{ font-size:8.5px; font-style:normal; color:#7A6E62; }\n  .loadhero.sel{ border-color:#F5B820; box-shadow:0 0 0 3px rgba(245,184,32,.45); }\n  #cardRow{ grid-template-columns:minmax(0,1fr); }\n  .battlecard.lockedcard{ opacity:.55; filter:grayscale(.6); }\n  .battlecard b{ font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:15px; color:#2A2433; line-height:1.15; }\n  .battlecard .good{ font-size:11.5px; font-weight:800; color:#2E7D32; line-height:1.25; }\n  .battlecard .bad{ font-size:11.5px; font-weight:800; color:#B3261E; line-height:1.25; }\n  #armory{ position:fixed; left:0; right:0; bottom:0; z-index:15; background:linear-gradient(rgba(255,252,245,0),rgba(255,252,245,.93) 24%);\n    padding:2px 6px calc(env(safe-area-inset-bottom) + 6px); display:none; }\n  .ugrp{ display:grid; grid-template-columns:repeat(6,1fr); gap:4px; margin-bottom:5px; }\n  .ug{ border:0; border-radius:12px; background:rgba(42,36,51,.85); color:#fff; font-size:17px; padding:5px 0 3px; cursor:pointer; line-height:1.1; touch-action:manipulation; }\n  .ug span{ display:block; font-family:\"Nunito Sans\",sans-serif; font-weight:800; font-size:9px; }\n  .ug.on{ background:#FFE06B; color:#3A2600; box-shadow:0 3px 0 #A8760A; }\n  .ustrip{ display:grid; grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:6px; max-height:46vh; overflow-y:auto; overflow-x:hidden; padding-bottom:2px; touch-action:pan-y; -webkit-overflow-scrolling:touch; }\n  .ustrip .card{ padding:7px; font-size:11.5px; }\n  .ustrip .card b{ font-size:12.5px; }\n  #armory header{ display:flex; justify-content:space-between; align-items:center; font-family:\"Lilita One\",sans-serif; font-size:22px; margin-bottom:6px; }\n  #armory header small{ font-family:\"Nunito Sans\",sans-serif; font-weight:800; font-size:12px; color:#6B6358; display:block; }\n  #armory .x{ font-family:\"Lilita One\",sans-serif; font-size:18px; border:0; background:#2A2433; color:#fff; border-radius:999px; width:36px; height:36px; cursor:pointer; }\n  .branch{ margin:8px 0 2px; font-family:\"Lilita One\",sans-serif; font-size:15px; color:#7A4E12; }\n  .cards{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px; }\n  .card{ border:2px solid #E2D6C2; background:#fff; border-radius:12px; padding:7px 7px 6px; font-size:12px; line-height:1.25; cursor:pointer; text-align:left; font-family:\"Nunito Sans\",sans-serif; color:#2A2433; }\n  .card b{ display:block; font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:14px; margin-bottom:2px; }\n  .card .cost{ margin-top:5px; font-weight:800; font-size:12px; display:flex; gap:6px; }\n  .card .cost span.g::before{ content:\"\"; display:inline-block; width:10px; height:10px; border-radius:50%; background:var(--gold); margin-right:3px; vertical-align:-1px; }\n  .card .cost span.i::before{ content:\"\"; display:inline-block; width:12px; height:8px; border-radius:2px; background:var(--blue); margin-right:3px; vertical-align:0; }\n  .card.avail{ border-color:#F5B820; box-shadow:0 3px 0 #E0A21A; }\n  .card.poor{ border-color:#E8DCCB; opacity:.75; }\n  .card.owned{ border-color:#5CC23F; background:#F0FBEA; }\n  .card.owned .cost::after{ content:\"Owned\"; color:#3E8A26; }\n  .card.owned .cost span{ display:none; }\n  .card.locked{ opacity:.45; cursor:default; }\n  .card.shake{ animation:shake .3s; }\n  @keyframes shake{ 25%{ transform:translateX(-4px) } 75%{ transform:translateX(4px) } }\n  .el-fire b{ color:#D9531E; } .el-frost b{ color:#1D8FB8; } .el-bolt b{ color:#B08A00; }\n\n  .screen{ background-size:cover !important; background-position:center !important; position:fixed; inset:0; z-index:20; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:18px 12px; box-sizing:border-box;\n    background:linear-gradient(180deg, rgba(247,182,210,.25), rgba(31,28,40,.78)); color:#fff; overflow-y:auto; touch-action:pan-y; }\n  .screen.hide{ display:none; }\n  .screen h1{ font-family:\"Lilita One\",\"Trebuchet MS\",sans-serif; font-weight:400; font-size:clamp(44px,13vw,80px); line-height:.95; margin:0 0 10px; color:#FFD34D; text-shadow:0 5px 0 #8A5A0A, 0 10px 18px rgba(0,0,0,.3); }\n  .screen h2{ font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:30px; margin:4px 0 10px; text-shadow:0 3px 0 rgba(0,0,0,.35); }\n  .screen p{ font-size:18px; font-weight:800; max-width:30ch; margin:0 0 22px; text-shadow:0 2px 0 rgba(0,0,0,.3); }\n  .screen .stats{ font-family:\"Lilita One\",sans-serif; font-size:19px; margin-bottom:18px; line-height:1.5; }\n  .btn{ font-family:\"Lilita One\",\"Trebuchet MS\",sans-serif; font-size:24px; color:#3A2600; background:linear-gradient(#FFE06B,#F5B820); border:0; border-radius:16px; padding:11px 30px;\n    box-shadow:0 6px 0 #A8760A, 0 10px 20px rgba(0,0,0,.25); cursor:pointer; touch-action:manipulation; margin:6px; }\n  .btn.alt{ background:linear-gradient(#FFFFFF,#E6E0F0); color:#2A2433; box-shadow:0 6px 0 #8C8499; }\n  .btn:active{ transform:translateY(4px); box-shadow:0 2px 0 #A8760A; }\n  .btn:focus-visible,.stage:focus-visible,.perk:focus-visible,.card:focus-visible{ outline:4px solid #fff; outline-offset:3px; }\n  .hint{ margin-top:18px; font-size:15px; font-weight:800; opacity:.95; max-width:34ch; }\n  .mapwrap{ width:100%; max-width:460px; margin:auto 0; }\n  .stagegrid{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px; }\n  @media (min-width:560px){ .stagegrid{ grid-template-columns:repeat(5,minmax(0,1fr)); } }\n  .stage{ position:relative; display:flex; flex-direction:column; align-items:center; gap:2px; text-align:center; border:0; border-radius:14px; padding:6px 4px 4px; cursor:pointer; color:#2A2433;\n    background:#fff; box-shadow:0 3px 0 rgba(0,0,0,.25); font-family:\"Nunito Sans\",sans-serif; overflow:hidden; }\n  .stage .no{ position:absolute; left:4px; top:4px; width:22px; height:22px; border-radius:8px; display:grid; place-items:center; font-family:\"Lilita One\",sans-serif; font-size:13px; color:#fff; }\n  .stage img{ width:56px; height:56px; border-radius:50%; object-fit:cover; border:2px solid #E2D6C2; flex:none; }\n  .stage b{ font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:11.5px; line-height:1.15; display:block; }\n  .stage .stars{ font-size:11px; color:#F5B820; white-space:nowrap; }\n  .stage.locked{ opacity:.55; cursor:default; }\n  .perks{ background:rgba(255,255,255,.14); border-radius:16px; padding:10px; margin-top:6px; }\n  .perks h3{ font-family:\"Lilita One\",sans-serif; font-weight:400; margin:0 0 6px; font-size:19px; }\n  .perk{ display:flex; flex-direction:column; align-items:center; gap:1px; border:0; border-radius:12px; background:#fff; color:#2A2433; padding:7px 5px; margin:0; cursor:pointer; text-align:center; font-family:\"Nunito Sans\",sans-serif; font-weight:800; }\n  .perk b{ font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:12px; line-height:1.1; }\n  .perk em{ font-style:normal; font-size:9.5px; color:#7A4E12; }\n  .perk small{ display:block; font-size:9.5px; font-weight:700; color:#4A4453; line-height:1.2; margin-top:1px; }\n  .perk small.now{ color:#3E8A26; }\n  .perk>span{ font-size:11px; margin-top:3px; }\n  .perk b{ font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:16px; display:block; }\n  .perk small{ font-weight:800; font-size:12px; color:#6B6358; }\n  .perk span{ font-family:\"Lilita One\",sans-serif; white-space:nowrap; }\n  .perk.max{ opacity:.6; cursor:default; }\n  .bigstars{ font-size:44px; color:#FFD34D; letter-spacing:6px; text-shadow:0 3px 0 #8A5A0A; margin-bottom:8px; }\n  .bigstars .dim{ color:rgba(255,255,255,.25); text-shadow:none; }\n  #zoom{ position:absolute; right:10px; top:44%; display:flex; flex-direction:column; gap:8px; pointer-events:auto; }\n  .zbtn{ width:44px; height:44px; border-radius:50%; border:2px solid rgba(255,255,255,.9); background:rgba(31,28,40,.72); color:#fff; font-family:\"Lilita One\",sans-serif; font-size:24px; line-height:1; cursor:pointer; touch-action:manipulation; }\n  .zbtn:active{ transform:scale(.92); }\n  #callWave{ position:absolute; right:10px; bottom:calc(env(safe-area-inset-bottom) + 18px); pointer-events:auto; font-family:\"Lilita One\",sans-serif; font-size:17px; color:#3A2600;\n    background:linear-gradient(#FFE06B,#F5B820); border:0; border-radius:14px; padding:9px 14px; box-shadow:0 5px 0 #A8760A, 0 8px 16px rgba(0,0,0,.25); cursor:pointer; touch-action:manipulation; display:none; }\n  #callWave small{ display:block; font-family:\"Nunito Sans\",sans-serif; font-weight:800; font-size:11px; color:#6B4A0A; }\n  #callWave:active{ transform:translateY(3px); box-shadow:0 2px 0 #A8760A; }\n  #pauseBtn{ position:absolute; right:12px; top:calc(env(safe-area-inset-top) + 126px); width:44px; height:44px; border-radius:50%; border:0; padding:0;\n    background:rgba(42,36,51,.72); color:#fff; font-size:17px; pointer-events:auto; cursor:pointer; display:none; touch-action:manipulation; z-index:12; }\n  #pauseBtn:active{ transform:scale(.93); }\n  #pausedTag{ position:absolute; left:50%; transform:translateX(-50%); top:calc(env(safe-area-inset-top) + 104px); display:none; pointer-events:none; z-index:12;\n    font-family:\"Lilita One\",sans-serif; font-size:22px; color:#fff; background:rgba(42,36,51,.72); border-radius:999px; padding:4px 18px; text-shadow:0 2px 0 rgba(0,0,0,.4); }\n  #pausedTag.show{ display:block; }\n  @keyframes gkSpark{ 0%{ filter:saturate(1.3) drop-shadow(0 0 1.5px var(--sa)) drop-shadow(0 0 2px var(--sa)) drop-shadow(0 0 8px var(--sb)); } 100%{ filter:saturate(1.3) drop-shadow(0 0 1.5px var(--sb)) drop-shadow(0 0 2px var(--sb)) drop-shadow(0 0 10px var(--sa)); } }\n  body #hud{ transition:opacity .35s ease; }\n  body.cinema #hud{ opacity:0; pointer-events:none; }\n  #cine{ position:fixed; inset:0; z-index:24; pointer-events:none; overflow:hidden; }\n  #cine.show{ pointer-events:auto; }\n  #cine:empty{ pointer-events:none; }\n  #cine .cbar{ position:absolute; left:0; right:0; height:13vh; background:#0B0910; }\n  #cine .cbar.top{ top:0; }\n  #cine .cbar.bot{ bottom:0; }\n  #cine .ctitle{ position:absolute; left:0; right:0; bottom:16vh; text-align:center; padding:0 18px; }\n  #cine .ckick{ font-family:\"Nunito Sans\",sans-serif; font-weight:900; font-size:12px; letter-spacing:.28em; color:#FF8A6A; text-shadow:0 2px 0 rgba(0,0,0,.6); }\n  #cine .god .ckick{ color:#FFE27A; }\n  #cine .cname{ font-family:\"Lilita One\",sans-serif; font-size:clamp(30px,8.5vw,64px); line-height:1.05; color:#fff; text-shadow:0 4px 0 #2A2433, 0 0 22px rgba(255,120,80,.55); white-space:nowrap; }\n  #cine .god .cname{ text-shadow:0 4px 0 #2A2433, 0 0 26px rgba(255,226,122,.75); }\n  #cine .cname span, #cine .cepi span{ display:inline-block; }\n  #cine .cbrush{ display:block; width:min(78vw,520px); height:26px; margin:2px auto 4px; overflow:visible; }\n  #cine .cbrush path{ fill:none; stroke:#E8452E; stroke-width:9; stroke-linecap:round; }\n  #cine .god .cbrush path{ stroke:#F5B820; }\n  #cine .cepi{ font-family:\"Nunito Sans\",sans-serif; font-weight:800; font-style:italic; font-size:clamp(14px,3.6vw,20px); color:#EDE4D6; text-shadow:0 2px 0 rgba(0,0,0,.6); }\n  #cine .cskip{ position:absolute; right:14px; bottom:calc(13vh + 10px); font-family:\"Nunito Sans\",sans-serif; font-weight:800; font-size:11px; color:#fff; opacity:.7; }\n  #cine .cflash{ position:absolute; left:50%; top:50%; width:70vmax; height:70vmax; border-radius:50%; pointer-events:none; background:radial-gradient(circle, rgba(255,255,255,.0) 30%, var(--c) 48%, rgba(255,255,255,0) 66%); mix-blend-mode:screen; }\n  .rstar{ display:inline-block; font-size:46px; color:#F5B820; text-shadow:0 3px 0 #8A5A0A, 0 0 14px rgba(245,184,32,.6); margin:0 3px; }\n  .rstar:not(.on){ color:#7A6E62; text-shadow:none; }\n  .newbest{ font-family:\"Lilita One\",sans-serif; font-size:17px; color:#2A2433; background:linear-gradient(#FFE27A,#F5B820); border-radius:999px; padding:3px 14px; margin:6px auto 0; width:max-content; box-shadow:0 3px 0 rgba(0,0,0,.25); }\n  #endCardsRow{ display:flex; gap:6px; justify-content:center; flex-wrap:wrap; margin:6px 0 2px; }\n  .ecard{ background:linear-gradient(#FFFDF6,#F4EBD8); border:2px solid #F5B820; border-radius:10px; padding:5px 9px; font-family:\"Lilita One\",sans-serif; font-size:12px; color:#2A2433; box-shadow:0 3px 0 rgba(0,0,0,.2); }\n  .edgeArrow{ position:fixed; z-index:9; width:0; height:0; border-top:13px solid transparent; border-bottom:13px solid transparent; border-left:24px solid #FF4436; filter:drop-shadow(0 2px 0 rgba(0,0,0,.45)); pointer-events:none; display:none; animation:edgePulse .8s ease-in-out infinite; }\n  @keyframes edgePulse{ 50%{ opacity:.55 } }\n  #spdBtn{ position:absolute; right:7px; top:calc(env(safe-area-inset-top) + 180px); pointer-events:auto; width:54px; height:54px; border-radius:50%; border:0; background:rgba(31,28,40,.62); color:#fff; font-family:\"Lilita One\",sans-serif; box-shadow:0 3px 0 rgba(0,0,0,.3); display:flex; flex-direction:column; align-items:center; justify-content:center; line-height:1; }\n  #spdBtn b{ font-size:19px; font-weight:400; }\n  #spdBtn small{ font-size:8.5px; letter-spacing:.5px; opacity:.85; }\n  #spdBtn.fast{ background:linear-gradient(#FFD866,#F5B820); color:#3A2A08; box-shadow:0 3px 0 rgba(0,0,0,.3), 0 0 12px rgba(245,184,32,.7); }\n  #etBtn{ position:absolute; left:10px; bottom:calc(env(safe-area-inset-bottom) + 76px); pointer-events:auto; font-family:\"Lilita One\",sans-serif; font-size:15px; color:#fff; background:linear-gradient(#B98CFF,#7A4FD0); border:0; border-radius:14px; padding:9px 14px 9px 10px; box-shadow:0 4px 0 rgba(0,0,0,.3); display:flex; align-items:center; gap:6px; }\n  #etBtn .eticon{ width:18px; height:18px; border-radius:5px; background:conic-gradient(#B98CFF 0 33%,#9FE6FF 0 66%,#FFE45A 0); box-shadow:0 0 0 2px rgba(255,255,255,.6); }\n  #sky2Btn{ position:absolute; right:106px; bottom:calc(env(safe-area-inset-bottom) + 100px); width:74px; height:74px; border-radius:50%; border:0; padding:3px; pointer-events:auto; cursor:pointer; display:none;\n    background:conic-gradient(var(--c,#9FD8FF) var(--p,0%), rgba(26,22,34,.62) 0); box-shadow:0 5px 0 rgba(0,0,0,.34), 0 0 0 3px rgba(245,184,32,.92), 0 0 18px var(--glow,rgba(0,0,0,0)); color:#fff; font-family:\"Lilita One\",sans-serif; -webkit-tap-highlight-color:transparent; }\n  #sky2Btn.show{ display:block; }\n  #sky2Btn .skyface{ width:100%; height:100%; border-radius:50%; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:0px;\n    background:radial-gradient(circle at 50% 26%, var(--c2,#5A86C8) 0%, #2A2433 74%); box-shadow:inset 0 -5px 0 rgba(0,0,0,.38), inset 0 3px 9px rgba(255,255,255,.2); }\n  #sky2Btn #skyImg{ position:absolute; inset:5px; width:calc(100% - 10px); height:calc(100% - 10px); border-radius:50%; object-fit:cover; }\n  #sky2Btn small{ position:relative; z-index:2; margin-top:auto; margin-bottom:6px; background:rgba(26,22,34,.72); border-radius:8px; padding:0 5px; }\n  #sky2Btn .skyico{ font-size:28px; line-height:1.05; filter:drop-shadow(0 2px 0 rgba(0,0,0,.5)) drop-shadow(0 0 8px var(--c,#9FD8FF)); }\n  #sky2Btn small{ font-size:8.5px; letter-spacing:.7px; color:#FFE9A8; text-shadow:0 1px 0 rgba(0,0,0,.65); }\n  #sky2Btn.ready{ animation:skyPulse 1.7s ease-in-out infinite; }\n  @keyframes skyPulse{ 0%,100%{ transform:scale(1) } 50%{ transform:scale(1.075) } }\n  #sky2Btn:disabled .skyface{ filter:grayscale(.55) brightness(.76); }\n  #ultBtn{ position:absolute; right:12px; bottom:calc(env(safe-area-inset-bottom) + 92px); width:84px; height:84px; border-radius:50%; border:0; padding:0; pointer-events:auto; cursor:pointer;\n    background:conic-gradient(#FFD34D var(--p,0%), rgba(31,28,40,.55) 0); box-shadow:0 5px 0 rgba(0,0,0,.3); display:none; touch-action:manipulation; }\n  #ultBtn img{ width:64px; height:64px; border-radius:50%; object-fit:cover; display:block; margin:10px auto 0; filter:grayscale(.75) brightness(.8); }\n  #ultBtn small{ position:absolute; left:0; right:0; bottom:-2px; font-family:\"Lilita One\",sans-serif; font-size:12px; color:#fff; text-shadow:0 2px 0 rgba(0,0,0,.6); }\n  #ultBtn.ready{ animation:ultpulse 1.2s ease-in-out infinite; }\n  #ultBtn.ready img{ filter:none; }\n  #ultBtn:active{ transform:scale(.94); }\n  @keyframes ultpulse{ 50%{ box-shadow:0 5px 0 rgba(0,0,0,.3), 0 0 0 8px rgba(255,211,77,.35) } }\n  #armBtn{ position:absolute; left:10px; bottom:calc(env(safe-area-inset-bottom) + 18px); pointer-events:auto; font-family:\"Lilita One\",sans-serif; font-size:17px; color:#fff;\n    background:linear-gradient(#5AA8F0,#2F6FC0); border:0; border-radius:14px; padding:11px 14px; box-shadow:0 5px 0 #1D4E8C, 0 8px 16px rgba(0,0,0,.25); cursor:pointer; touch-action:manipulation; display:none; }\n  #armBtn.dim{ filter:grayscale(.6); opacity:.8; }\n  #armBtn:active{ transform:translateY(3px); box-shadow:0 2px 0 #1D4E8C; }\n  #lefttop{ display:flex; gap:6px; align-items:flex-start; min-width:0; flex:1 1 auto; }\n  #avatar{ width:44px; height:44px; border-radius:12px; border:2px solid #fff; box-shadow:0 2px 0 rgba(0,0,0,.25); object-fit:cover; }\n  .fuseh{ margin:10px 2px 6px; font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:17px; color:#2A2433; }\n  .fusehint{ margin:0 2px 8px; font-size:12px; font-weight:800; color:#56655A; }\n  .skyicon img{ width:100%; height:100%; border-radius:12px; display:block; }\n  .loadico{ width:40px; height:40px; border-radius:10px; border:2px solid #F5B820; }\n  .skyicon{ width:54px; height:54px; margin:0 auto 4px; border-radius:14px; display:flex; align-items:center; justify-content:center; font-size:30px; color:#fff; background:radial-gradient(circle at 50% 30%, var(--c) 0%, #2A2433 78%); border:2px solid #F5B820; box-shadow:0 3px 0 rgba(0,0,0,.3), 0 0 14px var(--c); }\n  .sky2card.eq{ outline:3px solid #F5B820; }\n  .skyrow{ display:flex; flex-direction:column; gap:4px; }\n  .fuserow{ display:flex; flex-wrap:wrap; gap:6px; margin-bottom:8px; }\n  .fusepick .spr{ height:56px; width:auto; min-width:46px; }\n  .fusepick i{ font-size:9px; font-style:normal; color:#7A6E62; }\n  .fusepreview{ display:flex; align-items:flex-end; justify-content:center; gap:6px; margin-bottom:6px; }\n  .fusepreview .spr{ height:64px; width:auto; min-width:52px; }\n  .fusepreview .plus{ font-family:\"Lilita One\",sans-serif; font-size:19px; color:#8A5A0A; }\n  .fusepick{ border:2px solid #E3D9C6; border-radius:14px; background:#FFFDF6; padding:5px 6px; display:flex; flex-direction:column; align-items:center; gap:2px; font-family:\"Nunito Sans\",sans-serif; font-weight:800; font-size:10.5px; color:#2A2433; cursor:pointer; }\n  .fusepick.on{ border-color:#F5B820; box-shadow:0 0 0 3px rgba(245,184,32,.35); }\n  .fusepick.done{ opacity:.9; border-color:#9FD8FF; }\n  .fusepanel{ background:#FFFDF6; border:2px solid #F5B820; border-radius:16px; padding:10px; text-align:center; margin-bottom:8px; }\n  .fusestyle{ display:flex; gap:8px; justify-content:center; margin:8px 0 4px; }\n  .fusestyle .hbtn small{ display:block; font-size:9.5px; opacity:.85; font-weight:800; }\n  #map .gk-panel{ background:rgba(255,253,246,.97); color:#2A2433; border-radius:18px; padding:14px 12px 12px; margin-top:10px; box-shadow:0 4px 0 rgba(0,0,0,.18), 0 8px 22px rgba(20,14,30,.18); text-align:left; }\n  #map .gk-head{ display:flex; align-items:flex-start; justify-content:space-between; gap:10px; }\n  #map .gk-row{ display:flex; align-items:baseline; justify-content:space-between; gap:8px; margin-bottom:8px; }\n  #map .gk-title{ font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:19px; line-height:1.15; color:#2A2433; letter-spacing:.2px; text-shadow:none; margin:0 0 3px; }\n  #map .gk-title.sm{ font-size:15.5px; margin-bottom:8px; }\n  #map .gk-row .gk-title.sm{ margin:0; }\n  #map .gk-sub{ font-family:\"Nunito Sans\",sans-serif; font-weight:700; font-size:12.5px; line-height:1.4; color:#6B6157; text-shadow:none; max-width:44ch; }\n  #map .gk-count{ font-family:\"Nunito Sans\",sans-serif; font-weight:800; font-size:11.5px; color:#8A6A2A; background:#FBF0D6; border-radius:999px; padding:3px 9px; }\n  #map .gk-wallet{ flex:0 0 auto; display:flex; align-items:center; gap:5px; background:#2A2433; color:#fff; font-family:\"Lilita One\",sans-serif; font-size:15px; border-radius:999px; padding:5px 11px 5px 8px; }\n  #map .gk-coin{ display:inline-block; width:13px; height:13px; border-radius:50%; background:radial-gradient(circle at 35% 35%,#FFE59A,#F5B820 60%,#B8860B); box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.45); margin-right:2px; }\n  #map .gk-campHead{ margin:0 0 10px; }\n  #map .gk-jade{ display:inline-block; width:12px; height:12px; margin-left:4px; vertical-align:-1px; background:linear-gradient(135deg,#9FE8FF,#3BA4E8); transform:rotate(45deg); border-radius:2px; box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.55); }\n  #map .gk-wallet .gk-jade{ margin:0 2px 0 0; }\n  #map .gk-steps{ display:flex; flex-wrap:wrap; gap:6px; margin-top:10px; }\n  #map .gk-steps span{ display:inline-flex; align-items:center; gap:6px; background:#F4EBD8; color:#5A4A2E; border-radius:999px; padding:4px 10px 4px 4px; font-family:\"Nunito Sans\",sans-serif; font-weight:800; font-size:11.5px; }\n  #map .gk-steps b{ width:20px; height:20px; border-radius:50%; background:#F5B820; color:#2A2433; display:inline-flex; align-items:center; justify-content:center; font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:12px; }\n  #map .gk-grid{ display:grid; grid-template-columns:repeat(auto-fill,minmax(102px,1fr)); gap:8px; }\n  #map .gk-grid.wide{ grid-template-columns:repeat(auto-fill,minmax(138px,1fr)); margin-top:10px; }\n  #map .gk-card{ position:relative; display:flex; flex-direction:column; align-items:center; gap:4px; background:#fff; border:2px solid #EADFC9; border-radius:14px; padding:9px 7px 8px; text-align:center; box-shadow:0 3px 0 rgba(0,0,0,.12); font-family:\"Nunito Sans\",sans-serif; color:#2A2433; }\n  #map button.gk-card{ cursor:pointer; -webkit-tap-highlight-color:transparent; transition:transform .12s ease, border-color .12s ease; }\n  #map button.gk-card:active{ transform:translateY(2px); }\n  #map .gk-card .spr{ height:64px; width:auto; max-width:100%; }\n  #map .gk-card.on{ border-color:#F5B820; box-shadow:0 0 0 3px rgba(245,184,32,.4), 0 3px 0 rgba(0,0,0,.12); }\n  #map .gk-card.fused{ border-color:#BFE3FA; background:linear-gradient(180deg,#F4FAFF,#fff 55%); }\n  #map .gk-card.fused.on{ border-color:#F5B820; }\n  #map .gk-card.eq{ border-color:var(--c,#F5B820); box-shadow:0 0 0 3px color-mix(in srgb, var(--c,#F5B820) 35%, transparent), 0 3px 0 rgba(0,0,0,.12); }\n  #map .gk-name{ font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:13px; line-height:1.15; min-height:2.3em; display:flex; align-items:center; justify-content:center; text-shadow:none; overflow-wrap:anywhere; }\n  #map .gk-tag{ font-size:10.5px; font-weight:800; color:#857868; line-height:1.2; text-transform:capitalize; }\n  #map .gk-desc{ font-size:11px; font-weight:700; color:#5E554B; line-height:1.35; min-height:4.05em; }\n  #map .gk-stat{ display:flex; gap:5px; justify-content:center; flex-wrap:wrap; }\n  #map .gk-stat span{ font-size:10.5px; font-weight:800; color:#2F7D3A; background:#EAF6EA; border-radius:999px; padding:2px 7px; }\n  #map .gk-lv{ display:flex; gap:4px; }\n  #map .gk-lv i{ width:16px; height:5px; border-radius:3px; background:#E8DFCF; }\n  #map .gk-lv i.on{ background:var(--c,#F5B820); }\n  #map .gk-icon{ width:62px; height:62px; border-radius:15px; overflow:hidden; border:2px solid #F5B820; box-shadow:0 3px 0 rgba(0,0,0,.2), 0 0 14px color-mix(in srgb, var(--c) 55%, transparent); display:flex; align-items:center; justify-content:center; font-size:30px; background:#2A2433; color:#fff; }\n  #map .gk-icon img{ width:100%; height:100%; object-fit:cover; display:block; }\n  #map .gk-badge{ position:absolute; top:-7px; left:-7px; width:22px; height:22px; border-radius:50%; background:#F5B820; color:#2A2433; font-family:\"Lilita One\",sans-serif; font-size:12.5px; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 0 rgba(0,0,0,.25); }\n  #map .gk-ribbon{ position:absolute; top:6px; right:6px; font-size:8.5px; font-weight:900; letter-spacing:.6px; text-transform:uppercase; color:#fff; background:#3C8FD6; border-radius:6px; padding:2px 5px; }\n  #map .gk-card.sky .gk-ribbon{ background:var(--c); color:#2A2433; }\n  #map .gk-btn{ width:100%; border:0; border-radius:11px; padding:7px 6px; font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:12.5px; line-height:1.15; cursor:pointer; box-shadow:0 3px 0 rgba(0,0,0,.22); touch-action:manipulation; margin-top:auto; }\n  #map .gk-btn:active{ transform:translateY(2px); box-shadow:0 1px 0 rgba(0,0,0,.22); }\n  #map .gk-btn.gold{ background:linear-gradient(180deg,#FFD866,#F5B820); color:#3A2A08; }\n  #map .gk-btn.blue{ background:linear-gradient(180deg,#7CC4FF,#3B8FE0); color:#fff; }\n  #map .gk-btn.ghost{ background:#EFE8DA; color:#8A7F72; box-shadow:none; cursor:default; }\n  #map .gk-btn.dim{ filter:grayscale(.45) brightness(.92); }\n  #map .gk-btn.big{ padding:11px 8px; font-size:15px; }\n  #map .gk-btn small{ display:block; font-family:\"Nunito Sans\",sans-serif; font-weight:800; font-size:10.5px; opacity:.8; margin-top:2px; }\n  #map .gk-btnrow{ display:grid; grid-template-columns:1fr 1fr; gap:6px; width:100%; margin-top:auto; }\n  #map .gk-btnstack{ display:flex; flex-direction:column; gap:6px; width:100%; margin-top:auto; }\n  #map .gk-btnstack .gk-btn{ margin-top:0; }\n  #map .gk-stat span{ white-space:nowrap; }\n  #map .gk-btnrow.two{ margin-top:12px; gap:8px; }\n  #map .gk-empty{ border:2px dashed #DCCFB6; border-radius:14px; padding:18px 12px; text-align:center; font-weight:800; font-size:12.5px; color:#8A7F72; }\n  #map .gk-preview{ display:flex; align-items:center; justify-content:center; gap:8px; margin:4px 0 10px; }\n  #map .gk-mini{ display:flex; flex-direction:column; align-items:center; gap:3px; width:88px; }\n  #map .gk-mini .spr{ height:70px; width:auto; max-width:100%; }\n  #map .gk-mini span{ font-size:10.5px; font-weight:800; color:#5E554B; text-align:center; line-height:1.2; }\n  #map .gk-mini.result span{ color:#2A2433; font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:12.5px; }\n  #map .gk-op{ font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:22px; color:#C9A24A; }\n  #map .gk-table{ display:grid; grid-template-columns:auto 1fr; gap:6px 14px; background:#FBF6EC; border-radius:12px; padding:10px 12px; font-size:12px; }\n  #map .gk-table span{ color:#7A6E62; font-weight:800; }\n  #map .gk-table b{ color:#2A2433; font-weight:900; text-align:right; display:flex; align-items:center; justify-content:flex-end; gap:6px; }\n  #map .gk-swatch{ width:14px; height:14px; border-radius:4px; display:inline-block; box-shadow:inset 0 0 0 1px rgba(0,0,0,.15); }\n  #map .gk-note{ text-align:center; margin-top:8px; font-size:11.5px; font-weight:800; color:#7A6E62; }\n  #roster{ display:flex; gap:4px; flex-wrap:wrap; max-width:min(52vw,300px); row-gap:3px; max-height:70px; overflow:hidden; }\n  #roster span{ flex:0 0 auto; }\n  #roster img{ width:26px; height:26px; }\n  #roster span{ position:relative; display:inline-block; }\n  #roster img{ width:28px; height:28px; border-radius:8px; border:2px solid #fff; object-fit:cover; display:block; }\n  #roster b{ position:absolute; right:-4px; bottom:-5px; background:#2A2433; color:#fff; border-radius:8px; font-size:11px; padding:0 4px; font-family:\"Lilita One\",sans-serif; font-weight:400; }\n  #breakCard{ position:absolute; left:50%; top:calc(env(safe-area-inset-top) + 142px); transform:translateX(-50%) translateY(-8px); width:min(86vw,340px); background:rgba(255,252,245,.97); color:#2A2433;\n    border-radius:16px; padding:10px 14px; text-align:center; box-shadow:0 6px 20px rgba(0,0,0,.25); opacity:0; transition:opacity .3s, transform .3s; }\n  #breakCard.show{ opacity:1; transform:translateX(-50%); }\n  #breakCard h4{ margin:0; font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:20px; color:#7A4E12; }\n  #breakCard .coins{ display:flex; justify-content:center; gap:14px; margin:6px 0 4px; font-family:\"Lilita One\",sans-serif; font-size:18px; }\n  #breakCard .coins i{ display:inline-block; width:16px; height:16px; border-radius:50%; background:var(--gold); box-shadow:inset 0 -2px 0 var(--gold-deep); vertical-align:-2px; margin-right:4px; }\n  #breakCard .foes{ font-family:\"Nunito Sans\",sans-serif; font-weight:800; font-size:12px; color:#6B6358; display:flex; align-items:center; justify-content:center; gap:6px; }\n  #breakCard .foes img{ width:26px; height:26px; border-radius:50%; border:2px solid #C62828; object-fit:cover; }\n  #intro img{ width:118px; height:118px; border-radius:50%; border:4px solid #fff; box-shadow:0 0 0 4px #C62828, 0 10px 24px rgba(0,0,0,.35); object-fit:cover; display:block; margin:0 auto 8px; }\n  #bossbar img{ width:30px; height:30px; border-radius:50%; border:2px solid #fff; vertical-align:middle; margin-right:6px; object-fit:cover; }\n  .stage img{ width:46px; height:46px; border-radius:50%; object-fit:cover; border:2px solid #E2D6C2; flex:0 0 46px; }\n  .heroart{ width:120px; height:120px; border-radius:50%; border:4px solid #fff; box-shadow:0 8px 20px rgba(0,0,0,.3); object-fit:cover; margin-bottom:10px; }\n  .coinTable{ box-sizing:border-box; background:rgba(255,252,245,.96); color:#2A2433; border-radius:14px; padding:10px 14px; width:100%; max-width:380px; margin:0 auto 12px; font-family:\"Nunito Sans\",sans-serif; font-weight:800; font-size:14px; text-align:left; }\n  .coinTable div{ display:flex; justify-content:space-between; padding:3px 0; }\n  .coinTable .tot{ border-top:2px dashed #E2D6C2; margin-top:4px; padding-top:6px; font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:19px; color:#7A4E12; }\n  .shopgrid{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px; }\n  @media (min-width:560px){ .shopgrid{ grid-template-columns:repeat(4,minmax(0,1fr)); } }\n  .shopgrid .perk{ margin:0; flex-direction:column; align-items:flex-start; min-width:0; }\n  .shopgrid .perk span{ white-space:normal; }\n  .endwrap{ width:100%; max-width:460px; margin:auto 0; }\n  .homebar{ display:flex; justify-content:space-between; align-items:center; gap:8px; background:rgba(255,252,245,.96); color:#2A2433; border-radius:16px; padding:8px 12px; margin-bottom:6px; box-shadow:0 4px 0 rgba(0,0,0,.25); }\n  .homehero{ display:flex; align-items:center; gap:10px; text-align:left; }\n  .homehero small{ display:block; font-weight:800; font-size:11px; color:#6B6358; }\n  .homehero b{ font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:18px; }\n  .homehero .spr{ height:58px; }\n  .wallet{ display:flex; flex-direction:column; gap:3px; align-items:flex-end; font-family:\"Lilita One\",sans-serif; font-size:18px; }\n  .wallet span{ background:#2A2433; color:#fff; border-radius:999px; padding:2px 12px; }\n  .homemsg{ min-height:0; font-weight:800; font-size:14px; color:#FFE27A; text-shadow:0 2px 0 rgba(0,0,0,.4); margin:2px 0 4px; }\n  #map,#end{ justify-content:flex-start; }\n  .tabs{ display:grid; grid-template-columns:repeat(3,1fr); gap:6px; margin-bottom:8px; position:sticky; top:-18px; z-index:3; padding:8px; background:linear-gradient(rgba(60,40,70,.94),rgba(60,40,70,.82)); border-radius:14px; }\n  .tab{ font-family:\"Lilita One\",sans-serif; font-size:15px; border:0; border-radius:12px; padding:9px 4px; background:rgba(255,255,255,.25); color:#fff; cursor:pointer; touch-action:manipulation; }\n  .tab.on{ background:#FFE06B; color:#3A2600; box-shadow:0 3px 0 #A8760A; }\n  .tabpane.hide{ display:none; }\n  .panehint{ font-size:13px; margin:6px 0 0; max-width:none; }\n  .cardlist{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px; }\n  @media (min-width:560px){ .cardlist{ grid-template-columns:repeat(4,minmax(0,1fr)); } }\n  .hcard{ position:relative; display:flex; flex-direction:column; align-items:center; justify-content:flex-end; gap:1px; background:#fff; color:#2A2433; border-radius:14px; padding:6px 4px 5px; text-align:center; box-shadow:0 3px 0 rgba(0,0,0,.22); border:2px solid transparent; }\n  .hcard.eq{ border-color:#5CC23F; }\n  .hcard .spr{ height:62px; max-width:100%; }\n  .spr.crop.spr-chochin{aspect-ratio:0.840;background-size:500% 111.2%;background-position:0 100%;animation:spr5c 1.5s step-end infinite;} .spr.crop.spr-kane{aspect-ratio:0.882;background-size:500% 120.5%;background-position:0 100%;animation:spr5c 1.5s step-end infinite;} .spr.crop.spr-karakasa{aspect-ratio:0.796;background-size:500% 123.0%;background-position:0 100%;animation:spr5c 1.5s step-end infinite;} .spr.crop.spr-ungai{aspect-ratio:0.942;background-size:500% 112.0%;background-position:0 100%;animation:spr5c 1.5s step-end infinite;} .spr.crop.spr-orizuru{aspect-ratio:1.170;background-size:500% 109.3%;background-position:0 100%;animation:spr5c 1.5s step-end infinite;} .spr.crop.spr-daruma{aspect-ratio:0.720;background-size:500% 152.9%;background-position:0 100%;animation:spr5c 1.5s step-end infinite;} .spr.crop.spr-biwa{aspect-ratio:0.859;background-size:500% 137.9%;background-position:0 100%;animation:spr5c 1.5s step-end infinite;} .spr.crop.spr-okina{aspect-ratio:0.905;background-size:500% 101.4%;background-position:0 100%;animation:spr5c 1.5s step-end infinite;} .spr.crop.spr-kotoryu{aspect-ratio:1.098;background-size:500% 112.4%;background-position:0 100%;animation:spr5c 1.5s step-end infinite;} .spr.crop.spr-tsukumo{aspect-ratio:0.843;background-size:500% 122.5%;background-position:0 100%;animation:spr5c 1.5s step-end infinite;} .hcard.div .spr{ height:104px; max-width:100%; } .loadhero.div .spr{ height:82px; } .spr.crop.spr-wata{aspect-ratio:0.797;background-size:500% 127.9%;background-position:0 100%;animation:spr5c 1.5s step-end infinite;} .spr.crop.spr-oyama{aspect-ratio:0.702;background-size:500% 123.8%;background-position:0 100%;animation:spr5c 1.5s step-end infinite;} .spr.crop.spr-kurao{aspect-ratio:0.611;background-size:500% 117.2%;background-position:0 100%;animation:spr5c 1.5s step-end infinite;} .spr.crop.spr-magatsu{aspect-ratio:0.794;background-size:500% 140.4%;background-position:0 100%;animation:spr5c 1.5s step-end infinite;} .spr.crop.spr-ryugu{aspect-ratio:0.736;background-size:500% 133.3%;background-position:0 100%;animation:spr5c 1.5s step-end infinite;}\n  .hcard b{ font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:12px; line-height:1.15; }\n  .rtag{ display:inline-block; font-size:8px; font-weight:800; color:#fff; border-radius:5px; padding:0 5px; margin:1px 0 2px; text-transform:uppercase; letter-spacing:.4px; }\n  .rtag.Starter{ background:#8C8499 } .rtag.Rare{ background:#3E8FD6 } .rtag.Epic{ background:#8E4FD6 } .rtag.Legendary{ background:#E0A21A } .rtag.Mythic{ background:linear-gradient(90deg,#D8342C,#8E4FD6) } .rtag.Divine{ background:linear-gradient(90deg,#E8A317,#FF7A2A,#3E8FD6); color:#fff } .rtag.KaijuGod{ background:linear-gradient(90deg,#B3121F,#FF5A1F,#FFC93C); color:#fff; text-shadow:0 1px 0 rgba(0,0,0,.5) } .rdot.KaijuGod{ background:linear-gradient(90deg,#B3121F,#FF5A1F,#FFC93C) } \n  .rdot{ position:absolute; left:5px; top:5px; width:9px; height:9px; border-radius:50%; }\n  .rdot.Starter{ background:#8C8499 } .rdot.Rare{ background:#3E8FD6 } .rdot.Epic{ background:#8E4FD6 } .rdot.Legendary{ background:#E0A21A } .rdot.Mythic{ background:linear-gradient(90deg,#D8342C,#8E4FD6) } .rdot.Divine{ background:linear-gradient(90deg,#E8A317,#FF7A2A,#3E8FD6) }\n  .hcard .rar{ display:inline-block; font-size:10px; font-weight:800; color:#fff; border-radius:6px; padding:1px 6px; margin-left:4px; vertical-align:2px; text-transform:uppercase; letter-spacing:.5px; }\n  .rar.Starter{ background:#8C8499; } .rar.Rare{ background:#3E8FD6; } .rar.Epic{ background:#8E4FD6; } .rar.Legendary{ background:#E0A21A; } .rar.Mythic{ background:linear-gradient(90deg,#D8342C,#8E4FD6); }\n  .hcard small{ display:block; font-size:9.5px; font-weight:700; color:#4A4453; line-height:1.2; }\n  .hcard .atk{ color:#2A2433; margin:1px 0 2px; }\n  .hcard .pas{ color:#3E8A26; }\n  .hcard .nums{ color:#8A7F72; font-size:9px; margin-top:1px; }\n  .hcard .pas{ color:#3E8A26; font-weight:800; }\n  .stat{ display:grid; grid-template-columns:34px 1fr; align-items:center; gap:4px; font-size:10px; font-weight:800; color:#6B6358; margin-top:2px; }\n  .stat i{ display:block; height:6px; background:#EEE7DA; border-radius:4px; overflow:hidden; }\n  .stat i::after{ content:\"\"; display:block; height:100%; width:var(--v); background:linear-gradient(90deg,#F5B820,#E0701A); }\n  .hbtn{ width:100%; font-family:\"Lilita One\",sans-serif; font-size:11.5px; border:0; border-radius:10px; padding:5px 3px; cursor:pointer; touch-action:manipulation; margin-top:3px; line-height:1.15; }\n  .hbtn.buy{ background:linear-gradient(#FFE06B,#F5B820); color:#3A2600; box-shadow:0 4px 0 #A8760A; }\n  .hbtn.buy.poor{ filter:grayscale(.5); opacity:.75; }\n  .hbtn.equip{ background:linear-gradient(#7BE35A,#43A62A); color:#fff; box-shadow:0 4px 0 #2E7A1C; }\n  .hbtn.eqd,.hbtn.own{ background:#EEE7DA; color:#6B6358; cursor:default; }\n  .hbtn.lock{ background:#D9D3E0; color:#6B6358; cursor:default; font-size:12px; }\n  .hbtn:active:not([disabled]){ transform:translateY(3px); box-shadow:none; }\n  .spr{ background-size:300% 100%; background-repeat:no-repeat; background-position:0 0; animation:sprwalk 1.05s steps(3) infinite; }\n  @keyframes sprwalk{ to{ background-position:150% 0; } }\n  #auth{ position:fixed; inset:0; z-index:26; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:20px; text-align:center; gap:10px;\n    background:linear-gradient(180deg, rgba(255,240,248,.10) 0%, rgba(31,28,40,.62) 55%, rgba(31,28,40,.88) 100%); background-size:cover; background-position:center; color:#fff; }\n  #auth.hide{ display:none; }\n  #auth h2{ font-family:\"Lilita One\",sans-serif; font-weight:400; font-size:30px; margin:0; text-shadow:0 3px 0 rgba(0,0,0,.4); }\n  #auth p{ font-size:14px; font-weight:800; max-width:32ch; margin:0 0 4px; }\n  #auth input{ width:min(88vw,320px); font-size:16px; font-family:\"Nunito Sans\",sans-serif; font-weight:800; padding:12px 14px; border-radius:12px; border:0; box-shadow:0 3px 0 rgba(0,0,0,.25); }\n  #auth .linkbtn{ background:none; border:0; color:#FFE27A; font:800 14px \"Nunito Sans\",sans-serif; text-decoration:underline; cursor:pointer; padding:4px 8px; }\n  #auth .authshow{ display:flex; align-items:center; gap:6px; font-size:13px; font-weight:800; cursor:pointer; }\n  #auth .authshow input{ width:auto; box-shadow:none; padding:0; margin:0; }\n  #auth .hide{ display:none; }\n  #authMsg{ min-height:20px; font-weight:800; font-size:13px; color:#FFE27A; max-width:34ch; }\n  .authrow{ display:flex; gap:8px; flex-wrap:wrap; justify-content:center; }\n  #acctBtn{ font-family:\"Lilita One\",sans-serif; font-size:13px; border:0; border-radius:10px; padding:6px 10px; background:#2A2433; color:#fff; cursor:pointer; }\n  .cloud{ font-size:11px; font-weight:800; color:#6B6358; }\n  #streamTag{ position:fixed; left:50%; transform:translateX(-50%); bottom:calc(env(safe-area-inset-bottom) + 10px); z-index:30; display:none; pointer-events:none;\n    font-family:\"Nunito Sans\",sans-serif; font-weight:800; font-size:12px; color:#fff; background:rgba(42,36,51,.8); border-radius:999px; padding:5px 14px; }\n  #grade{ position:fixed; inset:0; pointer-events:none; z-index:6; mix-blend-mode:soft-light; opacity:0; transition:opacity .6s, background .6s; }\n  #vig{ position:fixed; inset:0; pointer-events:none; z-index:7; background:radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,.34) 100%); opacity:0; transition:opacity .6s; }\n  #err{ position:fixed; inset:0; display:none; align-items:center; justify-content:center; padding:24px; text-align:center; z-index:50; background:#CFE9F5; color:#1F2B22; font-weight:800; }\n";document.head.appendChild(st);var w=document.createElement('div');w.innerHTML="\n<div id=\"game\"></div>\n<div id=\"touch\"></div>\n<div id=\"labels\"></div>\n<div id=\"nums\"></div>\n<div id=\"joy\"><div id=\"knob\"></div></div>\n<div id=\"hud\">\n  <div id=\"topbar\">\n    <div id=\"lefttop\"><img id=\"avatar\" alt=\"Hero\"><div><div id=\"wave\"><span id=\"waveTitle\">Stage 1</span><small id=\"waveNext\">Get ready</small></div><div id=\"roster\" style=\"margin-top:5px\"></div></div></div>\n    <div id=\"res\">\n      <div class=\"pill\" id=\"coinPill\"><i></i><span id=\"coinTxt\">0</span></div>\n      <div class=\"pill ing\" id=\"ingPill\" style=\"display:none\"><i></i><span id=\"ingTxt\">0</span></div>\n      <div class=\"pill sq\" id=\"sqPill\"><i>\u2694\ufe0f</i><span id=\"sqTxt\">0/10</span></div>\n    </div>\n  </div>\n  <div id=\"keepbar\">Castle<div class=\"bar\"><div class=\"fill\" id=\"keepFill\"></div></div></div>\n  <div id=\"bossbar\"><img id=\"bossImg\" alt=\"\"><span id=\"bossName\">Boss</span><div class=\"bar\"><div class=\"fill\" id=\"bossFill\"></div></div></div>\n  <div id=\"toast\"></div>\n  <div id=\"breakCard\"></div>\n  <div id=\"intro\"><img id=\"introImg\" alt=\"\"><small>STAGE BOSS</small><div id=\"introName\"></div></div>\n  <div id=\"zoom\"><button class=\"zbtn\" id=\"audioBtn\" aria-label=\"Cycle music and sound\" style=\"font-size:18px\">\ud83c\udfb5</button><button class=\"zbtn\" id=\"zIn\" aria-label=\"Zoom in\">+</button><button class=\"zbtn\" id=\"zOut\" aria-label=\"Zoom out\">\u2212</button></div>\n  <button id=\"armBtn\" aria-label=\"Open armory upgrades\">\ud83d\udee1\ufe0f Upgrades</button>\n  <button id=\"pauseBtn\" aria-label=\"Pause the game\">\u23f8</button>\n  <div id=\"pausedTag\">Paused</div>\n  <button id=\"spdBtn\" aria-label=\"Change game speed\"><b id=\"spdTxt\">1\u00d7</b><small>speed</small></button>\n  <button id=\"etBtn\" aria-label=\"Build elemental towers\"><span class=\"eticon\"></span>Towers</button>\n  <button id=\"ultBtn\" aria-label=\"Use hero special attack\"><img alt=\"\"><small>READY</small></button>\n  <button id=\"sky2Btn\" aria-label=\"Use second special attack from the sky\"><span class=\"skyface\"><img id=\"skyImg\" alt=\"\"><small>SKY</small></span></button>\n  <button id=\"callWave\" aria-label=\"Call the next wave early\">Call wave<small></small></button>\n</div>\n<div id=\"armory\" role=\"dialog\" aria-label=\"Armory upgrades\">\n  <header style=\"display:flex;justify-content:space-between;align-items:center;font-size:15px;padding:0 4px\"><div>Upgrades<small style=\"font-size:10px\">Game paused \u00b7 tap a group, then an upgrade</small></div><button class=\"x\" id=\"armClose\" style=\"width:30px;height:30px;font-size:15px\" aria-label=\"Close upgrades\">\u2715</button></header>\n  <div id=\"armBody\"></div>\n</div>\n\n<div id=\"auth\" class=\"hide\">\n  <h2>Goldstack Keep</h2>\n  <p id=\"authIntro\">Log in to keep your heroes, coins and stage progress on any device.</p>\n  <input id=\"authEmail\" type=\"email\" autocomplete=\"email\" placeholder=\"Email\" aria-label=\"Email\">\n  <input id=\"authPass\" type=\"password\" autocomplete=\"current-password\" placeholder=\"Password (6+ characters)\" aria-label=\"Password\">\n  <div id=\"authMsg\"></div>\n  <label class=\"authshow\"><input type=\"checkbox\" id=\"authShow\"> Show password</label>\n  <div class=\"authrow\" id=\"authRow\"><button class=\"btn\" id=\"loginBtn\">Log in</button><button class=\"btn alt\" id=\"signupBtn\">Create account</button></div>\n  <div class=\"authrow hide\" id=\"resetRow\"><button class=\"btn\" id=\"newPassBtn\">Save new password</button></div>\n  <button class=\"linkbtn\" id=\"forgotBtn\">Forgot password?</button>\n  <button class=\"btn alt\" id=\"guestBtn\" style=\"font-size:18px\">Play as guest</button>\n</div>\n<div id=\"cardPick\"><h3>Choose a battle card</h3><p>One is yours for the rest of this run</p><div id=\"cardRow\"></div></div>\n<div id=\"streamTag\"></div><div id=\"grade\"></div><div id=\"vig\"></div>\n<div class=\"screen\" id=\"title\">\n  <img class=\"heroart\" id=\"titleHero\" alt=\"Hero portrait\">\n  <h1>Goldstack<br>Keep</h1>\n  <p>Carry the gold. Raise the wall. Defend 75 lands from the oni horde.</p>\n  <button class=\"btn\" id=\"startBtn\">Begin</button>\n  <div class=\"hint\">New here? Your first battle shows you how to play, one step at a time.</div>\n</div>\n<div class=\"screen hide\" id=\"map\">\n  <div class=\"mapwrap\">\n    <div class=\"homebar\">\n      <div class=\"homehero\"><div class=\"spr\" id=\"homeHeroSpr\"></div><div><small>Your hero</small><b id=\"homeHeroName\">Ronin Archer</b></div></div>\n      <div><div class=\"wallet\"><span title=\"Treasury coins\">\ud83e\ude99 <b id=\"walCoins\">0</b></span><span title=\"Spirit Jade\">\ud83d\udca0 <b id=\"walJade\">0</b></span></div><div class=\"cloud\" id=\"cloudTxt\" style=\"text-align:right;margin-top:4px\"></div><div style=\"text-align:right;margin-top:3px\"><button id=\"acctBtn\">Sign in</button></div></div>\n    </div>\n    <div id=\"homeMsg\" class=\"homemsg\"></div>\n    <div class=\"tabs\" role=\"tablist\">\n      <button class=\"tab on\" data-tab=\"stages\" role=\"tab\">Stages</button><button class=\"tab\" data-tab=\"heroes\" role=\"tab\">Heroes</button><button class=\"tab\" data-tab=\"recruits\" role=\"tab\">Recruits</button><button class=\"tab\" data-tab=\"specials\" role=\"tab\">Specials</button><button class=\"tab\" data-tab=\"fusion\" role=\"tab\">Fusion</button><button class=\"tab\" data-tab=\"camp\" role=\"tab\">War Camp</button>\n    </div>\n    <div class=\"tabpane\" id=\"tab-stages\"><div id=\"stageList\"></div><p class=\"panehint\">Win stages to earn \ud83e\ude99 coins and \ud83d\udca0 Spirit Jade.</p></div>\n    <div class=\"tabpane hide\" id=\"tab-heroes\"><div id=\"heroList\" class=\"cardlist\"></div></div>\n    <div class=\"tabpane hide\" id=\"tab-recruits\"><div id=\"unitList\" class=\"cardlist\"></div></div>\n    <div class=\"tabpane hide\" id=\"tab-specials\"><div id=\"skyShop\"></div></div><div class=\"tabpane hide\" id=\"tab-fusion\"><div id=\"fuseBox\"></div></div><div class=\"tabpane hide\" id=\"tab-camp\"><div class=\"perks\"><div class=\"gk-panel gk-campHead\"><div class=\"gk-head\"><div><div class=\"gk-title\">War Camp</div><div class=\"gk-sub\">Permanent upgrades that carry into every stage. Each has 10 levels.</div></div><div class=\"gk-wallet\"><span class=\"gk-coin\"></span><span id=\"honorTxt\">0</span></div></div></div><div id=\"perkList\" class=\"shopgrid\"></div></div></div>\n  </div>\n</div>\n<div class=\"screen hide\" id=\"end\">\n  <div class=\"endwrap\">\n  <h1 id=\"endTitle\">Victory</h1>\n  <div class=\"bigstars\" id=\"endStars\"></div>\n  <div class=\"stats\" id=\"endStats\"></div>\n  <div class=\"coinTable\" id=\"endCoins\"></div>\n  <div><button class=\"btn\" id=\"nextBtn\">Next stage</button><button class=\"btn alt\" id=\"retryBtn\">Retry</button><button class=\"btn alt\" id=\"mapBtn\">Home</button></div>\n  <div class=\"perks\"><h3>War Camp upgrades: <span id=\"endTreas\">0</span> treasury coins</h3><div id=\"endShop\" class=\"shopgrid\"></div></div>\n  </div>\n</div>\n<div id=\"err\">The game couldn't load its 3D engine. Check your connection and reopen the page.</div>\n\n";while(w.firstChild)document.body.appendChild(w.firstChild);})();
(function(){
'use strict';
if(!window.THREE){ document.getElementById('err').style.display='flex'; return; }
const T = THREE;
const SPR=(window.GKA&&GKA.SPR)||{};
const SPR_AR=(window.GKA&&GKA.SPR_AR)||{};
const ANIM=(window.GKA&&GKA.ANIM)||{};
const ANIM_META=(window.GKA&&GKA.ANIM_META)||{};
const ART=(window.GKA&&GKA.ART)||{};

/* ================================================================ data */
const KEEP = {x:0, z:-1};
const SQUAD_SPEED = 2; // hero and squad movement multiplier
const CFG = { heroSpeed:5.6, heroHp:260, heroRange:7.5, heroDmg:18, heroCd:0.5,
  towerRange:9.5, towerDmg:18.72, towerCd:0.95, tower2Dmg:28.6, tower2Cd:0.62,
  keepHp:1100, fenceHp:420, coinStep:0.11, ingotStep:0.18, stackCap:360, stackShow:0, ingotShow:0, pickupR:2.7, arrowSpeed:30, cpBase:10, cpBanner:6 };

const CLS = {
  archer:  {name:'Archer',  cp:1, hp:34,  speed:6.2, range:7,   dmg:13, cd:0.85, train:3.5, order:1},
  samurai: {name:'Samurai', cp:2, hp:120, speed:6.6, range:1.2, dmg:17, cd:0.75, train:5,   order:3},
  onmyoji: {name:'Onmyoji', cp:2, hp:30,  speed:5.6, range:8,   dmg:15, cd:1.7,  train:6,   order:0, aoe:1.7},
  ninja:   {name:'Ninja',   cp:2, hp:48,  speed:8.5, range:1.0, dmg:24, cd:1.3,  train:6,   order:2, crit:0.3},
  oniw:    {name:'Oni Warrior', cp:3, hp:280, speed:6.0, range:1.5, dmg:34, cd:1.15, train:7, order:4},
  yari:    {name:'Yari Spearman', cp:2, hp:150, speed:6.2, range:2.4, dmg:22, cd:0.9,  train:4.5, order:3},
  teppo:   {name:'Teppo Gunner',  cp:2, hp:46,  speed:5.6, range:9.5, dmg:38, cd:2.1,  train:6, order:1},
  sohei:   {name:'Sohei Monk',    cp:3, hp:320, speed:5.8, range:2.0, dmg:28, cd:1.0,  train:7, order:4},
  miko:    {name:'Miko Priestess',cp:2, hp:40,  speed:5.8, range:7.5, dmg:10, cd:2.0,  train:6, order:0, heal:14},
  tanuki:  {name:'Tanuki Bomber', cp:2, hp:60,  speed:6.0, range:8,   dmg:26, cd:2.2,  train:6, order:1, aoe:2.6},
  sumo:    {name:'Sumo Wrestler', cp:3, hp:420, speed:5.2, range:1.8, dmg:30, cd:1.1,  train:8, order:5, knock:3.2},
  kabuki:  {name:'Kabuki Dancer', cp:2, hp:70,  speed:6.2, range:7,   dmg:20, cd:1.8,  train:6, order:0, aoe:3.2, rally:0.15},
  falcon:  {name:'Falconer',      cp:2, hp:50,  speed:6.4, range:11,  dmg:30, cd:1.5,  train:6, order:1},
  kusari:  {name:'Kusarigama',    cp:2, hp:120, speed:6.6, range:3.2, dmg:26, cd:0.85, train:5, order:3, pull:true},
  komainu: {name:'Komainu',       cp:2, hp:200, speed:7.4, range:1.6, dmg:32, cd:0.8,  train:6, order:4},
  shugen:  {name:'Flame Shugenja',cp:2, hp:70,  speed:5.8, range:8,   dmg:34, cd:1.6,  train:6, order:0, aoe:2.0, el:'fire'},
  kunoichi:{name:'Frost Kunoichi',cp:2, hp:120, speed:7.8, range:1.4, dmg:30, cd:0.6,  train:6, order:2, el:'ice', crit:0.25},
  taiko:   {name:'Taiko Drummer', cp:3, hp:150, speed:5.6, range:5,   dmg:24, cd:1.8,  train:7, order:1, aoe:4.2, el:'bolt'},
  naginata:{name:'Naginata Maiden',cp:2, hp:170, speed:6.6, range:2.6, dmg:30, cd:0.9,  train:6, order:3, cleave:3},
  tate:    {name:'Shield Guard',  cp:3, hp:700, speed:5.2, range:1.6, dmg:18, cd:1.1,  train:8, order:5, taunt:6, guard:0.45},
  foxmage: {name:'Kitsune Mage',  cp:2, hp:55,  speed:6.0, range:8.5, dmg:28, cd:1.4,  train:6, order:0, aoe:2.2},
  /* v96: five more soldiers */
  duelist: {name:'Ronin Duelist',  cp:2, hp:130, speed:8.2, range:1.5, dmg:40, cd:0.7,  train:6, order:2, crit:0.35},
  tidecaller:{name:'Tide Caller',  cp:2, hp:60,  speed:5.8, range:8.5, dmg:30, cd:1.5,  train:6, order:0, aoe:2.6, el:'ice'},
  berserker:{name:'Hannya Berserker',cp:3, hp:380, speed:6.2, range:1.9, dmg:46, cd:1.2, train:8, order:5, cleave:2},
  bowmaster:{name:'Bow Master',   cp:2, hp:55,  speed:6.0, range:13,  dmg:44, cd:2.0,  train:6, order:1, crit:0.2},
  cannoneer:{name:'Ozutsu Cannoneer',cp:3, hp:90, speed:5.0, range:10, dmg:62, cd:3.0,  train:7, order:1, aoe:3.2}
};
const EN = {
  bandit:{hp:40,  speed:2.3, dmg:6,  cd:1.0, rad:0.45, loot:[2,3], aggro:3.4},
  oni:   {hp:150, speed:1.7, dmg:15, cd:1.2, rad:0.8,  loot:[5,7], aggro:3.6},
  espear:  {hp:70,  speed:2.0, dmg:9,  cd:1.3, rad:0.7,  loot:[3,4], aggro:3.9, range:1.7},
  earcher: {hp:52,  speed:2.1, dmg:9,  cd:1.8, rad:0.75, loot:[3,5], aggro:7.6, range:7.0, proj:'arrow'},
  eshaman: {hp:95,  speed:1.8, dmg:16, cd:2.6, rad:0.85,  loot:[4,6], aggro:7.2, range:6.5, proj:'fire', aoe:1.7},
  esapper: {hp:60,  speed:3.3, dmg:0,  cd:9,   rad:0.55, loot:[4,6], aggro:0, sapper:true, blast:120},
  eflier:  {hp:70,  speed:2.6, dmg:9,  cd:1.2, rad:0.6,  loot:[4,6], aggro:2.5, flier:true},
  etunnel: {hp:150, speed:2.2, dmg:16, cd:1.1, rad:0.7,  loot:[5,8], aggro:3.4, tunnel:true},
  etreasure:{hp:420,speed:4.4, dmg:0,  cd:9,   rad:0.7,  loot:[40,60], aggro:0, treasure:true},
  eshield: {hp:900, speed:1.3, dmg:28, cd:1.5, rad:1.25, loot:[6,9], aggro:3.4, armor:0.45},
  eronin:  {hp:260, speed:2.6, dmg:22, cd:1.0, rad:0.75, loot:[6,9], aggro:5.5, dasher:true},
  egolem:  {hp:1300,speed:1.15,dmg:34, cd:1.6, rad:1.35, loot:[8,12], aggro:3.4, armor:0.35, erupt:150},
  epriest: {hp:220, speed:1.7, dmg:14, cd:2.2, rad:0.85, loot:[6,9], aggro:7.0, range:6.5, proj:'water', aoe:1.4, healer:true},
  /* v96: Kaiju minions, one pack for every stage whose boss is a Kaiju God */
  kspawn:  {hp:90,  speed:3.4, dmg:14, cd:0.8, rad:0.7,  loot:[6,9],  aggro:5.0, dasher:true},
  kcrab:   {hp:520, speed:1.3, dmg:40, cd:1.7, rad:1.3,  loot:[9,13], aggro:3.4, armor:0.5},
  kwyrm:   {hp:110, speed:3.0, dmg:16, cd:1.1, rad:0.7,  loot:[6,9],  aggro:3.0, flier:true},
  kspit:   {hp:200, speed:1.6, dmg:20, cd:2.0, rad:0.9,  loot:[7,10], aggro:8.0, range:7.5, proj:'poison', aoe:1.8}
};
const BOSSES = {
  brute:   {name:'Aooni Brute',            hp:900,  speed:1.45, rad:1.3, h:4.0, slamR:3.0, patterns:['slam'],                                summon:null},
  akaoni:  {name:'Akaoni the Iron Club',   hp:1700, speed:1.5,  rad:1.5, h:5.2, slamR:3.4, patterns:['slam','slam','summon'],                summon:['bandit',3]},
  tengu:   {name:'Karasu Tengu',           hp:2400, speed:2.0,  rad:1.2, h:4.8, slamR:3.0, patterns:['dash','dash','summon'],                summon:['bandit',4]},
  kitsune: {name:'Kyubi the Nine-Tailed',  hp:3200, speed:1.7,  rad:1.2, h:5.0, slamR:3.0, patterns:['volley','blink','volley','summon'],    summon:['bandit',4]},
  yuki:    {name:'Yuki General Hyoga',     hp:4400, speed:1.4,  rad:1.4, h:5.2, slamR:3.4, patterns:['line','slam','line','summon'],        summon:['oni',2]},
  shogun:  {name:'Oni Shogun Rasetsu',     hp:6800, speed:1.3,  rad:1.8, h:6.3, slamR:4.2, patterns:['slam','donut','summon','line','volley'], summon:['oni',3]},
  kappa:   {name:'Kappa King',             hp:9000,  speed:1.5,  rad:1.5, h:5.4, slamR:3.6, patterns:['volley','line','summon','volley','slam'], summon:['bandit',5]},
  gasha:   {name:'Gashadokuro',            hp:12500, speed:1.2,  rad:2.0, h:7.2, slamR:4.6, patterns:['slam','line','summon','donut','slam'], summon:['oni',3]},
  raijin:  {name:'Raijin the Thunder God', hp:17000, speed:1.4,  rad:1.8, h:6.6, slamR:4.2, patterns:['volley','donut','dash','line','summon','slam','volley'], summon:['oni',4]},
  nue:     {name:'Nue the Storm Chimera',   hp:20000, speed:1.8, rad:1.6, h:5.2, slamR:3.6, patterns:['dash','volley','slam','summon','line'], summon:['oni',3]},
  ryujin:  {name:'Ryujin, Dragon of Tides', hp:24000, speed:1.6, rad:1.7, h:6.0, slamR:4.0, patterns:['line','donut','volley','summon','line'], summon:['bandit',6]},
  tsuchi:  {name:'Tsuchigumo',              hp:28000, speed:1.9, rad:1.7, h:5.0, slamR:3.8, patterns:['volley','dash','summon','slam','volley'], summon:['bandit',7]},
  nurari:  {name:'Nurarihyon, Yokai Lord',  hp:33000, speed:1.5, rad:1.3, h:5.0, slamR:3.6, patterns:['blink','volley','summon','donut','line'], summon:['oni',4]},
  orochi:  {name:'Yamata no Orochi',        hp:38000, speed:1.4, rad:2.0, h:6.4, slamR:4.4, patterns:['line','volley','slam','donut','summon','line'], summon:['oni',4]},
  namazu:  {name:'Namazu the Quakefish',    hp:44000, speed:1.5, rad:1.9, h:5.6, slamR:4.6, patterns:['slam','donut','slam','summon','volley'], summon:['oni',5]},
  mao:     {name:'Mao, the Demon Emperor',  hp:54000, speed:1.6, rad:1.9, h:6.6, slamR:4.4, patterns:['dash','slam','donut','volley','line','summon','slam','blink'], summon:['oni',5]},
  umibozu:   {name:'Umibozu, the Sea Spectre', hp:62000, speed:1.5, rad:1.8, h:6.2, slamR:4.6, patterns:['donut','line','slam','summon','volley'], summon:['oni',5]},
  kamaitachi:{name:'Kamaitachi, Wind Blades',  hp:70000, speed:2.4, rad:1.4, h:4.8, slamR:3.6, patterns:['dash','dash','volley','summon','line'], summon:['bandit',8]},
  daidara:   {name:'Daidarabotchi',            hp:80000, speed:1.2, rad:2.2, h:7.4, slamR:5.2, patterns:['slam','slam','donut','summon','line'], summon:['oni',6]},
  hannya:    {name:'Hannya, the Masked Queen', hp:92000, speed:1.7, rad:1.4, h:5.6, slamR:4.0, patterns:['blink','volley','line','summon','donut','volley'], summon:['oni',6]},
  mikaboshi: {name:'Amatsu Mikaboshi',         hp:110000,speed:1.7, rad:1.8, h:6.8, slamR:4.8, patterns:['volley','dash','donut','line','summon','slam','blink','volley'], summon:['oni',6]},
  ushioni: {name:'Ushi-oni, the Ox Demon',  hp:130000, speed:2.0, rad:1.9, h:6.0, slamR:4.4, patterns:['dash','slam','volley','summon','line','dash'], summon:['oni',6]},
  shuten:  {name:'Shuten-doji, the Oni King',hp:150000,speed:1.6, rad:2.0, h:6.6, slamR:5.0, patterns:['slam','donut','summon','line','slam','volley'], summon:['oni',7]},
  kirin:   {name:'Kirin of the Storm Peak', hp:172000, speed:2.2, rad:1.8, h:5.8, slamR:4.2, patterns:['dash','volley','line','donut','summon','volley'], summon:['bandit',9]},
  enma:    {name:'Enma-O, Judge of the Dead',hp:200000,speed:1.6, rad:1.7, h:6.4, slamR:4.6, patterns:['donut','volley','blink','line','summon','slam','volley'], summon:['oni',7]},
  susanoo: {name:'Susanoo, the Storm God',  hp:240000, speed:1.9, rad:1.9, h:6.8, slamR:5.0, patterns:['line','dash','donut','volley','slam','summon','blink','line'], summon:['oni',8]},
  jorogumo: {name:'Jorogumo, the Silk Courtesan', hp:280000, speed:2.1, rad:1.8, h:5.8, slamR:4.2, patterns:['volley','dash','summon','line','volley','slam'], summon:['bandit',10]},
  karura:   {name:'Karura, the Fire Garuda',      hp:320000, speed:2.3, rad:1.7, h:6.0, slamR:4.4, patterns:['dash','donut','volley','summon','line','dash'], summon:['oni',7]},
  kuzuryu:  {name:'Kuzuryu, the Nine-Headed',     hp:370000, speed:1.7, rad:2.1, h:6.4, slamR:4.8, patterns:['line','volley','donut','summon','line','slam'], summon:['oni',8]},
  izanami:  {name:'Izanami, Queen of Yomi',       hp:430000, speed:1.8, rad:1.6, h:6.2, slamR:4.6, patterns:['blink','volley','donut','summon','line','volley','slam'], summon:['oni',9]},
  tsukuyomi:{name:'Tsukuyomi, the Moon God',      hp:520000, speed:2.0, rad:1.8, h:6.6, slamR:5.0, patterns:['line','dash','donut','volley','blink','summon','slam','line'], summon:['oni',9]},
  raiju:    {name:'Raiju, the Thunder Beast', hp:300000, speed:2.6, rad:1.5, h:5.4, slamR:4.0, patterns:['dash','volley','dash','summon','line'], summon:['oni',7]},
  baku:     {name:'Baku, the Dream Eater',    hp:340000, speed:1.6, rad:1.9, h:5.2, slamR:4.4, patterns:['donut','slam','summon','volley','line'], summon:['oni',8]},
  onryo:    {name:'Onryo, the Vengeful Ghost',hp:380000, speed:2.0, rad:1.5, h:5.6, slamR:4.2, patterns:['blink','line','volley','summon','dash','donut'], summon:['bandit',10]},
  shachi:   {name:'Shachihoko, the Guardian', hp:420000, speed:1.9, rad:1.8, h:5.4, slamR:4.4, patterns:['line','donut','volley','summon','slam'], summon:['oni',8]},
  amaterasu:{name:'Amaterasu, the Sun Goddess',hp:560000,speed:1.9, rad:1.7, h:5.8, slamR:4.8, patterns:['volley','line','donut','blink','summon','slam','volley','line'], summon:['oni',10]},
  fujin:     {name:'Fujin, the Wind God',        hp:600000, speed:2.4, rad:1.8, h:5.8, slamR:4.6, patterns:['dash','line','volley','donut','summon','dash'], summon:['oni',10]},
  yukionna:  {name:'Yuki-onna, the Snow Woman',  hp:640000, speed:2.0, rad:1.6, h:5.8, slamR:4.4, patterns:['blink','volley','donut','line','summon','volley'], summon:['bandit',12]},
  benkei:    {name:'Benkei, the Warrior Monk',   hp:700000, speed:1.7, rad:1.9, h:6.0, slamR:5.0, patterns:['slam','line','dash','slam','summon','donut'], summon:['oni',10]},
  kagutsuchi:{name:'Kagutsuchi, the Fire God',   hp:760000, speed:2.2, rad:1.7, h:5.8, slamR:4.8, patterns:['donut','dash','volley','slam','summon','line'], summon:['oni',11]},
  izanagi:   {name:'Izanagi, the Creator God',   hp:900000, speed:1.9, rad:1.7, h:6.2, slamR:5.2, patterns:['line','volley','blink','donut','summon','slam','line','volley'], summon:['oni',12]},
  takemika:{name:'Takemikazuchi, the Thunder Sovereign', hp:1000000, speed:1.90, rad:1.9, h:6.2, slamR:5.2, super:true, patterns:['line','dash','volley','summon','donut','slam'], summon:['oni',14]},
  hachiman:{name:'Hachiman, the War God', hp:1060000, speed:1.80, rad:2.0, h:6.3, slamR:5.3, super:true, patterns:['slam','line','summon','dash','volley','donut'], summon:['oni',15]},
  bishamon:{name:'Bishamonten, the Guardian God', hp:1120000, speed:1.70, rad:2.0, h:6.3, slamR:5.5, super:true, patterns:['slam','donut','line','summon','volley','slam'], summon:['oni',15]},
  inari:{name:'Inari Daimyojin, the Fox God', hp:1180000, speed:2.10, rad:1.9, h:6.1, slamR:5.1, super:true, patterns:['blink','volley','summon','donut','line','blink'], summon:['oni',16]},
  saruta:{name:'Sarutahiko, the Crossroads Colossus', hp:1240000, speed:1.60, rad:2.2, h:6.5, slamR:5.7, super:true, patterns:['slam','dash','slam','summon','donut','line'], summon:['oni',16]},
  minaka:{name:'Ame-no-Minakanushi, Lord of Heaven', hp:1320000, speed:1.80, rad:2.0, h:6.4, slamR:5.5, super:true, patterns:['volley','line','blink','donut','summon','volley'], summon:['oni',17]},
  kunitoko:{name:'Kuninotokotachi, the World Pillar', hp:1400000, speed:1.50, rad:2.3, h:6.7, slamR:6.0, super:true, patterns:['slam','slam','donut','summon','dash','line'], summon:['oni',17]},
  yatono:{name:'Yato-no-Kami, the Serpent God', hp:1480000, speed:2.00, rad:2.1, h:6.4, slamR:5.5, super:true, patterns:['dash','volley','line','summon','donut','dash'], summon:['oni',18]},
  marishi:{name:'Marishiten, Goddess of Light and War', hp:1580000, speed:1.90, rad:2.0, h:6.4, slamR:5.6, super:true, patterns:['volley','line','donut','summon','slam','volley'], summon:['oni',18]},
  mioya:{name:'Ame-no-Mioya, the Sky Father', hp:1800000, speed:1.80, rad:2.2, h:6.8, slamR:6.1, super:true, patterns:['line','volley','blink','donut','summon','slam','line','dash'], summon:['oni',20]},
  wata:{name:'Watatsumi, Lord of the Deep', hp:1950000, speed:1.85, rad:2.2, h:9.18, slamR:6.2, super:true, patterns:['line','donut','volley','summon','line','slam','donut'], summon:['oni',20]},
  oyama:{name:'Oyamatsumi, the Mountain Sovereign', hp:2100000, speed:1.70, rad:2.3, h:9.32, slamR:6.6, super:true, patterns:['slam','slam','donut','summon','line','dash','slam'], summon:['oni',21]},
  kurao:{name:'Kuraokami, the Frost Dragon Sovereign', hp:2250000, speed:2.00, rad:2.2, h:9.18, slamR:6.3, super:true, patterns:['line','dash','volley','summon','donut','line','blink'], summon:['oni',21]},
  magatsu:{name:'Magatsuhi, the Calamity Flame', hp:2400000, speed:1.90, rad:2.3, h:9.45, slamR:6.6, super:true, patterns:['donut','slam','dash','summon','volley','donut','line','slam'], summon:['oni',22]},
  chochin:{name:'Chochin-o, the Lantern King', hp:2900000, speed:1.90, rad:2.2, h:7.05, slamR:6.8, super:true, patterns:["volley", "line", "donut", "summon", "volley", "slam"], summon:["oni", 24]},
  kane:{name:'Kane-no-Kami, the Bronze Bell Colossus', hp:3100000, speed:1.60, rad:2.5, h:7.05, slamR:6.95, super:true, patterns:["slam", "slam", "donut", "summon", "line", "slam"], summon:["oni", 24]},
  karakasa:{name:'Karakasa Shogun, the Umbrella Warlord', hp:3300000, speed:2.10, rad:2.2, h:7.05, slamR:7.1, super:true, patterns:["dash", "line", "volley", "summon", "dash", "donut"], summon:["bandit", 24]},
  ungai:{name:'Ungaikyo, the Mirror Empress', hp:3500000, speed:1.90, rad:2.2, h:7.05, slamR:7.25, super:true, patterns:["blink", "volley", "line", "donut", "summon", "blink"], summon:["oni", 25]},
  orizuru:{name:'Orizuru-hime, the Paper Crane Sovereign', hp:3700000, speed:2.40, rad:2.2, h:7.05, slamR:7.4, super:true, patterns:["dash", "volley", "line", "summon", "dash", "volley"], summon:["bandit", 25]},
  daruma:{name:'Daruma Taishi, the Unblinking Titan', hp:3950000, speed:1.50, rad:2.6, h:7.05, slamR:7.55, super:true, patterns:["slam", "donut", "slam", "summon", "dash", "slam"], summon:["oni", 26]},
  biwa:{name:'Biwa Bokuboku, the Lute Phantom', hp:4200000, speed:1.90, rad:2.3, h:7.05, slamR:7.7, super:true, patterns:["volley", "line", "donut", "summon", "volley", "blink"], summon:["oni", 26]},
  okina:{name:'Okina-no-Men, the Mask Sovereign', hp:4450000, speed:1.80, rad:2.3, h:7.06, slamR:7.85, super:true, patterns:["blink", "donut", "volley", "summon", "line", "blink"], summon:["bandit", 26]},
  kotoryu:{name:'Koto-no-Ryu, the Zither Dragon', hp:4700000, speed:2.10, rad:2.4, h:7.05, slamR:8.0, super:true, patterns:["line", "dash", "volley", "summon", "donut", "line"], summon:["oni", 27]},
  tsukumo:{name:'Tsukumo-no-Kami, Lord of a Hundred Objects', hp:5200000, speed:1.90, rad:2.6, h:8.2, slamR:8.15, super:true, patterns:["line", "slam", "dash", "donut", "summon", "volley", "blink", "slam", "line"], summon:["oni", 30]},
  ryugu:{name:'Ryugu-O, Emperor of the Dragon Palace', hp:2700000, speed:1.85, rad:2.3, h:9.45, slamR:6.8, super:true, patterns:['line','volley','blink','donut','summon','slam','line','dash','volley'], summon:['oni',24]},
  gokaryu:{name:"Gokaryu, the Ember Saurian", hp:6200000, speed:1.70, rad:3.4, h:15, slamR:10.5, super:true, kaiju:true, patterns:['line', 'slam', 'volley', 'line', 'donut', 'summon', 'slam'], summon:['oni', 28]},
  mizuchi:{name:"Mizuchi, the Tide Tyrant", hp:6500000, speed:1.50, rad:3.9, h:13, slamR:11.5, super:true, kaiju:true, patterns:['slam', 'donut', 'volley', 'slam', 'summon', 'dash', 'donut'], summon:['bandit', 36]},
  genbu:{name:"Genbu, the Mountain That Walks", hp:8200000, speed:1.20, rad:4.2, h:16, slamR:12.5, super:true, kaiju:true, patterns:['slam', 'donut', 'summon', 'slam', 'line', 'donut'], summon:['oni', 30]},
  yamata:{name:"Yamata, the Three-Headed Dragon", hp:6800000, speed:2.40, rad:3.2, h:17, slamR:10.0, super:true, kaiju:true, patterns:['dash', 'line', 'dash', 'volley', 'summon', 'dash', 'slam'], summon:['bandit', 38]},
  otori:{name:"Otori, the Storm Wyvern", hp:7000000, speed:2.30, rad:3.4, h:19, slamR:11.0, super:true, kaiju:true, patterns:['blink', 'volley', 'dash', 'line', 'donut', 'summon', 'blink'], summon:['oni', 30]},
  hitotsume:{name:"Hitotsume-Daibo, the One-Eyed Colossus", hp:9000000, speed:1.80, rad:3.8, h:20, slamR:12.5, super:true, kaiju:true, patterns:['slam', 'slam', 'donut', 'dash', 'summon', 'line', 'slam'], summon:['oni', 34]},
  odokuro:{name:"Odokuro, the Famine Skeleton", hp:8600000, speed:1.60, rad:3.4, h:22, slamR:12.0, super:true, kaiju:true, patterns:['summon', 'line', 'slam', 'volley', 'summon', 'donut', 'line'], summon:['bandit', 44]},
  mekaryu:{name:"Mekaryu, the Iron Shogun Dragon", hp:8800000, speed:2.60, rad:3.4, h:18, slamR:11.5, super:true, kaiju:true, patterns:['dash', 'volley', 'dash', 'line', 'blink', 'donut', 'dash'], summon:['oni', 30]},
  shishi:{name:"Shishi-O, the Stone Lion King", hp:9400000, speed:2.00, rad:3.6, h:17, slamR:12.0, super:true, kaiju:true, patterns:['blink', 'volley', 'line', 'summon', 'blink', 'donut', 'volley'], summon:['oni', 34]},
  oshiro:{name:"Oshiro, the Walking Castle", hp:14000000, speed:1.40, rad:4.6, h:22, slamR:14.0, super:true, kaiju:true, patterns:['slam', 'line', 'donut', 'volley', 'summon', 'slam', 'dash', 'line', 'donut'], summon:['oni', 40]},
};
/* v112: stage select shows bosses as small round pictures; serve a 168px thumbnail of the same centre crop
   (tools/make_thumbs.py) instead of the full animation strip. Bosses without a thumbnail keep the full art. */
const THUMBS=new Set(["assets/art/akaoni-7d46756b25.jpg", "assets/art/amaterasu-afc7350d02.jpg", "assets/art/baku-babfaf0eb3.jpg", "assets/art/benkei-8c2418b2f0.jpg", "assets/art/bishamon-975ee3adf3.jpg", "assets/art/biwa-4ec0ca20bf.jpg", "assets/art/chochin-d7b9f81fdc.jpg", "assets/art/daidara-ecd32e6f93.jpg", "assets/art/daruma-d0b33e4141.jpg", "assets/art/enma-2daafde0e3.jpg", "assets/art/fujin-e236af376b.jpg", "assets/art/gasha-067b841862.jpg", "assets/art/hachiman-5694b9600c.jpg", "assets/art/hannya-54eab1c96a.jpg", "assets/art/inari-90e7ba0fd3.jpg", "assets/art/izanagi-a0add92be1.jpg", "assets/art/izanami-a5e54c4c0f.jpg", "assets/art/jorogumo-6167d28e5e.jpg", "assets/art/kagutsuchi-e6e02b2670.jpg", "assets/art/kamaitachi-d73fbb81b3.jpg", "assets/art/kane-8d0344c350.jpg", "assets/art/kappa-c75bdf8dd5.jpg", "assets/art/karakasa-7084c4ff49.jpg", "assets/art/karura-b333311265.jpg", "assets/art/kirin-5db10c17b5.jpg", "assets/art/kitsune-2996a76704.jpg", "assets/art/kotoryu-65032a1ff5.jpg", "assets/art/kunitoko-252a2aa50d.jpg", "assets/art/kurao-343621a48a.jpg", "assets/art/kuzuryu-af4f3daefe.jpg", "assets/art/magatsu-8e0b65cb01.jpg", "assets/art/mao-835abde6b8.jpg", "assets/art/marishi-a8db9886f8.jpg", "assets/art/mikaboshi-72e14439a5.jpg", "assets/art/minaka-dba3fcf0a8.jpg", "assets/art/mioya-b93567f44e.jpg", "assets/art/namazu-6a51d9d15f.jpg", "assets/art/nue-df8299d77b.jpg", "assets/art/nurari-0937915ba0.jpg", "assets/art/okina-25e7e973aa.jpg", "assets/art/onryo-b79d8204ff.jpg", "assets/art/orizuru-77de1928e6.jpg", "assets/art/orochi-ffc787555e.jpg", "assets/art/oyama-259fe41402.jpg", "assets/art/p_genbu-11d9e19235.jpg", "assets/art/p_gokaryu-7a9d3f07d9.jpg", "assets/art/p_hitotsume-3fc25d8888.jpg", "assets/art/p_mekaryu-c935f16319.jpg", "assets/art/p_mizuchi-0d6064596a.jpg", "assets/art/p_odokuro-996cfd12cb.jpg", "assets/art/p_oshiro-434bf87ae1.jpg", "assets/art/p_otori-58a9a0a98d.jpg", "assets/art/p_shishi-98a47bdb95.jpg", "assets/art/p_yamata-6ab5a791df.jpg", "assets/art/raijin-64239279bb.jpg", "assets/art/raiju-2c3088b83b.jpg", "assets/art/ryugu-d754b7d61c.jpg", "assets/art/ryujin-8d99d0bbef.jpg", "assets/art/saruta-0e470484ac.jpg", "assets/art/shachi-e8eb448d4a.jpg", "assets/art/shogun-7ce3c7d04c.jpg", "assets/art/shuten-cb1e681f2b.jpg", "assets/art/susanoo-71adf985cb.jpg", "assets/art/takemika-bd976f05e7.jpg", "assets/art/tengu-898c1ebcaa.jpg", "assets/art/tsuchi-a163a9e5ec.jpg", "assets/art/tsukumo-9b0d1216f6.jpg", "assets/art/tsukuyomi-f4747d925c.jpg", "assets/art/umibozu-78ac3ec875.jpg", "assets/art/ungai-574ea13a9c.jpg", "assets/art/ushioni-8bb6d26e5a.jpg", "assets/art/wata-d66ebfc734.jpg", "assets/art/yatono-6e568152c0.jpg", "assets/art/yuki-d5339a12a0.jpg", "assets/art/yukionna-586aa56d13.jpg"]);
const BOSS_THUMB=u=>u&&THUMBS.has(u)?u.replace('assets/art/','assets/art/thumb/').replace(/\.\w+$/,'.webp'):u;
const STAGES = [
  {name:'Sakura Village', blurb:'Bandits raid the blossom valley', theme:'sakura',  lanes:[-38,36],            enemies:['bandit'],       mini:false, boss:'akaoni',  waves:12, hp:1.0},
  {name:'Bamboo Pass',    blurb:'A crow demon hunts the pass',     theme:'bamboo',  lanes:[-62,0,58],          enemies:['bandit'],       mini:true,  boss:'tengu',   waves:12, hp:1.25},
  {name:'Autumn Shrine',  blurb:'Foxfire burns among the maples',  theme:'autumn',  lanes:[-75,-10,60],        enemies:['bandit','oni'], mini:true,  boss:'kitsune', waves:12, hp:1.5},
  {name:'Frostpeak Fort', blurb:'The winter general marches',      theme:'snow',    lanes:[-88,-35,15,68],     enemies:['bandit','oni'], mini:true,  boss:'yuki',    waves:12, hp:1.8},
  {name:'Oni Citadel',    blurb:'Face the shogun of demons',       theme:'volcano', lanes:[-95,-48,0,48,95],   enemies:['bandit','oni'], mini:true,  boss:'shogun',  waves:12, hp:2.2},
  {name:'Kappa Marsh',    blurb:'River imps rise from the lotus swamp', theme:'swamp', lanes:[-80,-28,28,80],        enemies:['bandit','oni'], mini:true,  boss:'kappa',   waves:12, hp:2.6},
  {name:'Bone Temple',    blurb:'A giant skeleton haunts the old shrine', theme:'grave', lanes:[-95,-50,-5,40,90],    enemies:['bandit','oni'], mini:true,  boss:'gasha',   waves:12, hp:3.0},
  {name:'Raijin Sky Shrine', blurb:'Face the thunder god above the clouds', theme:'storm', lanes:[-100,-60,-20,20,60,100], enemies:['bandit','oni'], mini:true, boss:'raijin', waves:12, hp:3.5},
  {name:'Nue Mistwood',    blurb:'A chimera stalks the fog-bound forest', theme:'mist',   lanes:[-90,-40,10,60],          enemies:['bandit','oni'], mini:true, boss:'nue',    waves:12, hp:4.0},
  {name:'Ryujin Bay',      blurb:'The dragon god rises from the tide',    theme:'coast',  lanes:[-95,-45,5,55,100],       enemies:['bandit','oni'], mini:true, boss:'ryujin', waves:12, hp:4.5},
  {name:'Spider Hollow',   blurb:'Silk chokes the crystal caves',         theme:'cave',   lanes:[-85,-30,25,80],          enemies:['bandit','oni'], mini:true, boss:'tsuchi', waves:12, hp:5.0},
  {name:'Yokai Manor',     blurb:'The yokai lord holds court',            theme:'grave',  lanes:[-100,-55,-10,35,85],     enemies:['bandit','oni'], mini:true, boss:'nurari', waves:12, hp:5.6},
  {name:'Orochi Gorge',    blurb:'Eight heads guard the ravine',          theme:'volcano',lanes:[-95,-50,0,50,95],        enemies:['bandit','oni'], mini:true, boss:'orochi', waves:12, hp:6.2},
  {name:'Namazu Delta',    blurb:'The quake-fish thrashes the marsh',     theme:'swamp',  lanes:[-100,-60,-20,20,60,100], enemies:['bandit','oni'], mini:true, boss:'namazu', waves:12, hp:7.0},
  {name:'Eclipse Throne',  blurb:'The Demon Emperor waits beneath a broken moon', theme:'eclipse', lanes:[-100,-65,-30,5,40,75,105], enemies:['bandit','oni'], mini:true, boss:'mao', waves:12, hp:8.0},
  {name:'Drowned Coast',   blurb:'A faceless spectre walks out of the sea', theme:'coast', lanes:[-95,-50,-5,45,95],        enemies:['bandit','oni'], mini:true, boss:'umibozu',    waves:12, hp:9.0},
  {name:'Sickle Wind Pass',blurb:'Blades ride the wind through the fog',    theme:'mist',  lanes:[-100,-60,-20,20,60,100],  enemies:['bandit','oni'], mini:true, boss:'kamaitachi', waves:12, hp:10.0},
  {name:'Giant Steps',     blurb:'A mountain walks toward your castle',     theme:'storm', lanes:[-90,-45,0,45,90],         enemies:['bandit','oni'], mini:true, boss:'daidara',    waves:12, hp:11.0},
  {name:'Hannya Palace',   blurb:'A masked queen burns with jealousy',      theme:'grave', lanes:[-100,-65,-30,5,40,75,105],enemies:['bandit','oni'], mini:true, boss:'hannya',     waves:12, hp:12.5},
  {name:'Starfall Void',   blurb:'The dark star god ends all things',       theme:'eclipse',lanes:[-105,-70,-35,0,35,70,105],enemies:['bandit','oni'], mini:true, boss:'mikaboshi',  waves:12, hp:14.0},
  {name:'Oxdemon Caverns', blurb:'Chains rattle in the deep dark',        theme:'cave',   lanes:[-95,-50,-5,45,95],         enemies:['bandit','oni'], mini:true, boss:'ushioni', waves:12, hp:16.0},
  {name:'Oni King Mountain',blurb:'Shuten-doji feasts above the clouds',   theme:'volcano',lanes:[-100,-60,-20,20,60,100],   enemies:['bandit','oni'], mini:true, boss:'shuten',  waves:12, hp:18.0},
  {name:'Kirin Heights',   blurb:'A divine beast guards the storm peak',   theme:'storm',  lanes:[-90,-50,-10,30,70,105],    enemies:['bandit','oni'], mini:true, boss:'kirin',   waves:12, hp:20.0},
  {name:'Hell Gate',       blurb:'The judge of the dead opens his court',  theme:'grave',  lanes:[-105,-70,-35,0,35,70,105], enemies:['bandit','oni'], mini:true, boss:'enma',    waves:12, hp:23.0},
  {name:'Storm God Summit',blurb:'Susanoo himself bars the last road',     theme:'eclipse',lanes:[-105,-70,-35,0,35,70,105], enemies:['bandit','oni'], mini:true, boss:'susanoo', waves:12, hp:26.0},
  {name:'Silk Garden',     blurb:'A spider courtesan spins her trap',  theme:'forest', lanes:[-95,-50,-5,45,95],         enemies:['bandit','oni'], mini:true, boss:'jorogumo',  waves:12, hp:30.0},
  {name:'Ember Sky Temple',blurb:'A fire garuda circles the ruins',    theme:'ember',  lanes:[-100,-60,-20,20,60,100],   enemies:['bandit','oni'], mini:true, boss:'karura',    waves:12, hp:34.0},
  {name:'Nine Dragon Falls',blurb:'Nine heads rise from the cataract', theme:'coast',  lanes:[-90,-50,-10,30,70,105],    enemies:['bandit','oni'], mini:true, boss:'kuzuryu',   waves:12, hp:38.0},
  {name:'Yomi Underworld', blurb:'The queen of the dead calls you in', theme:'temple', lanes:[-105,-70,-35,0,35,70,105], enemies:['bandit','oni'], mini:true, boss:'izanami',   waves:12, hp:43.0},
  {name:'Moonlit Throne',  blurb:'The moon god waits at the end',      theme:'moon',   lanes:[-105,-70,-35,0,35,70,105], enemies:['bandit','oni'], mini:true, boss:'tsukuyomi', waves:12, hp:50.0},
  {name:'Twin Thunder Ridge', blurb:'Two storm beasts hunt as a pair',   theme:'storm',  lanes:[-95,-50,-5,45,95],         enemies:['bandit','oni'], mini:true, boss:'raiju',     boss2:'kirin',     waves:12, hp:56.0},
  {name:'Dream Hollow',       blurb:'The dream eater walks with the dead',theme:'mist',   lanes:[-100,-60,-20,20,60,100],   enemies:['bandit','oni'], mini:true, boss:'baku',      boss2:'izanami',   waves:12, hp:62.0},
  {name:'Grudge Castle',      blurb:'A ghost and a demon queen hold the keep', theme:'grave', lanes:[-105,-70,-35,0,35,70,105], enemies:['bandit','oni'], mini:true, boss:'onryo', boss2:'hannya', waves:12, hp:70.0},
  {name:'Golden Moat',        blurb:'Guardian and dragon defend the water',theme:'coast', lanes:[-100,-60,-20,20,60,100],   enemies:['bandit','oni'], mini:true, boss:'shachi',    boss2:'kuzuryu',   waves:12, hp:78.0},
  {name:'Sun and Moon',       blurb:'The sun goddess and the moon god, together', theme:'temple', lanes:[-105,-70,-35,0,35,70,105], enemies:['bandit','oni'], mini:true, boss:'amaterasu', boss2:'tsukuyomi', waves:12, hp:90.0},
  {name:'Gale Summit',        blurb:'Wind and thunder gods strike together',  theme:'storm',  lanes:[-105,-70,-35,0,35,70,105], enemies:['bandit','oni'], mini:true, boss:'fujin',      boss2:'raijin',    waves:12, hp:100.0},
  {name:'Whiteout Pass',      blurb:'The snow woman walks with the frost general', theme:'snow', lanes:[-100,-60,-20,20,60,100], enemies:['bandit','oni'], mini:true, boss:'yukionna',   boss2:'yuki',      waves:12, hp:110.0},
  {name:'Gojo Bridge',        blurb:'The warrior monk and the oni king bar the way', theme:'temple', lanes:[-105,-70,-35,0,35,70,105], enemies:['bandit','oni'], mini:true, boss:'benkei', boss2:'shuten',    waves:12, hp:120.0},
  {name:'Burning Heavens',    blurb:'The fire god rides with the garuda',      theme:'ember',  lanes:[-105,-70,-35,0,35,70,105], enemies:['bandit','oni'], mini:true, boss:'kagutsuchi', boss2:'karura',    waves:12, hp:130.0},
  {name:'Heavenly Bridge',    blurb:'The creator god and the queen of the dead, reunited', theme:'moon', lanes:[-105,-70,-35,0,35,70,105], enemies:['bandit','oni'], mini:true, boss:'izanagi', boss2:'izanami', waves:12, hp:150.0},
  {name:'Thunder Throne', blurb:'The Thunder Sovereign descends', theme:'snow', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'takemika', waves:13, hp:160},
  {name:'Banner Fields', blurb:'The War God answers the horn', theme:'volcano', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'hachiman', waves:13, hp:170},
  {name:'Pagoda of Jade', blurb:'The Guardian God bars the gate', theme:'coast', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'bishamon', waves:13, hp:180},
  {name:'Thousand Torii', blurb:'The Fox God walks the red road', theme:'forest', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'inari', waves:13, hp:190},
  {name:'Crossroads of Stone', blurb:'The Colossus blocks every path', theme:'snow', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'saruta', waves:13, hp:200},
  {name:'Primordial Vault', blurb:'The Lord of Heaven opens his eyes', theme:'volcano', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'minaka', waves:13, hp:215},
  {name:'World Pillar', blurb:'The Earth itself stands against you', theme:'coast', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'kunitoko', waves:13, hp:230},
  {name:'Serpent Shrine', blurb:'Eight heads, one hunger', theme:'forest', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'yatono', waves:13, hp:245},
  {name:'Sunlight Keep', blurb:'The Goddess of Light and War', theme:'snow', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'marishi', waves:13, hp:260},
  {name:'Throne of Heaven', blurb:'The Sky Father, and the end of all roads', theme:'volcano', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'mioya', waves:13, hp:280},
  {name:'Abyssal Shrine', blurb:'The Lord of the Deep rises with the tide', theme:'coast', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'wata', waves:13, hp:300},
  {name:'Mountain Throne', blurb:'The mountain itself marches to war', theme:'forest', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'oyama', waves:13, hp:320},
  {name:'Frozen Dragon Gate', blurb:'A frost dragon guards the frozen gate', theme:'snow', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'kurao', waves:13, hp:340},
  {name:'Calamity Caldera', blurb:'The god of disaster wakes in the fire', theme:'volcano', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'magatsu', waves:13, hp:360},
  {name:'Dragon Palace', blurb:'The Dragon Emperor waits beneath the waves', theme:'coast', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'ryugu', waves:14, hp:400},
  {name:'Lantern Festival Road', blurb:'A hundred lanterns open one eye', theme:'autumn', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'chochin', waves:14, hp:430, tod:'dusk'},
  {name:'Temple of the Silent Bell', blurb:'The bell that has not rung in a century', theme:'mist', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'kane', waves:14, hp:460, tod:'night'},
  {name:'Rain Gate Crossing', blurb:'The warlord walks only in the rain', theme:'swamp', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'karakasa', waves:14, hp:490, tod:'day'},
  {name:'Hall of Mirrors', blurb:'Every reflection is a soldier', theme:'storm', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'ungai', waves:14, hp:520, tod:'dawn'},
  {name:'Thousand Crane Falls', blurb:'A thousand cranes for one wish', theme:'snow', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'orizuru', waves:14, hp:550, tod:'day'},
  {name:'Daruma Hill', blurb:'The titan has painted only one eye', theme:'autumn', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'daruma', waves:14, hp:580, tod:'dusk'},
  {name:'Biwa Lake Shrine', blurb:'A blind monk plays for the drowned', theme:'coast', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'biwa', waves:14, hp:610, tod:'night'},
  {name:'Noh Theatre of Ghosts', blurb:'The masks dance after the audience leaves', theme:'grave', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'okina', waves:15, hp:640, tod:'night'},
  {name:'Koto Strait', blurb:'A dragon of strings rises from the ice', theme:'snow', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'kotoryu', waves:15, hp:670, tod:'dawn'},
  {name:'Storehouse of a Hundred Years', blurb:'Everything you ever threw away remembers', theme:'volcano', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'tsukumo', waves:15, hp:700, tod:'dusk'},
  {name:"Ashfall Coast", blurb:"A saurian the size of a castle wades ashore", theme:'volcano', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'gokaryu', waves:15, hp:730, tod:'dusk'},
  {name:"Dan-no-ura Shallows", blurb:"The drowned fleet rises as a sea dragon", theme:'coast', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'mizuchi', waves:15, hp:760, tod:'day'},
  {name:"The Mountain That Walks", blurb:"The mountain stands up and takes a step", theme:'bamboo', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'genbu', waves:15, hp:790, tod:'day'},
  {name:"Mikami Trench", blurb:"Three heads, one hunger", theme:'swamp', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'yamata', waves:15, hp:820, tod:'night'},
  {name:"Storm Wyvern Cliffs", blurb:"Wings that darken three provinces", theme:'storm', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'otori', waves:15, hp:850, tod:'dawn'},
  {name:"Giant's Pass", blurb:"One eye, one club, one very bad mood", theme:'snow', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'hitotsume', waves:15, hp:880, tod:'day'},
  {name:"Field of Ten Thousand Graves", blurb:"The famine that walks remembers every hunger", theme:'grave', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'odokuro', waves:15, hp:910, tod:'night'},
  {name:"Iron Shogun Road", blurb:"It has never stopped marching", theme:'autumn', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'mekaryu', waves:15, hp:940, tod:'dusk'},
  {name:"Gate of the Stone Lion", blurb:"Two guardians stood here. One woke.", theme:'mist', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'shishi', waves:15, hp:970, tod:'night'},
  {name:"Siege of the Walking Castle", blurb:"The last castle marches on yours", theme:'sakura', lanes:[-108,-72,-36,0,36,72,108], enemies:['bandit','oni'], mini:true, boss:'oshiro', waves:16, hp:1000, tod:'dawn'},
];
/* v100/v101 pacing: shorter stages for phone sessions.
   Stage 1 (the guided first battle) has 6 waves and stages 2-5 have 8 (all were 12). They compress the old curve, so the
   last wave hits as hard as before, with troops packed a little tighter.
   v101: every other stage is shorter too: stages 6-40 have 10 waves (were 12), 41-65 have 11 (were 13-15) and the Kaiju
   God stages 12 (were 15-16). Their waves are the old ones with the last few dropped, so the boss comes sooner. To give
   the same build-up in less time, gold from foes and wave bonuses and the gold mine and forge pay more (PACE_ECO). */
const PACE_WAVES=si=>si===0?6:si<5?8:si<40?10:si<65?11:12;
const PACE_ECO=1.0;   /* economy boost = (old waves / new waves) ^ PACE_ECO, from stage 6.
   Autoplay check, old vs new, same upgrades: stages 15, 25, 35, 45, 55, 66 and 70 gave the same results (one loss at 25
   in both, wins with similar castle health elsewhere) in 10-25% less time; stages 6-10 without upgrades about as before. */
STAGES.forEach((s,si)=>{ s.baseWaves=s.waves; const n=PACE_WAVES(si); if(n&&n<s.waves) s.waves=n; });
const THEMES = {
  sakura: {sky:0xCFE9F5, ground:0x78C35A, path:0xD8B784, court:0xCBAA72, hemiG:0x4E8A30, cliff:0x777C86, cap:0x6FB548, tree:'sakura',  amb:0xF7B6D2, stageCol:'#E86FA0'},
  bamboo: {sky:0xC9E6DA, ground:0x5E9F46, path:0xC4A874, court:0xBC9E6A, hemiG:0x3F7A2A, cliff:0x6B7470, cap:0x5E9F46, tree:'bamboo',  amb:0xA8D86E, stageCol:'#4E9A3A'},
  autumn: {sky:0xF3DDBB, ground:0xA9B04C, path:0xD0AA72, court:0xC49C66, hemiG:0x7A6A2A, cliff:0x857A70, cap:0xB9A044, tree:'maple',   amb:0xE8742B, stageCol:'#D9651E'},
  snow:   {sky:0xDDEBF5, ground:0xE9F1F6, path:0xBFCFDA, court:0xC9D6DF, hemiG:0x9FB3C2, cliff:0x8795A6, cap:0xF4F8FB, tree:'snowpine',amb:0xFFFFFF, stageCol:'#3E8FD6'},
  volcano:{sky:0xEDBB9E, ground:0x5C4B45, path:0x7E655A, court:0x6E5850, hemiG:0x4A2E25, cliff:0x3F3634, cap:0x6E3326, tree:'dead',    amb:0xFF8A2A, stageCol:'#A8322A'},
  swamp:  {sky:0xCFE3D8, ground:0x6E7A48, path:0x8C7A56, court:0x7E6E4E, hemiG:0x3F5A30, cliff:0x5F6B5A, cap:0x5E7A3A, tree:'willow',  amb:0xE8FF8A, stageCol:'#3E8A6E'},
  grave:  {sky:0xD9D0E6, ground:0x6E6878, path:0x8E8496, court:0x7A7282, hemiG:0x3E3450, cliff:0x4E4858, cap:0x5A4E6E, tree:'spooky',  amb:0xC58CFF, stageCol:'#6E4E9A'},
  storm:  {sky:0xC9D3E6, ground:0xB8C2D2, path:0xD8DDE6, court:0xC8CFDA, hemiG:0x6A7890, cliff:0x6E7890, cap:0xDDE6F2, tree:'stormpine',amb:0xDDEBFF, stageCol:'#2F4C8F'},
  mist:   {sky:0xC6D8CA, ground:0x53663F, path:0x7E7350, court:0x6E6748, hemiG:0x2E4428, cliff:0x5A6356, cap:0x46603A, tree:'cedar',     amb:0xD6E8C8, stageCol:'#3F6B3A'},
  coast:  {sky:0xDCEEF5, ground:0xE4D6A8, path:0xD8C48C, court:0xCDBA84, hemiG:0x9AA37A, cliff:0x8C93A0, cap:0xE0D2A4, tree:'coastpine', amb:0xBFF0FF, stageCol:'#2F8FA8'},
  cave:   {sky:0xBFB7CE, ground:0x5B5766, path:0x7A7286, court:0x6A6478, hemiG:0x2E2A3C, cliff:0x4A4556, cap:0x6A5E86, tree:'crystal',   amb:0xC58CFF, stageCol:'#6A4E8C'},
  eclipse:{sky:0xB08C9E, ground:0x3A3340, path:0x584C58, court:0x4A4250, hemiG:0x241E2E, cliff:0x2E2836, cap:0x5A2E3E, tree:'ashtree',   amb:0xFF6B6B, stageCol:'#8C2A3E'},
  forest: {sky:0xCFE2CE, ground:0x4E6B42, path:0x8A7A56, court:0x76684C, hemiG:0x2C4428, cliff:0x5E6858, cap:0x486A3C, tree:'cedar',   amb:0xD8F0B8, stageCol:'#2F6B3A'},
  ember:  {sky:0xF0C6A8, ground:0x6E4A3E, path:0x8E6A52, court:0x7A5A46, hemiG:0x5A2E22, cliff:0x4A3A34, cap:0x7A3A28, tree:'ashtree', amb:0xFF9A4A, stageCol:'#C25A2A'},
  temple: {sky:0xE6E0D2, ground:0x9A9484, path:0xB2A894, court:0xA69C88, hemiG:0x6A6454, cliff:0x8A8478, cap:0x9E9684, tree:'cedar',   amb:0xF6E8C8, stageCol:'#8A7A4E'},
  moon:   {sky:0xCFD6EA, ground:0x6E7690, path:0x8E96AE, court:0x7E86A0, hemiG:0x3E4660, cliff:0x5E6680, cap:0x8E96B8, tree:'crystal', amb:0xDCE6FF, stageCol:'#4E5A8C'}
};
const GRP=[['squad','Squad','⚔️'],['hero','Hero','🎌'],['tower','Towers','🗼'],['fence','Fences','🪵'],['castle','Castle','🏯'],['res','Resources','🪙']];
const UPG = [
  {grp:'hero', id:'h_guard', rep:true, max:12, name:'Hero Armour', desc:'+12% hero health', g:35, gs:20, i:0},
  {grp:'hero', id:'h_ult',   rep:true, max:10, name:'War Spirit', desc:'Special recharges 6% faster', g:45, gs:25, i:0},
  {grp:'tower',id:'t_range', rep:true, max:10, name:'Watch Posts', desc:'+8% tower range', g:40, gs:22, i:0},
  {grp:'tower',id:'t_cannon',rep:true, max:12, name:'Powder Kegs', desc:'+12% cannon damage and blast', g:45, gs:25, i:0},
  {grp:'fence',id:'f_hp',    rep:true, max:10, name:'Oak Palisade', desc:'+12% fence health, repairs fences', g:35, gs:20, i:0},
  {grp:'castle',id:'c_hp',   rep:true, max:12, name:'Castle Walls', desc:'+12% castle health, heals castle', g:40, gs:22, i:0},
  {grp:'res', id:'r_loot',   rep:true, max:12, name:'Spoils of War', desc:'+15% gold from defeated foes', g:40, gs:22, i:0},
  {grp:'squad', id:'m_arrow', br:'Mastery', tt:'all', rep:true, max:15, name:'Weapon Mastery', desc:'+6% damage for every troop, tower and hero arrow', g:40, gs:20, i:0},
  {grp:'squad', id:'m_vital', br:'Mastery', tt:'all', rep:true, max:15, name:'Squad Vitality', desc:'+10% health for every troop', g:40, gs:20, i:0},
  {grp:'squad', id:'d_arrow', br:'Drills', tt:'arrow', rep:true, max:12, name:'Archery Drills', desc:'Arrow troops: +12% damage, +6% health', g:30, gs:18, i:0},
  {grp:'squad', id:'d_sword', br:'Drills', tt:'sword', rep:true, max:12, name:'Sword Drills', desc:'Sword troops: +12% damage, +6% health', g:30, gs:18, i:0},
  {grp:'squad', id:'d_magic', br:'Drills', tt:'magic', rep:true, max:12, name:'Spirit Drills', desc:'Magic troops: +12% damage, +6% health and healing', g:30, gs:18, i:0},
  {grp:'squad', id:'d_oni',   br:'Drills', tt:'oni',   rep:true, max:12, name:'Oni Drills', desc:'Oni troops: +12% damage, +6% health', g:30, gs:18, i:0},
  {grp:'hero', id:'m_hero',  br:'Mastery', rep:true, max:15, name:'Hero Might', desc:'+10% hero damage, +20 hero health', g:40, gs:25, i:0},
  {grp:'tower', id:'m_tower', br:'Mastery', rep:true, max:15, name:'Tower Drills', desc:'+10% tower fire rate', g:45, gs:25, i:0},
  {grp:'fence', id:'m_wall',  br:'Mastery', rep:true, max:10, name:'Stone Footings', desc:'+12% fence health, repairs fences', g:35, gs:20, i:0},
  {grp:'res', id:'m_rich',  br:'Mastery', rep:true, max:10, name:'Rich Veins', desc:'+25% mine gold and forge ingot output', g:50, gs:30, i:0},
  {grp:'castle', id:'m_repair',br:'Mastery', rep:true, max:999, name:'Castle Repair', desc:'Restore 25% castle health', g:30, gs:10, i:0},
  {grp:'squad', id:'steel1', br:'Steel', tt:'all', name:'Tamahagane Steel', desc:'+15% damage for every troop and arrow', g:15, i:0},
  {grp:'squad', id:'steel2', br:'Steel', tt:'all', req:'steel1', name:'Masterwork Steel', desc:'+15% damage for every troop and arrow', g:30, i:0},
  {grp:'squad', id:'steel3', br:'Steel', tt:'all', req:'steel2', name:'Demon Piercer', desc:'+25% damage for everything, arrows +25% vs bosses', g:20, i:4},
  {grp:'hero', id:'vol2',   br:'Volley', req:'vol1', att:['arrow','wind'], name:'Storm Bow',  desc:'Hero fires a 3-arrow spread',   g:35, i:0},
  {grp:'hero', id:'h_sweep', br:'Hero', att:['melee'],  name:'Whirlwind Edge', desc:'Sweeps hit a wider arc and strike twice', g:45, i:0},
  {grp:'hero', id:'h_edge',  br:'Hero', att:['blade'],  name:"Assassin's Edge", desc:'+15% critical chance and +60% critical damage', g:45, i:0},
  {grp:'hero', id:'h_orb',   br:'Hero', att:['orb','fox'], name:'Greater Talisman', desc:'+45% blast radius on hero orbs', g:45, i:0},
  {grp:'hero', id:'h_frost', br:'Hero', att:['ice'],    name:'Deep Freeze', desc:'Ice slash slows far harder and lasts twice as long', g:45, i:0},
  {grp:'hero', id:'h_burn',  br:'Hero', att:['flame'],  name:'Everburn', desc:'+70% burn damage from hero flames', g:45, i:0},
  {grp:'hero', id:'h_fork',  br:'Hero', att:['bolt'],   name:'Forked Lightning', desc:'Hero lightning chains through 3 more foes', g:45, i:0},
  {grp:'tower', id:'vol3',   br:'Volley', req:'vol1', name:'Rain of Arrows', desc:'Towers fire an extra arrow',g:20, i:5},
  {grp:'squad', id:'fire1',  br:'Fire',  tt:'all', el:'fire',  name:'Fire Weapons',   desc:'Every troop hit and arrow burns foes for 3s', g:25, i:0},
  {grp:'squad', id:'fire2',  br:'Fire',  tt:'all', req:'fire1', name:'Ember Burst',  desc:'Burning foes explode on death',g:30, i:3},
  {grp:'squad', id:'fire3',  br:'Fire',  tt:'all', req:'fire2', name:'Inferno',      desc:'Burn damage doubled',         g:30, i:6},
  {grp:'squad', id:'frost1', br:'Frost', tt:'all', el:'frost', name:'Frost Weapons',  desc:'Every troop hit and arrow slows foes 35%', g:25, i:0},
  {grp:'squad', id:'frost2', br:'Frost', tt:'all', req:'frost1', name:'Glacial Bite',desc:'8% chance to freeze solid',   g:30, i:3},
  {grp:'squad', id:'frost3', br:'Frost', tt:'all', req:'frost2', name:'Absolute Zero',desc:'55% slow, 15% freeze',       g:30, i:6},
  {grp:'squad', id:'bolt1',  br:'Thunder', tt:'all', el:'bolt',  name:'Thunder Weapons',desc:'Every troop hit and arrow chains to 1 more foe', g:25, i:0},
  {grp:'squad', id:'bolt2',  br:'Thunder', tt:'all', req:'bolt1', name:'Raijin Chain', desc:'Chain to 2 more foes',        g:30, i:3},
  {grp:'squad', id:'bolt3',  br:'Thunder', tt:'all', req:'bolt2', name:'Heaven Splitter',desc:'Chain 3, stuns bosses',     g:30, i:6},
  {grp:'squad', id:'vol1',   br:'Arrow', tt:'arrow', name:'Twin Shot', desc:'Arrow troops fire a 2nd shot at another foe', g:20, i:0},
  {grp:'squad', id:'blade1', br:'Sword', tt:'sword', name:'Honed Blades',  desc:'Sword troops +25% damage', g:20, i:0},
  {grp:'squad', id:'blade2', br:'Sword', tt:'sword', req:'blade1', name:'Crescent Cleave', desc:'Sword troops hit 2 extra foes', g:30, i:2},
  {grp:'squad', id:'blade3', br:'Sword', tt:'sword', req:'blade2', name:'Shadow Strike',   desc:'Sword troops +15% crit chance, crits deal x3.5', g:20, i:5},
  {grp:'squad', id:'spirit1',br:'Magic', tt:'magic', name:'Paper Wards', desc:'Magic blasts 35% larger, healing +35%', g:25, i:0},
  {grp:'squad', id:'spirit2',br:'Magic', tt:'magic', req:'spirit1', name:'Healing Charms', desc:'Magic attacks heal nearby troops',g:25, i:3},
  {grp:'squad', id:'oni1',   br:'Oni', tt:'oni', name:'Iron Hide', desc:'Oni troops +40% health, take 20% less damage', g:25, i:0},
  {grp:'squad', id:'oni2',   br:'Oni', tt:'oni', req:'oni1', name:'Earthshaker', desc:'Oni troop hits splash and stagger nearby foes', g:30, i:3},
  {grp:'squad', id:'oni3',   br:'Oni', tt:'oni', req:'oni2', name:'Demon Fury', desc:'Oni troops +40% vs bosses, crack boss guard 3x faster', g:25, i:6},
  {grp:'fence', id:'spirit3',br:'Spirit', req:'spirit2', name:'Blessed Barrier',desc:'Fences regenerate 8 HP/s', g:30, i:5}
];
const PERKS = [
  {id:'vet',     name:'Standing Army',   desc:'+1 extra archer waiting at the start', base:60, max:10, at:l=>l?`${l} archer${l>1?'s':''} at the start`:'no extra archers'},
  {id:'cap',     name:'Command Tent',    desc:'+2 squad command points',              base:80, at:l=>`${10+2*l} command points`},
  {id:'towerdmg',name:'Tower Fletchers', desc:'+8% watchtower arrow damage',          base:70, at:l=>`towers +${8*l}% damage`},
  {id:'cannon',  name:'Siege Engineers', desc:'+10% cannon tower damage',             base:80, at:l=>`cannons +${10*l}% damage`},
  {id:'arrows',  name:'Fletcher Guild',  desc:'+8% squad and tower arrow damage',     base:70, at:l=>`arrows +${8*l}% damage`},
  {id:'hero',    name:'Hero Training',   desc:'+12% hero damage',                     base:70, at:l=>`hero +${12*l}% damage`},
  {id:'ult',     name:'Focused Spirit',  desc:'Special attack recharges 5% faster',   base:90, max:13, at:l=>`special every ${Math.round(26*Math.max(0.35,1-0.05*l))}s`},
  {id:'squadhp', name:'Battle Hardened', desc:'+8% health for every squad unit',      base:70, at:l=>`squad +${8*l}% health`},
  {id:'c_arrow', name:'🏹 Arrow Corps',  desc:'Arrow troops +8% damage, +5% health',  base:70, at:l=>`arrow troops +${8*l}% damage`},
  {id:'c_sword', name:'⚔️ Sword Corps',  desc:'Sword troops +8% damage, +5% health',  base:70, at:l=>`sword troops +${8*l}% damage`},
  {id:'c_magic', name:'🔮 Magic Corps',  desc:'Magic troops +8% damage and healing, +5% health', base:70, at:l=>`magic troops +${8*l}% damage`},
  {id:'c_oni',   name:'👹 Oni Corps',    desc:'Oni troops +8% damage, +5% health',    base:70, at:l=>`oni troops +${8*l}% damage`},
  {id:'slayer',  name:'Monster Slayer',  desc:'+5% damage to bosses',                 base:90, at:l=>`bosses take +${5*l}% damage`},
  {id:'guard',   name:'Siege Breakers',  desc:'+15% damage to boss guard',            base:80, max:15, at:l=>`guard breaks ${15*l}% faster`},
  {id:'herohp',  name:'Hero Constitution',desc:'+8% hero health',                     base:65, at:l=>`hero +${8*l}% health`},
  {id:'bless',   name:'Blessed Castle',  desc:'+10% castle health',                   base:60, at:l=>`castle +${10*l}% health`},
  {id:'fence',   name:'Iron Walls',      desc:'+10% fence health',                    base:55, max:10, at:l=>`fences +${10*l}% health`},
  {id:'build',   name:'Master Builders', desc:'Buildings cost 4% less',               base:75, max:12, at:l=>`buildings ${4*l}% cheaper`},
  {id:'train',   name:'Rapid Training',  desc:'Units train 7% faster',                base:65, at:l=>`training ${7*l}% faster`},
  {id:'chest',   name:'War Chest',       desc:'+10 starting gold',                    base:45, at:l=>`start with ${6+10*l} gold`},
  {id:'magnet',  name:'Gold Magnet',     desc:'+15% coin pickup range',               base:50, at:l=>`pickup range +${15*l}%`}
];
const PERK_MAX=20;   /* v80: 10 -> 20 levels; past Lv 10 each level costs 20% more instead of 42% */
const pmax=p=>p.max||PERK_MAX;
const perkCost=(p,lv)=>Math.round(p.base*(lv<10?Math.pow(1.42,lv):Math.pow(1.42,9)*Math.pow(1.2,lv-9))/5)*5;
const PK=id=>(SAVE.perks&&SAVE.perks[id])||0;
const HEROES = {
  ronin:  {name:'Ronin Archer',     sprite:'hero',    rarity:'Starter',   price:0,    jade:0,  hp:260, speed:5.6, h:2.15, attack:'arrow', dmg:18, cd:0.5,  range:7.5, desc:'Rapid arrows. The Storm Bow upgrade adds a 3-arrow spread.', passive:'Balanced all-rounder'},
  samurai:{name:'Samurai Captain',  sprite:'samurai', rarity:'Rare',      price:250,  jade:0,  hp:430, speed:5.4, h:2.2,  attack:'melee', dmg:44, cd:0.6,  range:2.3, desc:'Sweeping katana hits every foe in front of him.', passive:'Squad +15% health'},
  onmyoji:{name:'Onmyoji Sage',     sprite:'onmyoji', rarity:'Rare',      price:400,  jade:0,  hp:240, speed:5.4, h:2.15, attack:'orb',   dmg:32, cd:0.95, range:8.5, desc:'Talisman blasts that damage and slow whole groups.', passive:'Fences repair 6 HP/s'},
  ninja:  {name:'Shadow Ninja',     sprite:'ninja',   rarity:'Epic',      price:550,  jade:0,  hp:290, speed:7.0, h:1.95, attack:'blade', dmg:34, cd:0.3,  range:2.4, desc:'Lightning-fast strikes with 35% critical hits.', passive:'Moves 25% faster'},
  tengu:  {name:'Tengu Lord',       sprite:'tengu',   rarity:'Epic',      price:700,  jade:8,  req:1, hp:340, speed:6.2, h:2.7, attack:'wind', dmg:21, cd:0.55, range:8.5, desc:'Hurls 3 wind feathers at different foes.', passive:'Call-wave bonus +50%'},
  kitsune:{name:'Kyubi Fox Spirit', sprite:'kitsune', rarity:'Legendary', price:900,  jade:12, req:2, hp:310, speed:5.8, h:2.7, attack:'fox',  dmg:34, cd:0.8,  range:8.5, desc:'Foxfire bursts that set groups of foes ablaze.', passive:'+25% gold from defeated foes'},
  yuki:   {name:'Frost General',    sprite:'yuki',    rarity:'Legendary', price:1100, jade:18, req:3, hp:490, speed:5.3, h:2.8, attack:'ice',  dmg:42, cd:0.85, range:3.0, desc:'Ice slash that hits every nearby foe and slows them.', passive:'Towers +20% damage'},
  shogun: {name:'Oni Shogun',       sprite:'shogun',  rarity:'Mythic',    price:1600, jade:30, req:4, hp:640, speed:5.2, h:3.1, attack:'flame',dmg:58, cd:0.9,  range:3.2, desc:'Flaming greatsword that burns everything around him.', passive:'Hero and squad +15% damage'},
  kappa:  {name:'Kappa King',       sprite:'kappa',   rarity:'Legendary', price:1300, jade:22, req:5, hp:540, speed:5.6, h:2.8, attack:'orb',  dmg:42, cd:0.8,  range:8.5, desc:'Water bombs that crash on groups and slow them.', passive:'Squad heals 3 HP/s'},
  gasha:  {name:'Gashadokuro',      sprite:'gasha',   rarity:'Mythic',    price:1900, jade:36, req:6, hp:780, speed:5.0, h:3.4, attack:'melee',dmg:74, cd:1.0,  range:3.4, desc:'Giant bone sweeps that crush every foe in front.', passive:'Castle +30% health'},
  raijin: {name:'Raijin',           sprite:'raijin',  rarity:'Mythic',    price:2400, jade:45, req:7, hp:620, speed:6.0, h:3.2, attack:'bolt', dmg:38, cd:0.6,  range:9,   desc:'Lightning that chains through 5 foes.', passive:'Every arrow chains to 1 extra foe'},
  nue:    {name:'Nue',        sprite:'nue',    rarity:'Legendary', price:1500, jade:25, req:8,  hp:560, speed:6.4, h:2.9, attack:'blade', dmg:52, cd:0.42, range:2.6, desc:'Savage claw strikes with a lashing snake tail.', passive:'Hero moves 15% faster'},
  ryujin: {name:'Ryujin',     sprite:'ryujin', rarity:'Mythic',    price:2000, jade:34, req:9,  hp:600, speed:5.8, h:3.2, attack:'orb',   dmg:54, cd:0.75, range:9,   desc:'Tidal bursts that soak and slow whole groups.', passive:'Squad heals 5 HP/s'},
  tsuchi: {name:'Tsuchigumo', sprite:'tsuchi', rarity:'Mythic',    price:2300, jade:40, req:10, hp:640, speed:6.0, h:2.9, attack:'ice',   dmg:56, cd:0.8,  range:3.2, desc:'Web burst that snares every foe around you.', passive:'Foes near you are slowed'},
  nurari: {name:'Nurarihyon', sprite:'nurari', rarity:'Mythic',    price:2600, jade:46, req:11, hp:520, speed:6.2, h:2.9, attack:'fox',   dmg:58, cd:0.7,  range:9,   desc:'Spirit flames that burn through crowds.', passive:'+35% gold from defeated foes'},
  orochi: {name:'Orochi',     sprite:'orochi', rarity:'Mythic',    price:3000, jade:55, req:12, hp:820, speed:5.4, h:3.4, attack:'flame', dmg:78, cd:0.85, range:3.6, desc:'Eight heads strike everything around you.', passive:'Castle +40% health'},
  namazu: {name:'Namazu',     sprite:'namazu', rarity:'Mythic',    price:3400, jade:62, req:13, hp:900, speed:5.2, h:3.2, attack:'melee', dmg:86, cd:0.8,  range:3.6, desc:'Body slams that shake the ground.', passive:'Squad +25% health'},
  mao:    {name:'Mao',        sprite:'mao',    rarity:'Mythic',    price:4200, jade:80, req:14, hp:950, speed:6.2, h:3.5, attack:'bolt',  dmg:70, cd:0.5,  range:9.5, desc:'Void lightning that chains through 5 foes.', passive:'Hero and squad +25% damage'},
  akaoni: {name:'Akaoni',     sprite:'akaoni',  rarity:'Epic',   price:800,  jade:10, req:0,  hp:520, speed:5.4, h:3.0, attack:'melee',dmg:60, cd:0.85, range:3.2, desc:'Iron club sweeps that flatten everything in front.', passive:'Squad +10% damage'},
  brute:  {name:'Aooni',      sprite:'brute',   rarity:'Rare',   price:500,  jade:4,  req:1,  hp:460, speed:5.6, h:2.7, attack:'melee',dmg:48, cd:0.8,  range:2.9, desc:'Heavy club smashes with a wide reach.', passive:'Castle +15% health'},
  umibozu:{name:'Umibozu',    sprite:'umibozu', rarity:'Mythic', price:2800, jade:50, req:15, hp:880, speed:5.6, h:3.3, attack:'orb',  dmg:66, cd:0.75, range:9.5, desc:'Crashing waves that drown whole roads.', passive:'Squad heals 6 HP/s'},
  kamaitachi:{name:'Kamaitachi', sprite:'kamaitachi', rarity:'Mythic', price:3100, jade:56, req:16, hp:700, speed:7.4, h:2.9, attack:'blade',dmg:62, cd:0.28, range:2.8, desc:'Blurring sickle strikes with huge critical hits.', passive:'Hero moves 25% faster'},
  daidara:{name:'Daidarabotchi', sprite:'daidara', rarity:'Mythic', price:3600, jade:64, req:17, hp:1200, speed:4.9, h:3.9, attack:'melee',dmg:110, cd:1.0, range:4.2, desc:'Mountain-sized swings that crush crowds.', passive:'Castle +50% health'},
  hannya: {name:'Hannya',     sprite:'hannya',  rarity:'Mythic', price:4000, jade:72, req:18, hp:820, speed:6.2, h:3.2, attack:'fox',  dmg:78, cd:0.65, range:9.5, desc:'Jealous blue flames that burn everything.', passive:'+40% gold from defeated foes'},
  mikaboshi:{name:'Amatsu Mikaboshi', sprite:'mikaboshi', rarity:'Mythic', price:5000, jade:90, req:19, hp:1100, speed:6.4, h:3.6, attack:'bolt', dmg:95, cd:0.5, range:10, desc:'Starfall lightning that chains through the horde.', passive:'Hero and squad +30% damage'},
  ushioni:{name:'Ushi-oni',   sprite:'ushioni', rarity:'Mythic', price:5600, jade:100, req:20, hp:1250, speed:6.6, h:3.4, attack:'melee',dmg:120, cd:0.7, range:3.6, desc:'Chained horns that gore everything in front.', passive:'Hero and squad +15% damage'},
  shuten: {name:'Shuten-doji',sprite:'shuten',  rarity:'Mythic', price:6400, jade:115, req:21, hp:1400, speed:5.8, h:3.7, attack:'flame',dmg:140, cd:0.85, range:4.0, desc:'Iron club and demon fire that burn crowds away.', passive:'Squad +30% health'},
  kirin:  {name:'Kirin',      sprite:'kirin',   rarity:'Mythic', price:7200, jade:130, req:22, hp:1150, speed:7.2, h:3.4, attack:'bolt', dmg:130, cd:0.45, range:10.5, desc:'Antler lightning that leaps across the horde.', passive:'Towers +35% damage'},
  enma:   {name:'Enma-O',     sprite:'enma',    rarity:'Mythic', price:8200, jade:150, req:23, hp:1500, speed:6.0, h:3.6, attack:'fox',  dmg:150, cd:0.6, range:10, desc:'Hellfire judgement that burns whole roads.', passive:'Castle +60% health'},
  susanoo:{name:'Susanoo',    sprite:'susanoo', rarity:'Mythic', price:9500, jade:180, req:24, hp:1700, speed:7.0, h:3.8, attack:'bolt', dmg:175, cd:0.42, range:11, desc:'The storm god himself: chained thunder without end.', passive:'Hero and squad +40% damage'},
  jorogumo:{name:'Jorogumo', sprite:'jorogumo', rarity:'Mythic', price:11000, jade:200, req:25, hp:1450, speed:7.0, h:3.5, attack:'ice',  dmg:165, cd:0.55, range:4.0, desc:'Silk nets that snare and shred everything nearby.', passive:'Foes near you are slowed'},
  karura:  {name:'Karura',   sprite:'karura',   rarity:'Mythic', price:12500, jade:230, req:26, hp:1400, speed:7.6, h:3.5, attack:'flame',dmg:185, cd:0.6,  range:4.2, desc:'Wings of fire that burn everything around you.', passive:'Squad +35% damage'},
  kuzuryu: {name:'Kuzuryu',  sprite:'kuzuryu',  rarity:'Mythic', price:14000, jade:260, req:27, hp:1800, speed:6.6, h:3.8, attack:'orb',  dmg:200, cd:0.6,  range:11, desc:'Nine torrents that crash across the field.', passive:'Squad heals 10 HP/s'},
  izanami: {name:'Izanami',  sprite:'izanami',  rarity:'Mythic', price:16000, jade:300, req:28, hp:1650, speed:6.8, h:3.7, attack:'fox',  dmg:215, cd:0.55, range:11, desc:'Ghost fire of the underworld that never stops burning.', passive:'+60% gold from defeated foes'},
  tsukuyomi:{name:'Tsukuyomi',sprite:'tsukuyomi',rarity:'Mythic',price:20000, jade:360, req:29, hp:2100, speed:7.4, h:4.0, attack:'bolt', dmg:240, cd:0.4,  range:12, desc:'Moonlight blades that cut through everything.', passive:'Hero and squad +55% damage'},
  raiju:   {name:'Raiju',      sprite:'raiju',     rarity:'Mythic', price:22000, jade:400, req:30, hp:1700, speed:8.0, h:3.4, attack:'bolt', dmg:230, cd:0.35, range:11, desc:'A lightning wolf that never stops moving.', passive:'Hero moves 30% faster'},
  baku:    {name:'Baku',       sprite:'baku',      rarity:'Mythic', price:24000, jade:440, req:31, hp:2300, speed:6.2, h:3.6, attack:'orb',  dmg:245, cd:0.6,  range:11, desc:'Devours dreams and hurls them back as nightmares.', passive:'Squad heals 14 HP/s'},
  onryo:   {name:'Onryo',      sprite:'onryo',     rarity:'Mythic', price:26000, jade:480, req:32, hp:1900, speed:7.4, h:3.5, attack:'blade',dmg:210, cd:0.3,  range:3.0, desc:'A ghost blade that strikes faster than sight.', passive:'Hero and squad +45% damage'},
  shachi:  {name:'Shachihoko', sprite:'shachi',    rarity:'Mythic', price:28000, jade:520, req:33, hp:2600, speed:6.6, h:3.6, attack:'flame',dmg:260, cd:0.6,  range:4.4, desc:'Castle guardian whose torrents sweep the field.', passive:'Castle +80% health'},
  amaterasu:{name:'Amaterasu', sprite:'amaterasu', rarity:'Mythic', price:34000, jade:600, req:34, hp:2600, speed:7.6, h:3.9, attack:'bolt', dmg:300, cd:0.38, range:12, desc:'Sunlight arrows that erase whole waves.', passive:'Hero and squad +70% damage'},
  fujin:     {name:'Fujin',      sprite:'fujin',      rarity:'Mythic', price:38000, jade:660, req:35, hp:2400, speed:8.2, h:3.6, attack:'wind',  dmg:250, cd:0.4,  range:11, desc:'Unleashes storms of razor wind at three foes at once.', passive:'Hero moves 35% faster'},
  yukionna:  {name:'Yuki-onna',  sprite:'yukionna',   rarity:'Mythic', price:42000, jade:720, req:36, hp:2300, speed:7.4, h:3.6, attack:'ice',   dmg:280, cd:0.5,  range:4.6, desc:'A blizzard that freezes everything around her.', passive:'Foes near you are slowed'},
  benkei:    {name:'Benkei',     sprite:'benkei',     rarity:'Mythic', price:46000, jade:780, req:37, hp:3400, speed:6.6, h:3.8, attack:'melee', dmg:330, cd:0.55, range:3.4, desc:'A naginata sweep that cuts through whole ranks.', passive:'Squad +45% health'},
  kagutsuchi:{name:'Kagutsuchi', sprite:'kagutsuchi', rarity:'Mythic', price:50000, jade:840, req:38, hp:2800, speed:7.8, h:3.6, attack:'flame', dmg:320, cd:0.5,  range:4.8, desc:'Fists of fire that burn every foe nearby.', passive:'Hero and squad +60% damage'},
  izanagi:   {name:'Izanagi',    sprite:'izanagi',    rarity:'Mythic', price:60000, jade:1000,req:39, hp:3200, speed:7.6, h:4.0, attack:'bolt',  dmg:360, cd:0.36, range:12.5, desc:'Heavenly spear light that chains across the field.', passive:'Hero and squad +80% damage'},
  takemika:{name:'Takemikazuchi', sprite:'takemika', rarity:'Divine', price:70000, jade:1150, req:40, hp:3500, speed:7.6, h:4.2, attack:'bolt', dmg:390, cd:0.36, range:12.5, desc:'Thunder-sword lightning that chains across the field.', passive:'Hero and squad +85% damage', pass:{dmg:1.85}},
  hachiman:{name:'Hachiman', sprite:'hachiman', rarity:'Divine', price:74000, jade:1200, req:41, hp:3600, speed:7.8, h:4.3, attack:'wind', dmg:330, cd:0.36, range:12, desc:'War-god arrows that strike three foes at once.', passive:'Towers +50% damage', pass:{tower:1.5}},
  bishamon:{name:'Bishamonten', sprite:'bishamon', rarity:'Divine', price:78000, jade:1260, req:42, hp:4400, speed:6.8, h:4.3, attack:'melee', dmg:470, cd:0.52, range:4.2, desc:'A guardian spear sweep that flattens whole ranks.', passive:'Castle +90% health', pass:{castle:1.9}},
  inari:{name:'Inari', sprite:'inari', rarity:'Divine', price:82000, jade:1320, req:43, hp:3400, speed:7.8, h:4.1, attack:'fox', dmg:410, cd:0.5, range:11.5, desc:'Foxfire that sets entire waves ablaze.', passive:'+70% gold from defeated foes', pass:{gold:1.7}},
  saruta:{name:'Sarutahiko', sprite:'saruta', rarity:'Divine', price:86000, jade:1380, req:44, hp:4600, speed:8.2, h:4.4, attack:'melee', dmg:490, cd:0.5, range:4.4, desc:'Colossal blows that crush everything in reach.', passive:'Hero moves 40% faster', pass:{speed:1.4}},
  minaka:{name:'Ame-no-Minakanushi', sprite:'minaka', rarity:'Divine', price:90000, jade:1450, req:45, hp:3800, speed:7.4, h:4.3, attack:'orb', dmg:450, cd:0.55, range:12, desc:'Heaven seals that crash down on whole groups.', passive:'Squad heals 18 HP/s', pass:{heal:18}},
  kunitoko:{name:'Kuninotokotachi', sprite:'kunitoko', rarity:'Divine', price:95000, jade:1520, req:46, hp:5200, speed:6.8, h:4.5, attack:'melee', dmg:540, cd:0.55, range:4.6, desc:'The world pillar falls on everything in front.', passive:'Squad +50% health', pass:{squadHp:1.5}},
  yatono:{name:'Yato-no-Kami', sprite:'yatono', rarity:'Divine', price:100000, jade:1600, req:47, hp:4000, speed:8.0, h:4.3, attack:'blade', dmg:420, cd:0.28, range:3.2, desc:'Serpent fangs that strike faster than sight.', passive:'Foes near you are slowed, +30% damage', pass:{slow:1,dmg:1.3}},
  marishi:{name:'Marishiten', sprite:'marishi', rarity:'Divine', price:105000, jade:1680, req:48, hp:4100, speed:7.8, h:4.3, attack:'bolt', dmg:470, cd:0.34, range:13, desc:'Dawn light that leaps from foe to foe.', passive:'Hero and squad +95% damage', pass:{dmg:1.95}},
  mioya:{name:'Ame-no-Mioya', sprite:'mioya', rarity:'Divine', price:115000, jade:1800, req:49, hp:4800, speed:7.8, h:4.5, attack:'wind', dmg:460, cd:0.34, range:12.5, desc:'Sky-father gales that cut down three foes at once.', passive:'Hero and squad +100% damage, castle +50% health', pass:{dmg:2.0,castle:1.5}},
  wata:{name:'Watatsumi', sprite:'wata', rarity:'Divine', price:125000, jade:1950, req:50, hp:4900, speed:7.8, h:5.5, attack:'orb', dmg:520, cd:0.5, range:12.5, desc:'Abyssal tides that drown whole roads.', passive:'Squad heals 22 HP/s and +30% health', pass:{heal:22,squadHp:1.3}},
  oyama:{name:'Oyamatsumi', sprite:'oyama', rarity:'Divine', price:135000, jade:2100, req:51, hp:6200, speed:7.0, h:5.3, attack:'melee', dmg:640, cd:0.55, range:4.8, desc:'Mountain hammer blows that shake the battlefield.', passive:'Castle +120% health, squad +40% health', pass:{castle:2.2,squadHp:1.4}},
  kurao:{name:'Kuraokami', sprite:'kurao', rarity:'Divine', price:145000, jade:2250, req:52, hp:5000, speed:8.2, h:5.0, attack:'ice', dmg:600, cd:0.45, range:5.2, desc:'A frost-dragon blizzard that freezes everything near.', passive:'Foes near you are slowed, towers +50% damage', pass:{slow:1,tower:1.5}},
  magatsu:{name:'Magatsuhi', sprite:'magatsu', rarity:'Divine', price:155000, jade:2400, req:53, hp:5400, speed:8.0, h:6.2, attack:'flame', dmg:680, cd:0.45, range:5.2, desc:'Calamity fire that burns every foe around.', passive:'Hero and squad +120% damage', pass:{dmg:2.2}},
  ryugu:{name:'Ryugu-O', sprite:'ryugu', rarity:'Divine', price:175000, jade:2700, req:54, hp:5600, speed:8.2, h:5.7, attack:'bolt', dmg:620, cd:0.32, range:13.5, desc:'Dragon-pearl lightning that never stops chaining.', passive:'Hero and squad +100% damage, +80% gold, squad heals 20 HP/s', pass:{dmg:2.0,gold:1.8,heal:20}},
  chochin:{name:'Chochin-o', sprite:'chochin', rarity:'Divine', price:190000, jade:2900, req:55, hp:6000, speed:7.8, h:6.44, attack:'fox', dmg:640, cd:0.5, range:12.5, desc:'A hundred lantern flames that never go out.', passive:'Hero and squad +105% damage, foes burn longer', pass:{dmg: 2.05}},
  kane:{name:'Kane-no-Kami', sprite:'kane', rarity:'Divine', price:202000, jade:3070, req:56, hp:7600, speed:6.8, h:6.94, attack:'melee', dmg:720, cd:0.62, range:3.4, desc:'Each swing tolls a bell that shakes the earth.', passive:'Castle +140% health, squad +60% health', pass:{castle: 2.4, squadHp: 1.6}},
  karakasa:{name:'Karakasa Shogun', sprite:'karakasa', rarity:'Divine', price:214000, jade:3240, req:57, hp:6400, speed:8.4, h:7.01, attack:'blade', dmg:700, cd:0.32, range:2.8, desc:'A rain of blades from under the red canopy.', passive:'Hero moves 45% faster, +110% damage', pass:{speed: 1.45, dmg: 2.1}},
  ungai:{name:'Ungaikyo', sprite:'ungai', rarity:'Divine', price:226000, jade:3410, req:58, hp:6200, speed:8.0, h:6.42, attack:'bolt', dmg:680, cd:0.3, range:13.5, desc:'Light caught in bronze, thrown back a thousandfold.', passive:'Hero and squad +115% damage, towers +60% damage', pass:{dmg: 2.15, tower: 1.6}},
  orizuru:{name:'Orizuru-hime', sprite:'orizuru', rarity:'Divine', price:238000, jade:3580, req:59, hp:6000, speed:9.0, h:6.2, attack:'wind', dmg:660, cd:0.42, range:13.0, desc:'A thousand folded wings cut like winter wind.', passive:'Hero moves 50% faster, +100% gold, foes near you are slowed', pass:{speed: 1.5, gold: 2.0, slow: 0.3}},
  daruma:{name:'Daruma Taishi', sprite:'daruma', rarity:'Divine', price:250000, jade:3750, req:60, hp:8200, speed:6.6, h:8.86, attack:'flame', dmg:820, cd:0.7, range:3.6, desc:'Knock him down seven times; he rises eight.', passive:'Hero and squad +125% damage, castle +80% health', pass:{dmg: 2.25, castle: 1.8}},
  biwa:{name:'Biwa Bokuboku', sprite:'biwa', rarity:'Divine', price:262000, jade:3920, req:61, hp:6600, speed:8.0, h:7.84, attack:'bolt', dmg:740, cd:0.3, range:13.5, desc:'Every string plucked is a thunderclap.', passive:'Hero and squad +125% damage, squad heals 24 HP/s', pass:{dmg: 2.25, heal: 24}},
  okina:{name:'Okina-no-Men', sprite:'okina', rarity:'Divine', price:274000, jade:4090, req:62, hp:6800, speed:7.8, h:5.74, attack:'orb', dmg:780, cd:0.45, range:13.0, desc:'A smiling mask; four more behind it.', passive:'Hero and squad +130% damage, +100% gold', pass:{dmg: 2.3, gold: 2.0}},
  kotoryu:{name:'Koto-no-Ryu', sprite:'kotoryu', rarity:'Divine', price:286000, jade:4260, req:63, hp:7000, speed:8.2, h:6.38, attack:'ice', dmg:800, cd:0.55, range:3.4, desc:'Thirteen strings, thirteen frozen notes.', passive:'Hero and squad +135% damage, foes near you are slowed', pass:{dmg: 2.35, slow: 0.35}},
  tsukumo:{name:'Tsukumo-no-Kami', sprite:'tsukumo', rarity:'Divine', price:298000, jade:4430, req:64, hp:8400, speed:8.0, h:6.95, attack:'melee', dmg:900, cd:0.5, range:3.6, desc:'An empty armour, filled by a hundred years of waiting.', passive:'Hero and squad +150% damage, +100% gold, squad heals 26 HP/s', pass:{dmg: 2.5, gold: 2.0, heal: 26}},
  gokaryu:{name:"Gokaryu", sprite:'gokaryu', rarity:'Kaiju God', price:310000, jade:4600, req:65, hp:9000, speed:7.6, h:9.2, attack:'flame', dmg:950, cd:0.45, range:7.5, desc:"Ember breath that turns a whole road to glass.", passive:"Hero and squad +160% damage, foes burn longer", pass:{dmg:2.6}},
  mizuchi:{name:"Mizuchi", sprite:'mizuchi', rarity:'Kaiju God', price:325000, jade:4800, req:66, hp:12000, speed:7.2, h:8.2, attack:'melee', dmg:980, cd:0.55, range:6.4, desc:"A tail that parts the sea, a breath that boils it.", passive:"Castle +150% health, squad +50% health", pass:{castle:2.5,squadHp:1.5}},
  genbu:{name:"Genbu", sprite:'genbu', rarity:'Kaiju God', price:340000, jade:5000, req:67, hp:14000, speed:6.0, h:9.0, attack:'orb', dmg:900, cd:0.50, range:13.0, desc:"The mountain exhales and the wounded stand.", passive:"Squad heals 32 HP/s and +60% health", pass:{heal:32,squadHp:1.6}},
  yamata:{name:"Yamata", sprite:'yamata', rarity:'Kaiju God', price:355000, jade:5200, req:68, hp:9800, speed:9.2, h:9.4, attack:'flame', dmg:1000, cd:0.30, range:7.0, desc:"Three heads, three breaths, one hunger.", passive:"Foes near you are slowed, +60% damage", pass:{slow:1,dmg:1.6}},
  otori:{name:"Otori", sprite:'otori', rarity:'Kaiju God', price:370000, jade:5400, req:69, hp:9200, speed:9.0, h:9.6, attack:'bolt', dmg:1020, cd:0.32, range:13.5, desc:"Thunder rides in on its wings.", passive:"Hero and squad +140% damage, +120% gold", pass:{dmg:2.4,gold:2.2}},
  hitotsume:{name:"Hitotsume-Daibo", sprite:'hitotsume', rarity:'Kaiju God', price:390000, jade:5600, req:70, hp:13000, speed:7.8, h:9.4, attack:'melee', dmg:1250, cd:0.60, range:6.2, desc:"One eye, one club: the pass is closed.", passive:"Towers +80% damage, squad +40% health", pass:{tower:1.8,squadHp:1.4}},
  odokuro:{name:"Odokuro", sprite:'odokuro', rarity:'Kaiju God', price:410000, jade:5800, req:71, hp:11000, speed:7.4, h:10.0, attack:'orb', dmg:1050, cd:0.45, range:13.0, desc:"It eats the hunger of every army that falls.", passive:"Hero and squad +80% damage, squad heals 34 HP/s", pass:{dmg:1.8,heal:34}},
  mekaryu:{name:"Mekaryu", sprite:'mekaryu', rarity:'Kaiju God', price:430000, jade:6000, req:72, hp:10000, speed:9.4, h:8.8, attack:'bolt', dmg:1100, cd:0.35, range:6.0, desc:"An iron dragon-shogun whose reactor never cools.", passive:"Hero and squad +170% damage", pass:{dmg:2.7}},
  shishi:{name:"Shishi-O", sprite:'shishi', rarity:'Kaiju God', price:450000, jade:6300, req:73, hp:10500, speed:8.2, h:8.6, attack:'melee', dmg:1080, cd:0.40, range:6.5, desc:"A temple guardian carved from the mountain, roaring awake.", passive:"Foes near you are slowed, +90% damage", pass:{slow:1,dmg:1.9}},
  oshiro:{name:"Oshiro", sprite:'oshiro', rarity:'Kaiju God', price:520000, jade:7500, req:74, hp:18000, speed:6.6, h:10.4, attack:'melee', dmg:1400, cd:0.60, range:6.5, desc:"A whole castle falls on whatever stands before it.", passive:"Castle +300% health, squad +80% health", pass:{castle:4,squadHp:1.8}},
};
const RECRUITS = {
  archer: {name:'Archer',        sprite:'archer',  price:0,   jade:0, starter:true, desc:'Steady ranged damage. Trained at the Archery Range.'},
  samurai:{name:'Samurai',       sprite:'samurai', price:0,   jade:0, starter:true, desc:'Tough melee guard. Trained at the Dojo.'},
  onmyoji:{name:'Onmyoji Mage',  sprite:'onmyoji', price:200, jade:0, desc:'Area talisman blasts that slow enemies. Unlocks the Shrine in every stage.'},
  ninja:  {name:'Ninja Assassin',sprite:'ninja',   price:300, jade:0, desc:'Dashes to bosses and big foes for critical strikes. Unlocks the Hideout.'},
  oniw:   {name:'Oni Warrior',   sprite:'oni',     price:600, jade:5, req:1, desc:'Huge health and crushing club smashes. Unlocks the Oni Pit.'},
  yari:   {name:'Yari Spearman',  sprite:'yari',   price:250, jade:0,  desc:'Long spear reach, cheap and sturdy. Unlocks the Spear Yard.'},
  teppo:  {name:'Teppo Gunner',   sprite:'teppo',  price:450, jade:0,  req:2, desc:'Slow matchlock shots that hit very hard at long range. Unlocks the Gunnery.'},
  sohei:  {name:'Sohei Monk',     sprite:'sohei',  price:700, jade:6,  req:4, desc:'Heavily armoured naginata monk who holds the line. Unlocks the Temple Hall.'},
  miko:   {name:'Miko Priestess', sprite:'miko',   price:850, jade:10, req:6, desc:'Heals your squad and the castle instead of attacking. Unlocks the Kagura Shrine.'},
  tanuki: {name:'Tanuki Bomber',  sprite:'tanuki', price:1000,jade:14, req:8, desc:'Lobs bombs that blast whole groups. Unlocks the Tanuki Den.'},
  sumo:   {name:'Sumo Wrestler', sprite:'sumo',    price:1200, jade:16, req:10, desc:'A wall of muscle who knocks foes back with every thrust. Unlocks the Sumo Stable.'},
  kabuki: {name:'Kabuki Dancer', sprite:'kabuki',  price:1400, jade:20, req:12, desc:'Fan sweeps that hit wide groups and rally the squad. Unlocks the Kabuki Stage.'},
  falcon: {name:'Falconer',      sprite:'falcon',  price:1600, jade:24, req:14, desc:'Longest range in the army, strikes from far behind the wall. Unlocks the Falconry.'},
  kusari: {name:'Kusarigama',    sprite:'kusari',  price:1800, jade:28, req:16, desc:'Chain sickle that drags enemies out of the pack. Unlocks the Chain Yard.'},
  komainu:{name:'Komainu',       sprite:'komainu', price:2000, jade:32, req:18, desc:'A shrine lion-dog that chases down stragglers. Unlocks the Guardian Shrine.'},
  naginata:{name:'Naginata Maiden',sprite:'naginata',price:2400, jade:36, req:22, desc:'Wide polearm sweeps that cut up to four foes at once. Unlocks the Naginata Hall.'},
  tate:   {name:'Shield Guard',   sprite:'tate',   price:2800, jade:42, req:28, desc:'A walking wall: pulls nearby foes onto himself and shrugs off 45% of damage. Unlocks the Shield Barracks.'},
  foxmage:{name:'Kitsune Mage',   sprite:'foxmage',price:3200, jade:48, req:34, desc:'Hurls two foxfire orbs at different foes, burning whole groups. Unlocks the Fox Shrine.'},
  shugen: {name:'Flame Shugenja', sprite:'shugen', price:4000, jade:40, req:50, desc:'Hurls fire talismans that set whole groups burning. Unlocks the Fire Altar.'},
  kunoichi:{name:'Frost Kunoichi',sprite:'kunoichi',price:4500, jade:45, req:51, desc:'Lightning-fast ice kunai that chill and freeze foes, with critical hits. Unlocks the Frost Dojo.'},
  taiko:  {name:'Taiko Drummer',  sprite:'taiko',  price:5000, jade:50, req:52, desc:'Thunder drum beats shock every nearby foe and rally the squad. Unlocks the Drum Tower.'},
  duelist:{name:'Ronin Duelist',  sprite:'duelist',price:1500, jade:22, req:15, desc:'A lone blade who dashes in and cuts down a foe in a flash, with frequent critical strikes.'},
  tidecaller:{name:'Tide Caller', sprite:'tidecaller',price:2200, jade:34, req:25, desc:'Sweeps in a wave of cold water that soaks and slows a whole group.'},
  berserker:{name:'Hannya Berserker',sprite:'berserker',price:3600, jade:44, req:38, desc:'A demon-masked brute whose giant club hits two foes at once.'},
  bowmaster:{name:'Bow Master',  sprite:'bowmaster',price:4200, jade:46, req:44, desc:'A mountain archer with a huge longbow: very long range, piercing shots and sharp crits.'},
  cannoneer:{name:'Ozutsu Cannoneer',sprite:'cannoneer',price:4800, jade:52, req:48, desc:'Fires a hand cannon that blasts a wide area, slow but devastating.'}
};
const UNIT_SPR={archer:'archer',samurai:'samurai',onmyoji:'onmyoji',ninja:'ninja',oniw:'oni',yari:'yari',teppo:'teppo',sohei:'sohei',miko:'miko',tanuki:'tanuki',sumo:'sumo',kabuki:'kabuki',falcon:'falcon',kusari:'kusari',komainu:'komainu',shugen:'shugen',kunoichi:'kunoichi',taiko:'taiko',naginata:'naginata',tate:'tate',foxmage:'foxmage',duelist:'duelist',tidecaller:'tidecaller',berserker:'berserker',bowmaster:'bowmaster',cannoneer:'cannoneer'};
const MELEE_CLS=['samurai','oniw','yari','sohei','sumo','kusari','komainu','kunoichi','naginata','tate','duelist','berserker'];
/* v83 scenery budget: terrain grid sizes (ground, wide paint layer, detail layer; were 150, 110, 80) and the radius
   around the castle inside which trees keep their ink outline */
const TERRAIN_SEG=[112,80,56], TREE_OUTLINE_R=26;
/* v86: instanced trees keep only the instances near the camera view. They were all drawn every frame (about 100k triangles
   on Sakura Village), most of them off screen. The list is refreshed a few times a second and the margin is wide enough
   that a tree is back before it can slide into view or throw its shadow in. */
const TREEG=[]; let _tcT=0; const _tcV=new T.Vector3();
function cullTrees(dt,force){ if(!TREEG.length) return; _tcT-=dt; if(_tcT>0&&!force) return; _tcT=0.2; camera.updateMatrixWorld();
  for(const g of TREEG){ let k=0, sig=0; const n=g.mats.length;
    for(let i=0;i<n;i++){ let keep=false;
      for(const f of [0.05,0.55,1]){ _tcV.set(g.xs[i],g.ys[i]+g.hh*f,g.zs[i]).project(camera); if(_tcV.z<1&&Math.abs(_tcV.x)<1.35&&_tcV.y>-1.35&&_tcV.y<1.6){ keep=true; break; } }
      if(keep){ for(const m of g.ms) m.setMatrixAt(k,g.mats[i]); k++; sig=(sig*31+i+1)|0; } }
    if(sig!==g.sig||k!==g.k){ g.sig=sig; g.k=k; for(const m of g.ms){ m.count=k; m.instanceMatrix.needsUpdate=true; } } } }
const MELEE_AGGRO=7.5, MELEE_LEASH=11, MELEE_CHARGE=2.0;   /* v83: how far melee troops look, how far they may stray from the hero, sprint multiplier */
const ICONS = {acad_ground:'⚔️', acad_heavy:'👹', acad_mage:'⛩️', aup:'⬆️', sumopit:'🤼', kabukipit:'🎭', falconpit:'🦅', kusaripit:'⛓️', komainupit:'🦁', shugenpit:'🔥', kunoichipit:'❄️', taikopit:'🥁', naginatapit:'🗡️', tatepit:'🛡️', foxmagepit:'🦊', yaripit:'🔱', teppopit:'💥', soheipit:'🔔', mikopit:'🎐', tanukipit:'🧨', ctower:'💣', onipit:'👹', range:'🏹', dojo:'⚔️', shrine:'⛩️', ninja:'🥷', banner:'🎌', mine:'⛏️', forge:'🔥', armory:'🛡️', tower:'🗼', fence:'🪵', tup:'⬆️', lvl2:'⭐'};

/* ================================================================ helpers */
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const rand=(a,b)=>a+Math.random()*(b-a);
const irand=(a,b)=>Math.floor(rand(a,b+1));
const $=id=>document.getElementById(id);
function lerpAngle(a,b,t){ let d=(b-a)%(Math.PI*2); if(d>Math.PI)d-=Math.PI*2; if(d<-Math.PI)d+=Math.PI*2; return a+d*t; }
const easeOutBack=t=>{ const c1=1.9,c3=c1+1; return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2); };
function rng(seed){ let a=seed>>>0; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function segIntersect(ax,az,bx,bz,cx,cz,dx,dz){
  const d1x=bx-ax,d1z=bz-az,d2x=dx-cx,d2z=dz-cz, den=d1x*d2z-d1z*d2x; if(Math.abs(den)<1e-6) return false;
  const u=((cx-ax)*d2z-(cz-az)*d2x)/den, v=((cx-ax)*d1z-(cz-az)*d1x)/den; return u>=0&&u<=1&&v>=0&&v<=1;
}
function pointSegDist(px,pz,ax,az,bx,bz){ const vx=bx-ax,vz=bz-az,l=vx*vx+vz*vz; let t=l?((px-ax)*vx+(pz-az)*vz)/l:0; t=clamp(t,0,1); return Math.hypot(px-(ax+vx*t),pz-(az+vz*t)); }
const polar=(a,r)=>[KEEP.x+Math.sin(a)*r, KEEP.z-Math.cos(a)*r];
const angOf=(x,z)=>Math.atan2(x-KEEP.x, -(z-KEEP.z));
const colCache=new Map(); function C(hex){ let c=colCache.get(hex); if(!c){ c=new T.Color(hex); colCache.set(hex,c); } return c; }

/* ================================================================ save */
/* HUD buttons fire on finger-lift (pointerup), not 'click'. Phones do not send a click while another
   finger is on the screen, so with the click version a button could not be pressed while steering with the joystick. */
function onTap(el,fn){ if(!el) return; let down=null, last=0;
  el.addEventListener('pointerdown',e=>{ down=e.pointerId; el.classList.add('pressed'); e.stopPropagation(); });
  el.addEventListener('pointerup',e=>{ el.classList.remove('pressed'); if(down!==e.pointerId) return; down=null; last=performance.now(); if(el.disabled) return; fn(e); });
  el.addEventListener('pointercancel',()=>{ down=null; el.classList.remove('pressed'); });
  el.addEventListener('touchend',e=>{ if(e.cancelable) e.preventDefault(); },{passive:false});   /* no ghost click on whatever opens under the finger */
  el.addEventListener('click',e=>{ if(performance.now()-last<700) return; fn(e); }); }   /* keyboard and desktop fallback */
/* Phone HUD layout: one right-hand column at the bottom for actions (call wave, special, sky),
   one right-hand column at the top for settings (pause, speed, sound, zoom), with fixed gaps so nothing touches. */
(function(){ const st=document.createElement('style'); st.textContent=`
  #callWave{ right:10px; bottom:calc(env(safe-area-inset-bottom) + 14px); min-width:132px; }
  #ultBtn{ right:14px; bottom:calc(env(safe-area-inset-bottom) + 86px); width:80px; height:80px; }
  #ultBtn img{ width:60px; height:60px; margin:10px auto 0; }
  #sky2Btn{ right:18px; bottom:calc(env(safe-area-inset-bottom) + 180px); width:72px; height:72px; }
  #pauseBtn{ right:14px; top:calc(env(safe-area-inset-top) + 126px); }
  #spdBtn{ right:9px; top:calc(env(safe-area-inset-top) + 178px); }
  #zoom{ right:12px; top:calc(env(safe-area-inset-top) + 244px); gap:8px; }
  #zoom .zbtn{ width:42px; height:42px; font-size:22px; }
  #etBtn{ left:10px; bottom:calc(env(safe-area-inset-bottom) + 66px); }
  #armBtn{ left:10px; bottom:calc(env(safe-area-inset-bottom) + 14px); }
  #hud::after{ content:''; position:absolute; left:0; right:0; bottom:0; height:calc(env(safe-area-inset-bottom) + 132px); pointer-events:none; z-index:-1;
    background:linear-gradient(rgba(20,16,28,0),rgba(20,16,28,.32)); }
  #callWave.pressed,#ultBtn.pressed,#sky2Btn.pressed,#spdBtn.pressed,#pauseBtn.pressed,.zbtn.pressed,#armBtn.pressed,#etBtn.pressed{ transform:scale(.93); }
  .pad.under{ opacity:.22; }
  @media (max-height:700px){ #sky2Btn{ width:64px; height:64px; bottom:calc(env(safe-area-inset-bottom) + 172px); } #zoom{ top:calc(env(safe-area-inset-top) + 238px); gap:6px; } #zoom .zbtn{ width:38px; height:38px; } }
`; document.head.appendChild(st); })();
const SAVE_KEY='goldstack-keep-save-v2';
let SAVE={unlocked:1, stars:new Array(STAGES.length).fill(0), honor:0, perks:{chest:0,vet:0,bless:0}};
try{ const s=JSON.parse(localStorage.getItem(SAVE_KEY)||'null'); if(s&&s.stars) SAVE=Object.assign(SAVE,s); }catch(e){}
while(SAVE.stars.length<STAGES.length) SAVE.stars.push(0);
  SAVE.tier=SAVE.tier||[]; while(SAVE.tier.length<STAGES.length) SAVE.tier.push(0);
  SAVE.sky2own=SAVE.sky2own||[]; SAVE.sky2Lv=SAVE.sky2Lv||{}; SAVE.sky2=SAVE.sky2||null; SAVE.fused=SAVE.fused||[];
SAVE=Object.assign({heroes:['ronin'],hero:'ronin',units:[],jade:0,giftShop:false},SAVE); if(!SAVE.heroes.includes('ronin')) SAVE.heroes.push('ronin');
SAVE.perks=Object.assign({chest:0,vet:0,bless:0,hero:0,arrows:0,magnet:0,cap:0,towerdmg:0,cannon:0,ult:0,squadhp:0,fence:0,build:0,train:0},SAVE.perks||{});
function persist(){ SAVE.ts=Date.now(); try{ localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); }catch(e){} Cloud.queue(); }

/* ---------------- accounts and cloud saves (Supabase) ---------------- */
const AUTH_HASH=location.hash||'', AUTH_RECOVERY=/type=recovery/.test(AUTH_HASH), AUTH_LINK_ERR=(/error_description=([^&]*)/.exec(AUTH_HASH)||[])[1];
const Cloud=(()=>{
  const CFG=window.GK_SUPABASE||null; let sb=null, user=null, t=null, saving=false, status='local', recovery=false;
  const setStatus=(s,txt)=>{ status=s; const el=document.getElementById('cloudTxt'); if(el) el.textContent=txt; const b=document.getElementById('acctBtn'); if(b) b.textContent=user?'Log out':'Sign in'; };
  function progress(v){ return (v&&v.stars?v.stars.reduce((a,b)=>a+b,0):0)*100+(v&&v.unlocked||0)*50+(v&&v.honor||0)+(v&&v.jade||0)*10+((v&&v.heroes||[]).length)*200; }
  async function pull(){
    const {data,error}=await sb.from('saves').select('data,updated_at').eq('user_id',user.id).maybeSingle();
    if(error){ setStatus('error','Cloud save unavailable'); return; }
    if(data&&data.data){ const cloud=data.data;
      if(progress(cloud)>=progress(SAVE)||(cloud.ts||0)>(SAVE.ts||0)){ SAVE=Object.assign(SAVE,cloud); while(SAVE.stars.length<STAGES.length) SAVE.stars.push(0); SAVE.tier=SAVE.tier||[]; while(SAVE.tier.length<STAGES.length) SAVE.tier.push(0); try{ localStorage.setItem(SAVE_KEY,JSON.stringify(SAVE)); }catch(e){} }
    }
    setStatus('ok','Saved to '+(user.email||'your account'));
    if(typeof renderHome==='function'&&!document.getElementById('map').classList.contains('hide')) renderHome();
    await push();
  }
  async function push(){
    if(!sb||!user||saving) return; saving=true;
    const {error}=await sb.from('saves').upsert({user_id:user.id,data:SAVE,updated_at:new Date().toISOString()});
    saving=false; setStatus(error?'error':'ok', error?'Cloud save failed, kept on this device':'Saved to '+(user.email||'your account'));
  }
  return {
    get user(){ return user; }, get enabled(){ return !!sb; },
    async init(){
      if(!CFG||!window.supabase){ setStatus('local','Progress saved on this device'); return false; }
      sb=window.supabase.createClient(CFG.url,CFG.key);
      sb.auth.onAuthStateChange((ev,ses)=>{ if(ev==='PASSWORD_RECOVERY'){ recovery=true; if(ses) user=ses.user; showResetMode(); } });
      const {data}=await sb.auth.getSession();
      if(data&&data.session&&(AUTH_RECOVERY||recovery)){ recovery=true; user=data.session.user; return true; }
      if(data&&data.session){ user=data.session.user; await pull(); return true; }
      setStatus('local','Progress saved on this device'); return false;
    },
    async signIn(email,pass,create){
      if(!sb) return {error:{message:'Accounts are not set up on this build'}};
      const r=create?await sb.auth.signUp({email,password:pass}):await sb.auth.signInWithPassword({email,password:pass});
      if(r.error) return r;
      if(r.data&&r.data.session){ user=r.data.session.user; await pull(); }
      return r;
    },
    get recovery(){ return recovery; },
    async resetPassword(email){
      if(!sb) return {error:{message:'Accounts are not set up on this build'}};
      return sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});
    },
    async setPassword(pass){
      if(!sb) return {error:{message:'Accounts are not set up on this build'}};
      const r=await sb.auth.updateUser({password:pass}); if(r.error) return r;
      recovery=false; const {data}=await sb.auth.getSession(); if(data&&data.session){ user=data.session.user; await pull(); }
      return r;
    },
    async signOut(){ if(sb) await sb.auth.signOut(); user=null; setStatus('local','Progress saved on this device'); },
    queue(){ if(!sb||!user) return; clearTimeout(t); t=setTimeout(push,2500); }
  };
})();
function authMsg(t){ const el=document.getElementById('authMsg'); if(el) el.textContent=t; }
function showAuth(show){ document.getElementById('auth').classList.toggle('hide',!show); }
document.getElementById('guestBtn').addEventListener('click',()=>{ try{ localStorage.setItem('gk-guest','1'); }catch(e){} showAuth(false); });
async function doAuth(create){
  const email=document.getElementById('authEmail').value.trim(), pass=document.getElementById('authPass').value;
  if(!email||pass.length<6){ authMsg('Enter an email and a password of at least 6 characters.'); return; }
  authMsg(create?'Creating your account…':'Logging in…');
  const r=await Cloud.signIn(email,pass,create);
  if(r.error){ authMsg(r.error.message); return; }
  if(!(r.data&&r.data.session)){ authMsg('Account created. Check your email to confirm it, then log in.'); return; }
  authMsg('Welcome back!'); showAuth(false); if(typeof renderHome==='function') renderHome();
}
function showResetMode(){
  showAuth(true); const em=document.getElementById('authEmail'), pw=document.getElementById('authPass');
  em.classList.add('hide'); document.getElementById('authRow').classList.add('hide'); document.getElementById('forgotBtn').classList.add('hide'); document.getElementById('guestBtn').classList.add('hide');
  document.getElementById('resetRow').classList.remove('hide'); pw.value=''; pw.placeholder='New password (6+ characters)'; pw.autocomplete='new-password';
  document.getElementById('authIntro').textContent='Choose a new password'+(Cloud.user&&Cloud.user.email?' for '+Cloud.user.email:'')+'.';
  authMsg(''); try{ history.replaceState(null,'',location.pathname+location.search); }catch(e){}
  setTimeout(()=>pw.focus(),50); }
function leaveResetMode(){
  ['authEmail','authRow','forgotBtn','guestBtn'].forEach(id=>document.getElementById(id).classList.remove('hide')); document.getElementById('resetRow').classList.add('hide');
  const pw=document.getElementById('authPass'); pw.placeholder='Password (6+ characters)'; pw.autocomplete='current-password';
  document.getElementById('authIntro').textContent='Log in to keep your heroes, coins and stage progress on any device.'; }
document.getElementById('forgotBtn').addEventListener('click',async()=>{
  const email=document.getElementById('authEmail').value.trim();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ authMsg('Type the email you signed up with above, then tap "Forgot password?" again.'); document.getElementById('authEmail').focus(); return; }
  authMsg('Sending a reset link…'); const r=await Cloud.resetPassword(email);
  if(r&&r.error){ authMsg(/rate|seconds/i.test(r.error.message)?'Too many requests. Wait a minute and try again.':r.error.message); return; }
  authMsg('If '+email+' has an account, a reset link is on its way. Open it on this device (check spam too).'); });
document.getElementById('newPassBtn').addEventListener('click',async()=>{
  const pass=document.getElementById('authPass').value; if(pass.length<6){ authMsg('Use at least 6 characters.'); return; }
  authMsg('Saving your new password…'); const r=await Cloud.setPassword(pass);
  if(r.error){ authMsg(r.error.message); return; }
  leaveResetMode(); authMsg('Password changed. You are logged in.'); setTimeout(()=>{ showAuth(false); if(typeof renderHome==='function') renderHome(); },1200); });
document.getElementById('authShow').addEventListener('change',e=>{ document.getElementById('authPass').type=e.target.checked?'text':'password'; });
document.getElementById('authPass').addEventListener('keydown',e=>{ if(e.key==='Enter'&&Cloud.recovery){ e.stopImmediatePropagation(); document.getElementById('newPassBtn').click(); } });
document.getElementById('loginBtn').addEventListener('click',()=>doAuth(false));
document.getElementById('signupBtn').addEventListener('click',()=>doAuth(true));
document.getElementById('authPass').addEventListener('keydown',e=>{ if(e.key==='Enter'&&!Cloud.recovery) doAuth(false); });

/* ================================================================ renderer */
const isMobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&innerWidth<900);
if(T.ColorManagement) T.ColorManagement.enabled=false;   /* v66: keep the r128 colour pipeline (no sRGB conversion) */
const renderer=new T.WebGLRenderer({antialias:!isMobile, powerPreference:'high-performance'});
if('outputColorSpace' in renderer) renderer.outputColorSpace=T.LinearSRGBColorSpace||'srgb-linear';
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1, isMobile?1.75:2));
renderer.shadowMap.enabled=true; renderer.shadowMap.type=T.PCFShadowMap; renderer.shadowMap.autoUpdate=false; renderer.shadowMap.needsUpdate=true;
/* perf: never block the frame asking the driver for shader logs (forces a synchronous compile) */
try{ renderer.debug.checkShaderErrors=false; }catch(err){}
$('game').appendChild(renderer.domElement);
const scene=new T.Scene();
scene.background=new T.Color(0xCFE9F5); scene.fog=new T.Fog(0xCFE9F5,70,150);
const camera=new T.PerspectiveCamera(35,1,1,400);
const PITCH=55*Math.PI/180, YAW=22*Math.PI/180;
const OFF=new T.Vector3(Math.cos(PITCH)*Math.sin(YAW), Math.sin(PITCH), Math.cos(PITCH)*Math.cos(YAW));
const RIGHT={x:Math.cos(YAW), z:-Math.sin(YAW)}, DOWN={x:Math.sin(YAW), z:Math.cos(YAW)};
let camDist=40, cw=1, ch=1;
const LK=Math.PI;   /* v66: r128 light units -> r155+ physical units */
const hemi=new T.HemisphereLight(0xDCEFFF,0x4E8A30,0.62*LK); scene.add(hemi);
const sun=new T.DirectionalLight(0xFFEBD0,0.7*LK); sun.castShadow=true;
sun.shadow.mapSize.set(isMobile?1024:2048, isMobile?1024:2048);
Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:90}); sun.shadow.bias=-0.0009;
scene.add(sun, sun.target);
function resize(){ cw=innerWidth; ch=innerHeight; renderer.setSize(cw,ch,false); camera.aspect=cw/ch;
  const tanH=Math.tan(camera.fov*Math.PI/360); camDist=clamp(Math.max(12.5/(2*tanH*camera.aspect), 17/(2*tanH)),22,60); camera.updateProjectionMatrix(); }
addEventListener('resize',resize); addEventListener('orientationchange',()=>setTimeout(resize,250));
if(window.visualViewport) visualViewport.addEventListener('resize',()=>setTimeout(resize,60));
/* Safari does not always report the size change when the keyboard closes, so check every half second */
setInterval(()=>{ if(innerWidth!==cw||innerHeight!==ch) resize(); },500);
resize();

/* ================================================================ toon materials, faces, geometry */
const gradTex=(()=>{ const t=new T.DataTexture(new Uint8Array([95,95,95,255, 175,175,175,255, 255,255,255,255]),3,1,T.RGBAFormat); t.minFilter=t.magFilter=T.NearestFilter; t.generateMipmaps=false; t.needsUpdate=true; return t; })();
const toon=(c,extra)=>new T.MeshToonMaterial(Object.assign({color:c, gradientMap:gradTex},extra||{}));
const OLMAT=new T.MeshBasicMaterial({color:0x1A1422, side:T.BackSide});
function makeFace(o){
  const cv=document.createElement('canvas'); cv.width=256; cv.height=128; const x=cv.getContext('2d');
  const E=(cx,cy,rx,ry)=>{ x.beginPath(); x.ellipse(cx,cy,rx,ry,0,0,Math.PI*2); x.fill(); };
  for(const s of [-1,1]){
    const cx=128+s*54;
    if(o.blush){ x.fillStyle='rgba(255,120,150,.45)'; E(cx+s*6,112,20,8); }
    x.fillStyle='#fff'; E(cx,70,26,o.angry?25:34);
    x.fillStyle=o.iris; E(cx,74,18,o.angry?20:27);
    x.fillStyle='#16121c'; E(cx,78,o.slit?5:10,o.slit?22:14);
    x.fillStyle='#fff'; E(cx-s*8,58,7,9); E(cx+s*7,93,3.5,3.5);
    x.strokeStyle='#16121c'; x.lineCap='round'; x.lineWidth=9; x.beginPath();
    if(o.angry){ x.moveTo(cx+s*32,26); x.lineTo(cx-s*24,48); }
    else { x.arc(cx,72,30,Math.PI*1.12,Math.PI*1.88); }
    x.stroke();
  }
  if(o.fangs){ x.fillStyle='#fff'; x.beginPath(); x.moveTo(104,118); x.lineTo(112,128); x.lineTo(120,118); x.moveTo(136,118); x.lineTo(144,128); x.lineTo(152,118); x.fill(); }
  const t=new T.CanvasTexture(cv); t.anisotropy=4; return t;
}
const FACES={
  hero:  makeFace({iris:'#E0A21A', blush:true}),
  ally:  makeFace({iris:'#6B3F1F', blush:true}),
  enemy: makeFace({iris:'#C62828', angry:true}),
  oni:   makeFace({iris:'#F5C542', angry:true, fangs:true}),
  fox:   makeFace({iris:'#F5B820', slit:true, blush:true}),
  ice:   makeFace({iris:'#3FC4F0', angry:true})
};
const faceMat=k=>new T.MeshBasicMaterial({map:FACES[k], transparent:true, alphaTest:0.4, depthWrite:false});
function mergeGeos(parts){
  const pos=[], nor=[];
  for(const p of parts){
    const g=p.geo.index?p.geo.toNonIndexed():p.geo.clone();
    const m=new T.Matrix4().compose(new T.Vector3(...(p.pos||[0,0,0])), new T.Quaternion().setFromEuler(new T.Euler(...(p.rot||[0,0,0]))), new T.Vector3(...(p.scl||[1,1,1])));
    g.applyMatrix4(m);
    const pa=g.attributes.position.array, na=g.attributes.normal.array;
    for(let i=0;i<pa.length;i++){ pos.push(pa[i]); nor.push(na[i]); }
  }
  const out=new T.BufferGeometry(); out.setAttribute('position',new T.Float32BufferAttribute(pos,3)); out.setAttribute('normal',new T.Float32BufferAttribute(nor,3)); return out;
}
const GEO={};
GEO.body=new T.CylinderGeometry(0.22,0.3,0.56,10); GEO.body.translate(0,0.28,0);
GEO.head=new T.SphereGeometry(0.34,14,10);
GEO.face=new T.PlaneGeometry(0.5,0.25);
GEO.hair=(()=>{ const p=[{geo:new T.SphereGeometry(0.365,12,8,0,Math.PI*2,0,Math.PI*0.4), pos:[0,0.03,0]},{geo:new T.SphereGeometry(0.37,12,8,Math.PI*1.1,Math.PI*0.8,0,Math.PI*0.72), pos:[0,0,-0.02]}];
  for(let i=0;i<9;i++){ const a=(i/9)*Math.PI*2+0.3, sx=Math.sin(a), sz=Math.cos(a); if(sz>0.55) continue; p.push({geo:new T.ConeGeometry(0.11,0.38,5), pos:[sx*0.25,0.2,sz*0.25-0.04], rot:[sz*1.0,0,-sx*1.0]}); }
  p.push({geo:new T.ConeGeometry(0.12,0.42,5), pos:[0,0.36,-0.06], rot:[-0.35,0,0]});
  for(const bx of [-0.17,0,0.17]) p.push({geo:new T.ConeGeometry(0.08,0.22,5), pos:[bx,0.26,0.27], rot:[Math.PI-0.7,0,bx*1.5]});
  return mergeGeos(p); })();
GEO.headband=mergeGeos([{geo:new T.TorusGeometry(0.35,0.04,6,20), rot:[Math.PI/2,0,0]},{geo:new T.BoxGeometry(0.06,0.26,0.03), pos:[0.06,-0.1,-0.37], rot:[0.4,0,0.3]},{geo:new T.BoxGeometry(0.06,0.26,0.03), pos:[-0.06,-0.12,-0.37], rot:[0.4,0,-0.3]}]);
GEO.bow=mergeGeos([{geo:new T.TorusGeometry(0.44,0.035,5,16,Math.PI), rot:[0,0,-Math.PI/2]},{geo:new T.BoxGeometry(0.012,0.88,0.012)}]);
GEO.kabuto=mergeGeos([{geo:new T.SphereGeometry(0.4,12,8,0,Math.PI*2,0,Math.PI/2)},{geo:new T.CylinderGeometry(0.5,0.56,0.07,14), pos:[0,0.02,-0.04]},{geo:new T.BoxGeometry(0.7,0.2,0.06), pos:[0,-0.12,-0.3], rot:[0.5,0,0]}]);
GEO.maedate=mergeGeos([{geo:new T.TorusGeometry(0.24,0.04,5,14,Math.PI), rot:[0,0,Math.PI]}]);
GEO.blade=mergeGeos([{geo:new T.BoxGeometry(0.045,0.07,0.9), pos:[0,0,0.45]},{geo:new T.BoxGeometry(0.16,0.16,0.04), pos:[0,0,0]},{geo:new T.BoxGeometry(0.05,0.05,0.22), pos:[0,0,-0.12]}]);
GEO.eboshi=(()=>{ const g=new T.CylinderGeometry(0.16,0.3,0.6,10); g.translate(0,0.3,0); g.rotateX(-0.35); return g; })();
GEO.gohei=mergeGeos([{geo:new T.CylinderGeometry(0.02,0.02,1.0,6)},{geo:new T.BoxGeometry(0.16,0.1,0.02), pos:[0.1,0.42,0], rot:[0,0,0.5]},{geo:new T.BoxGeometry(0.16,0.1,0.02), pos:[0.1,0.3,0], rot:[0,0,-0.5]},{geo:new T.BoxGeometry(0.16,0.1,0.02), pos:[0.1,0.18,0], rot:[0,0,0.5]}]);
GEO.hood=new T.SphereGeometry(0.39,12,8,Math.PI/2+0.95,Math.PI*2-1.9,0,Math.PI*0.72);
GEO.scarf=mergeGeos([{geo:new T.TorusGeometry(0.24,0.08,6,14), rot:[Math.PI/2,0,0]},{geo:new T.BoxGeometry(0.12,0.05,0.5), pos:[0.1,-0.02,-0.4], rot:[-0.3,0.2,0]}]);
GEO.jingasa=(()=>{ const g=new T.ConeGeometry(0.52,0.26,14); return g; })();
GEO.horns=mergeGeos([{geo:new T.ConeGeometry(0.08,0.34,6), pos:[0.18,0,0], rot:[0,0,-0.4]},{geo:new T.ConeGeometry(0.08,0.34,6), pos:[-0.18,0,0], rot:[0,0,0.4]}]);
GEO.club=(()=>{ const g=new T.CylinderGeometry(0.16,0.07,1.0,8); g.translate(0,0.5,0); g.rotateX(0.9); return g; })();
GEO.badge=new T.OctahedronGeometry(0.11);
const SHARED=new Set(Object.values(GEO));

/* ================================================================ instancing */
const _m4=new T.Matrix4(), _q=new T.Quaternion(), _p=new T.Vector3(), _s=new T.Vector3(), _e=new T.Euler(), _c=new T.Color(), _Y=new T.Vector3(0,1,0), _v=new T.Vector3();
const WHITE=new T.Color(1,1,1), BLACK=new T.Color(0,0,0);
function makeBatch(geo,cap,{mat=null,shadow=true,order=0,receive=false}={}){
  const m=new T.InstancedMesh(geo, mat||toon(0xffffff), cap);
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);
  for(let i=0;i<cap;i++) m.setColorAt(i,WHITE);
  m.instanceColor.setUsage(T.DynamicDrawUsage);
  m.frustumCulled=false; m.castShadow=shadow; m.receiveShadow=receive; m.count=0; m.renderOrder=order; scene.add(m);
  return {m,n:0,cap};
}
function bBegin(b){ b.n=0; }
function bYaw(b,x,y,z,yaw,sx,sy,sz,col){ if(b.n>=b.cap) return; _p.set(x,y,z); _q.setFromAxisAngle(_Y,yaw); _s.set(sx,sy,sz); _m4.compose(_p,_q,_s); b.m.setMatrixAt(b.n,_m4); b.m.setColorAt(b.n,col); b.n++; }
function bEuler(b,x,y,z,rx,ry,rz,s,col){ if(b.n>=b.cap) return; _p.set(x,y,z); _e.set(rx,ry,rz); _q.setFromEuler(_e); _s.set(s,s,s); _m4.compose(_p,_q,_s); b.m.setMatrixAt(b.n,_m4); b.m.setColorAt(b.n,col); b.n++; }
function bQuat(b,x,y,z,q,sx,sy,sz,col){ if(b.n>=b.cap) return; _p.set(x,y,z); _s.set(sx,sy,sz); _m4.compose(_p,q,_s); b.m.setMatrixAt(b.n,_m4); b.m.setColorAt(b.n,col); b.n++; }
/* v83: an empty batch is hidden, so it costs no draw call and its texture is never uploaded to the GPU. Before, every
   sprite kind (about 60) drew and kept its sheet in memory on every stage, even with nothing to show. */
/* v112: a batch with a lazy texture starts its download on first use and stays hidden until the picture has arrived */
function bEnd(b){ if(b.lazy&&b.n){ const t=b.lazy; b.lazy=null; if(t.userData.lazySrc){ b.wait=true; t.userData.onWake=()=>{ b.wait=false; }; texWake(t); } }
  b.m.count=b.n; b.m.visible=b.n>0&&!b.off&&!b.wait; if(b.n){ b.m.instanceMatrix.needsUpdate=true; b.m.instanceColor.needsUpdate=true; } }

const CH=340;
const B={
  body:makeBatch(GEO.body,CH), bodyOL:makeBatch(GEO.body,CH,{mat:OLMAT,shadow:false}),
  head:makeBatch(GEO.head,CH), headOL:makeBatch(GEO.head,CH,{mat:OLMAT,shadow:false}),
  faceAlly:makeBatch(GEO.face,130,{mat:faceMat('ally'),shadow:false,order:2}),
  faceEnemy:makeBatch(GEO.face,220,{mat:faceMat('enemy'),shadow:false,order:2}),
  faceOni:makeBatch(GEO.face,80,{mat:faceMat('oni'),shadow:false,order:2}),
  hair:makeBatch(GEO.hair,220), headband:makeBatch(GEO.headband,130,{shadow:false}), bow:makeBatch(GEO.bow,130,{shadow:false}),
  kabuto:makeBatch(GEO.kabuto,40), maedate:makeBatch(GEO.maedate,40,{shadow:false}), blade:makeBatch(GEO.blade,260,{shadow:false}),
  eboshi:makeBatch(GEO.eboshi,40), gohei:makeBatch(GEO.gohei,40,{shadow:false}), hood:makeBatch(GEO.hood,40), scarf:makeBatch(GEO.scarf,40,{shadow:false}),
  jingasa:makeBatch(GEO.jingasa,220), horns:makeBatch(GEO.horns,80,{shadow:false}), club:makeBatch(GEO.club,80), badge:makeBatch(GEO.badge,90,{mat:new T.MeshBasicMaterial({color:0xffffff}),shadow:false}),
  coin:makeBatch(new T.CylinderGeometry(0.3,0.3,0.1,12),900,{mat:new T.MeshLambertMaterial({color:0xffffff,emissive:0x3a2600})}),
  ingot:makeBatch(new T.BoxGeometry(0.56,0.16,0.3),220,{mat:new T.MeshLambertMaterial({color:0xffffff,emissive:0x0a1a33})}),
  arrow:makeBatch(new T.BoxGeometry(0.06,0.06,0.8),360,{mat:new T.MeshBasicMaterial({color:0xffffff}),shadow:false}),
  talis:makeBatch(new T.BoxGeometry(0.22,0.3,0.03),60,{mat:new T.MeshBasicMaterial({color:0xffffff}),shadow:false}),
  part:makeBatch(new T.BoxGeometry(0.16,0.16,0.16),900,{mat:new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.95}),shadow:false}),
  plank:makeBatch(new T.BoxGeometry(0.4,1.5,0.16),2600,{receive:true}),
  hpBg:makeBatch(new T.PlaneGeometry(1,0.16),200,{mat:new T.MeshBasicMaterial({color:0xffffff,depthTest:false,transparent:true}),shadow:false,order:10}),
  hpFg:makeBatch(new T.PlaneGeometry(1,0.16),200,{mat:new T.MeshBasicMaterial({color:0xffffff,depthTest:false,transparent:true}),shadow:false,order:11}),
  chev:makeBatch((()=>{ const s=new T.Shape(); s.moveTo(-0.38,-0.2); s.lineTo(0,0.22); s.lineTo(0.38,-0.2); s.lineTo(0.2,-0.2); s.lineTo(0,0.02); s.lineTo(-0.2,-0.2); s.closePath(); const g=new T.ShapeGeometry(s); g.rotateX(-Math.PI/2); return g; })(),48,
    {mat:new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.92,depthWrite:false}),shadow:false,order:5})
};

/* ================================================================ sprites (Higgsfield art) */
const TEX={}; const texLoader=new T.TextureLoader();
let _blank=null;
function texBlank(){ if(!_blank){ const c=document.createElement('canvas'); c.width=c.height=2; _blank=new T.CanvasTexture(c); } return _blank; }
/* v112: sprite sheets for the ~120 instanced character batches used to download at startup (about 17 MB), even on stages
   that never show them. A lazy texture only records its file; texWake() fetches it the first time its batch draws something. */
function texWake(t){ const src=t&&t.userData.lazySrc; if(!src) return; t.userData.lazySrc=null;
  new T.ImageLoader(texLoader.manager).load(src,img=>{ t.image=img; t.needsUpdate=true; const w=t.userData.onWake; if(w){ t.userData.onWake=null; w(); } },undefined,()=>{ const w=t.userData.onWake; if(w){ t.userData.onWake=null; w(); } }); }
function tex(k,rep,lazy){ if(!SPR[k]&&!ANIM[k]) return texBlank(); const key=k+(rep?':'+rep:''); if(TEX[key]){ if(!lazy) texWake(TEX[key]); return TEX[key]; }
  let t; if(lazy){ t=new T.Texture(); t.userData.lazySrc=SPR[k]||ANIM[k]; } else t=texLoader.load(SPR[k]||ANIM[k]); t.anisotropy=renderer.capabilities.getMaxAnisotropy?Math.min(8,renderer.capabilities.getMaxAnisotropy()):4;
  if(rep){ t.wrapS=t.wrapT=T.RepeatWrapping; t.repeat.set(rep,rep); } return (TEX[key]=t); }
/* Divine heroes stand 1.5x the size of a typical Mythic hero (visible height ~3.9, i.e. 1.5x the bigger Mythic heroes (~2.6)) */
const HERO_UP={takemika:1.35,hachiman:1.31,bishamon:1.31,inari:1.39,saruta:1.28,minaka:1.33,kunitoko:1.25,yatono:1.31,marishi:1.3,mioya:1.26,wata:1.62,oyama:1.62,kurao:2.17,magatsu:1.62,ryugu:1.62,chochin:1,kane:1,karakasa:1,ungai:1,orizuru:1,daruma:1,biwa:1,okina:1,kotoryu:1,tsukumo:1,gokaryu:1.4,mizuchi:1.4,genbu:1.4,yamata:1.4,otori:1.4,hitotsume:1.4,odokuro:1.4,mekaryu:1.4,shishi:1.4,oshiro:1.4,gokaryu:1.4,mizuchi:1.4,genbu:1.4,yamata:1.4,otori:1.4,hitotsume:1.4,odokuro:1.4,mekaryu:1.4,shishi:1.4,oshiro:1.4};
const DIV_UP={wata:1.5,oyama:1.5,kurao:1.5,magatsu:1.5,ryugu:1.5,gokaryu:1.5,mizuchi:1.5,genbu:1.5,yamata:1.5,otori:1.5,hitotsume:1.5,odokuro:1.5,mekaryu:1.5,shishi:1.5,oshiro:1.5};
const CROP={wata:1,oyama:1,kurao:1,magatsu:1,ryugu:1,chochin:1,kane:1,karakasa:1,ungai:1,orizuru:1,daruma:1,biwa:1,okina:1,kotoryu:1,tsukumo:1,gokaryu:1,mizuchi:1,genbu:1,yamata:1,otori:1,hitotsume:1,odokuro:1,mekaryu:1,shishi:1,oshiro:1};
const SPR_H={chochin:9.94,kane:10.71,karakasa:10.82,ungai:9.91,orizuru:9.58,daruma:13.67,biwa:12.1,okina:8.87,kotoryu:9.85,tsukumo:12.47,naginata:2.1,tate:1.8,foxmage:1.75,wata:12.15,oyama:11.7,kurao:11.1,magatsu:13.8,ryugu:12.6,eronin:3.2,egolem:4.2,epriest:3.3,shugen:1.7,kunoichi:1.6,taiko:1.65,esapper:1.8,eflier:2.2,etunnel:2.0,etreasure:2.2,takemika:6.2,hachiman:6.3,bishamon:6.3,inari:6.1,saruta:6.5,minaka:6.4,kunitoko:6.7,yatono:6.4,marishi:6.4,mioya:6.8,espear:2.3,earcher:3.3,eshaman:3.6,eshield:4.2,fujin:5.8,yukionna:5.8,benkei:6.0,kagutsuchi:5.8,izanagi:6.2,sumo:1.75,kabuki:1.7,falcon:1.65,kusari:1.65,komainu:1.45,raiju:5.4,baku:5.2,onryo:5.6,shachi:5.4,amaterasu:5.8,jorogumo:5.6,karura:5.8,kuzuryu:6.2,izanami:6.0,tsukuyomi:6.4,ushioni:5.8,shuten:6.4,kirin:5.6,enma:6.2,susanoo:6.6,umibozu:6.0,kamaitachi:4.6,daidara:7.2,hannya:5.4,mikaboshi:6.6,yari:1.65,teppo:1.6,sohei:1.7,miko:1.6,tanuki:1.55,nue:5.0,ryujin:5.8,tsuchi:4.8,nurari:4.8,orochi:6.2,namazu:5.4,mao:6.4,kappa:5.1,gasha:6.9,raijin:6.2,hero:2.15,archer:1.6,samurai:1.7,onmyoji:1.65,ninja:1.35,bandit:1.6,oni:2.35,brute:3.7,akaoni:4.9,tengu:4.5,kitsune:4.4,yuki:4.9,shogun:6.0,gokaryu:17,mizuchi:16,genbu:12,yamata:18,otori:17,hitotsume:17,odokuro:18,mekaryu:17,shishi:12,oshiro:19};
Object.assign(SPR_H,window.GK_SPRH2||{});  /* v96: heights for the new Kaiju minions and soldiers */
const sprGeo=new T.PlaneGeometry(1,1); sprGeo.translate(0,0.5,0);
/* v93 'living paint': animated sprites use a finer mesh the vertex shader can bend (breath, sway, lean, strike smear),
   and the fragment shader crossfades between poses instead of cutting. ?motion=0 turns it off on this device. */
const MOTION=(()=>{ try{ const q=new URLSearchParams(location.search).get('motion'); if(q==='0'||q==='1') localStorage.setItem('gk-motion2',q); return localStorage.getItem('gk-motion2')!=='0'; }catch(e){ return true; } })();
const SPR_U={uTime:{value:0},uMotion:{value:MOTION?1:0}};
const animGeo=new T.PlaneGeometry(1,1,MOTION?4:1,MOTION?8:1); animGeo.translate(0,0.5,0);
const sprMat=k=>new T.MeshBasicMaterial({map:tex(k),alphaTest:0.5,side:T.DoubleSide});
const FRAMES=k=>((ANIM_META[k]&&ANIM_META[k].n)||3);
function animMat(k,lazy){ const m=new T.MeshBasicMaterial({map:tex(k,0,lazy),alphaTest:0.5,side:T.DoubleSide}), n=FRAMES(k), N=n.toFixed(1);
  m.onBeforeCompile=sh=>{ sh.uniforms.uTime=SPR_U.uTime; sh.uniforms.uMotion=SPR_U.uMotion;
    sh.vertexShader='attribute float aFrame;\nattribute vec4 aMo;\nuniform float uTime;\nuniform float uMotion;\nvarying vec2 vUv2;\nvarying float vBlend;\n'+sh.vertexShader
      .replace('#include <uv_vertex>','#include <uv_vertex>\n#ifdef USE_MAP\n  vUv2=vec2((vMapUv.x+aMo.z)/'+N+',vMapUv.y); vMapUv.x=(vMapUv.x+aFrame)/'+N+';\n#endif\n  vBlend=aMo.w*uMotion;')
      .replace('#include <begin_vertex>',`#include <begin_vertex>
  { float h=clamp(position.y,0.,1.), sd=aMo.x, a=aMo.y*uMotion, hh=h*h;
    float br=sin(uTime*2.3+sd)*uMotion;                       // breathing: chest rises, shoulders narrow
    transformed.y*=1.+0.03*br*h;
    transformed.x*=1.-0.022*br*h;
    transformed.x+=sin(uTime*1.7+sd*1.3-h*2.2)*0.03*hh*uMotion;   // hair / cape / wings trail the body
    float strike=a*(1.-a)*4.;                                  // peaks mid-swing
    transformed.x-=(0.12*a*hh+0.09*strike*h)*(1.+0.6*sin(h*9.+sd));  // lean + smear forward (art faces -x)
    transformed.y+=0.03*strike*hh; }`);
    sh.fragmentShader='varying vec2 vUv2;\nvarying float vBlend;\n'+sh.fragmentShader.replace('#include <map_fragment>',
      '#include <map_fragment>\n#ifdef USE_MAP\n  if(vBlend>0.001){ diffuseColor=mix(diffuseColor,vec4(diffuse,opacity)*texture2D(map,vUv2),vBlend); }\n#endif'); };
  /* one compiled shader per frame count: without this, three.js reuses the first one it built for every character */
  m.customProgramCacheKey=()=>'animframes2'+n;
  return m; }
const SB={}; [['hero',3],['archer',140],['samurai',40],['onmyoji',40],['ninja',40],['bandit',240],['oni',90],['espear',80],['earcher',80],['eshaman',60],['eshield',50],['esapper',50],['eflier',60],['etunnel',40],['etreasure',4],['brute',4],['akaoni',3],['tengu',3],['kitsune',3],['yuki',3],['shogun',3],['kappa',3],['gasha',3],['raijin',3],['nue',3],['ryujin',3],['tsuchi',3],['nurari',3],['orochi',3],['namazu',3],['mao',3],['umibozu',3],['kamaitachi',3],['daidara',3],['hannya',3],['mikaboshi',3],['ushioni',3],['shuten',3],['kirin',3],['enma',3],['susanoo',3],['jorogumo',3],['karura',3],['kuzuryu',3],['izanami',3],['tsukuyomi',3],['raiju',3],['baku',3],['onryo',3],['shachi',3],['amaterasu',3],['fujin',3],['yukionna',3],['benkei',3],['kagutsuchi',3],['izanagi',3],['takemika',3],['hachiman',3],['bishamon',3],['inari',3],['saruta',3],['minaka',3],['kunitoko',3],['yatono',3],['marishi',3],['mioya',3],['oyama',3],['wata',3],['chochin',3],['kane',3],['gokaryu',3],['mizuchi',3],['genbu',3],['yamata',3],['otori',3],['hitotsume',3],['odokuro',3],['mekaryu',3],['shishi',3],['oshiro',3],['karakasa',3],['ungai',3],['orizuru',3],['daruma',3],['biwa',3],['okina',3],['kotoryu',3],['tsukumo',3],['kurao',3],['magatsu',3],['ryugu',3],['eronin',50],['kspawn',50],['kcrab',40],['kwyrm',40],['kspit',40],['duelist',40],['tidecaller',40],['berserker',40],['bowmaster',40],['cannoneer',40],['egolem',24],['epriest',36],['shugen',40],['kunoichi',40],['taiko',40],['naginata',40],['tate',30],['foxmage',40],['sumo',40],['kabuki',40],['falcon',50],['kusari',50],['komainu',50],['yari',60],['teppo',60],['sohei',40],['miko',40],['tanuki',40]].forEach(([k,c])=>{
  const g=animGeo.clone(), fa=new T.InstancedBufferAttribute(new Float32Array(c),1), ma=new T.InstancedBufferAttribute(new Float32Array(c*4),4); fa.setUsage(T.DynamicDrawUsage); ma.setUsage(T.DynamicDrawUsage); g.setAttribute('aFrame',fa); g.setAttribute('aMo',ma);
  SB[k]=makeBatch(g,c,{mat:animMat(k,true),shadow:false,order:1}); SB[k].fa=fa; SB[k].ma=ma; SB[k].lazy=SB[k].m.material.map; });
const BLD={b_cannon:4.2,b_yari:3.2,b_teppo:3.2,b_sohei:3.6,b_tanuki:3.2,b_tower:4.6,b_range:3.2,b_dojo:3.4,b_shrine:3.6,b_ninja:3.2,b_onipit:3.4,b_banner:4.0,b_mine:3.4,b_forge:3.4,b_armory:3.3};

/* ================================================================ v66 · 3D switch
   ?gfx=3d turns on the 3D world (remembered on this device); ?gfx=sprite turns it off.
   MODELS3D maps a building or prop kind to a .glb file. When the switch is on and a kind has a
   model, that model replaces the painted sprite; everything without a model keeps its sprite. */
/* v69: 3D is the default. ?gfx=sprite (or the on-screen switch) picks the classic painted look; the choice is remembered. */
const GFX=(()=>{ try{ const q=new URLSearchParams(location.search).get('gfx'); if(q==='3d'||q==='sprite'){ localStorage.setItem('gk-gfx2',q); return q; } return localStorage.getItem('gk-gfx2')||'3d'; }catch(e){ return '3d'; } })();
const MODELS3D={};
/* v68: 3D heroes, bosses and summons (goldstack-3d-chars.js). Anything without a model keeps its sprite. */
/* v82: sculpted, rigged models for heroes and bosses. Add a line per model, e.g.
     ronin:{url:'assets/models/ronin.glb'}   (key = the character key used in goldstack-3d-chars.js)
   Each one plays the shared animation library through the canonical skeleton; until its file loads, or if it
   fails, the code-built character keeps drawing. Optional: yaw (radians), boneMap {gkBone:'ModelBoneName'}, cel:false, outline:false. */
const CHAR_MODELS={};
/* v83: in the anime style the squad is drawn as 3D anime troops (one draw per troop type); the chibi style keeps the
   painted sprites. ?troops=sprite or ?troops=3d overrides it on this device. */
const TROOPS_MODE=(()=>{ try{ const q=new URLSearchParams(location.search).get('troops'); if(q==='sprite'||q==='3d'||q==='auto'){ localStorage.setItem('gk-troops',q); return q; } return localStorage.getItem('gk-troops')||'auto'; }catch(e){ return 'auto'; } })();
const troops3D=()=>{ const C=CH3(); if(!C||!C.troops||TROOPS_MODE==='sprite'||QL<=0.3||PAINT_ALL) return null;   /* emergency quality step falls back to sprites */ return (TROOPS_MODE==='3d'||C.style()==='anime')?C.troops:null; };
let _ch3d; const CH3=()=>_ch3d!==undefined?_ch3d:(_ch3d=(GFX==='3d'&&window.GK3D_CHARS)?(C=>{ for(const k in CHAR_MODELS) C.registerModel(k,CHAR_MODELS[k]).catch(()=>{}); return C; })(window.GK3D_CHARS(T,{gradTex,scene,camera,loadModel})):null);
/* v68 Phase 1: 3D world (goldstack-3d-world.js) - terrain, trees, props, castle, buildings */
let _w3d; const W3=()=>_w3d!==undefined?_w3d:(_w3d=(GFX==='3d'&&window.GK3D_WORLD&&CH3())?window.GK3D_WORLD(T,CH3().kit,{scene}):null);
const TH=(x,z)=>_w3d?_w3d.terrainHeight(x,z):0;
const HSTYLE={arrow:'arrow',wind:'wind',orb:'orb',fox:'orb',melee:'melee',blade:'blade',ice:'ice',bolt:'bolt',flame:'flame',comet:'orb',lance:'orb',bloom:'orb',sweep:'melee',thrust:'blade'};
/* v90: bosses listed in PAINTED_BOSSES draw their painted sheet (same hand-painted anime look as the troops) instead of the code-built 3D body.
   ?boss=painted or ?boss=3d overrides it on this device. Add a key once its sheet has 5 frames (idle, step, attack, step, cast). */
const BOSS_ART=(()=>{ try{ const q=new URLSearchParams(location.search).get('boss'); if(q==='painted'||q==='3d'){ localStorage.setItem('gk-boss',q); return q; } return localStorage.getItem('gk-boss')||'painted'; }catch(e){ return 'painted'; } })();
const PAINTED_BOSSES=new Set(['kane','gokaryu','mizuchi','genbu','yamata','otori','hitotsume','odokuro','mekaryu','shishi','oshiro']);   /* v91: all ten Kaiju repainted (bosses and their Divine-hero forms) */
/* v92: third character style 'Painted' - every hero, boss and troop draws its hand-painted sheet (the pre-chibi/anime look) inside the 3D world.
   Kept here, not in the 3D module, because no 3D model is involved. ?style=painted|anime|chibi sets it on this device. */
let PAINT_ALL=(()=>{ try{ const q=new URLSearchParams(location.search).get('style'); if(q==='painted'||q==='anime'||q==='chibi'){ localStorage.setItem('gk-paint',q==='painted'?'1':'0'); if(q!=='painted') localStorage.setItem('gk-style2',q); }
  return localStorage.getItem('gk-paint')==='1'; }catch(e){ return false; } })();
const BOSS_MIN_H=6.2;   /* painted boss floor (sheet height; visible body about 6, a typical enemy is about 2.35) */
const paintedBoss=k=>(PAINT_ALL&&!!ANIM[k]&&!!SB[k])||(BOSS_ART==='painted'&&PAINTED_BOSSES.has(k)&&!!ANIM[k]&&FRAMES(k)>=5);
const sprH=(k,extra)=>(SPR_H[k]||2.2)*(extra||1)*((ANIM_META[k]&&ANIM_META[k].hs)||1);
function draw3D(ent,key,x,y,z,rot,o){ if(PILOT&&ent.cls!=='boss'&&KAY_HERO[key]&&kayDraw(ent,'h:'+key,x,y+TH(x,z),z,rot,o)) return true;   /* v106 pilot: every humanoid hero */
  const C=CH3(); if(!C||!C.has(key)||paintedBoss(key)) return false;   /* painted keys (bosses and Kaiju heroes) always use their sheet */
  const ty=TH(x,z); const ok=C.drive(ent,key,Object.assign({x,y:y+ty,z,rot,dt:Math.min(0.05,G._rdt||0.016)*(G.hitStop>0?0.1:1)},o));   /* v82: characters share the global hit-stop */ if(!ok) return false;
  const W=(o.H||2)*(o.wide||0.5); bYaw(BLOB,x,0.04+ty,z,0,W*1.1,1,W*0.65,WHITE); return true; }   /* Phase 1 fills this, e.g. b_dojo:{url:'assets/models/dojo.glb', scale:1, rotY:0} */
let _kit3d=null; const _glb={};
function load3DKit(){ if(!_kit3d) _kit3d=Promise.all([import('three/addons/loaders/GLTFLoader.js'),import('three/addons/loaders/KTX2Loader.js'),import('three/addons/libs/meshopt_decoder.module.js')])
    .then(([G1,K1,M1])=>{ const loader=new G1.GLTFLoader(), ktx=new K1.KTX2Loader().setTranscoderPath('vendor/three-r186/addons/libs/basis/').detectSupport(renderer);
      loader.setKTX2Loader(ktx); loader.setMeshoptDecoder(M1.MeshoptDecoder); return {loader,ktx}; });
  return _kit3d; }
function loadModel(url){ return _glb[url]||(_glb[url]=load3DKit().then(k=>k.loader.loadAsync(url))); }
/* ================================================================ v102 · PILOT: rigged characters with smooth clip animation
   Opt-in test of the plan in the project doc goldstack-3d-motion-plan.md. ?pilot=1 turns it on for this device (remembered),
   ?pilot=0 turns it off. While on, the hero (whichever is picked) draws as a ronin and every bandit as a hooded bandit:
   rigged models built in Blender from Kay Lousberg's CC0 KayKit Adventurers pack (Japanese hat, katana, recoloured palette),
   about 4.2k triangles and one draw each, playing real animation clips at full frame rate with crossfades:
   idle, run (speed-matched to movement), three alternating sword cuts, spin on the special, hit, death. Everything else is unchanged. */
/* v112: no longer opt-in. The rigged models are the default look on every device (key gk-models; ?models=0 or the Style button turns them off,
   ?pilot=1/0 still works). Picking Chibi, Anime or Painted with the Style button switches them off. */
let PILOT=(()=>{ try{ const u=new URLSearchParams(location.search), q=u.get('models')||u.get('pilot'); if(q==='1'||q==='0') localStorage.setItem('gk-models',q); if(u.get('style')) return false; return localStorage.getItem('gk-models')!=='0'; }catch(e){ return true; } })();
if(PILOT) PAINT_ALL=false;
const KAY_DEFS={
  /* v105: stage-1 boss Aka-oni, built in Blender from the KayKit Barbarian (tools/pilot/build_oni.py): red skin, white mane, horns, fangs,
     tiger-skin loincloth, studded kanabo. 4.9k triangles, one draw, 8 clips. slamT = seconds into the chop clip where the club hits the ground. */
  akaoni:{url:'assets/models/kay_akaoni-1a403d2d.glb', k:1.15, boss:true, idle:'2H_Melee_Idle', run:'Walking_A', runRate:0.45, dash:'Running_B',
    atk:['2H_Melee_Attack_Chop'], slam:'2H_Melee_Attack_Chop', slamT:1.0, roar:'Cheer', spin:'2H_Melee_Attack_Spin', hit:'Hit_A', die:['Death_B'], dieDur:1.8}};
const KAY_ENEMY={};   /* v109: filled below from KAY_FOE */
const KAY_BOSS={akaoni:'akaoni'};
/* v109: every normal enemy, the 10 Kaiju (as bosses and as Kaiju God heroes) and the creature bosses use Tripo-generated meshes
   rigged and keyed in Blender (tools/pilot/rig_tripo.py; clip set Idle/Run/Attack_A/Attack_B/Cast/Hit/Death). Loaded on first use.
   Boss slam: Attack_A strikes at 0.44 s, so the wind-up is scrubbed to land on the telegraph. */
const KAY_TROOP={};   /* v110: troop class -> model def, filled from KAY_UNIT */
const KAY_UNIT={archer:['tr_archer-0a064f4c.glb',1.0],samurai:['tr_samurai-17c85a29.glb',1.0],onmyoji:['tr_onmyoji-c886b6d5.glb',1.0],ninja:['tr_ninja-107a35c4.glb',1.0],yari:['tr_yari-d67ffa18.glb',1.0],teppo:['tr_teppo-636c3b87.glb',1.0],sohei:['tr_sohei-f6158590.glb',1.0],miko:['tr_miko-1c33e40f.glb',1.0],tanuki:['tr_tanuki-12d8cd88.glb',1.0],sumo:['tr_sumo-7b3ff259.glb',1.0],kabuki:['tr_kabuki-a5ccb041.glb',1.0],falcon:['tr_falcon-18e9e427.glb',1.0],kusari:['tr_kusari-5a01c40b.glb',1.0],komainu:['tr_komainu-02035ff0.glb',1.0],shugen:['tr_shugen-77f1cf20.glb',1.0],kunoichi:['tr_kunoichi-84acec4c.glb',1.0],taiko:['tr_taiko-d20c1d62.glb',1.0],naginata:['tr_naginata-679fc6dc.glb',1.0],tate:['tr_tate-77860d71.glb',1.0],foxmage:['tr_foxmage-f41fbd78.glb',1.0],duelist:['tr_duelist-d072a7c5.glb',1.0],tidecaller:['tr_tidecaller-93ea85cc.glb',1.0],berserker:['tr_berserker-44ec77e4.glb',1.0],bowmaster:['tr_bowmaster-1c9de414.glb',1.0],cannoneer:['tr_cannoneer-49dfe27b.glb',1.0],oniw:['t_oni-f819c84a.glb',1.0]};
const KAY_FOE={bandit:['t_bandit-de104a02.glb',1.0],oni:['t_oni-f819c84a.glb',1.0],espear:['t_espear-d0dfb2d9.glb',1.0],earcher:['t_earcher-c0f717ae.glb',1.0],eshaman:['t_eshaman-45f997dd.glb',1.0],esapper:['t_esapper-a990fd9b.glb',1.0],eflier:['t_eflier-182cfda0.glb',1.0],etunnel:['t_etunnel-835d00ff.glb',1.0],etreasure:['t_etreasure-e53b58ae.glb',1.0],eshield:['t_eshield-662a3b8b.glb',1.25],eronin:['t_eronin-3f750bc5.glb',1.0],egolem:['t_egolem-7a87d2f6.glb',1.1],epriest:['t_epriest-25d3ecb5.glb',1.0],kspawn:['t_kspawn-6900510f.glb',1.0],kcrab:['t_kcrab-1b166c4d.glb',1.0],kwyrm:['t_kwyrm-131a7698.glb',1.0],kspit:['t_kspit-ae47e225.glb',1.0]};
const KAY_KBOSS={gokaryu:['t_gokaryu-ada7ffd4.glb',1.0],mizuchi:['t_mizuchi-fe7b8346.glb',1.0],genbu:['t_genbu-2666a273.glb',1.0],yamata:['t_yamata-fa6e7147.glb',1.0],otori:['t_otori-60125ccf.glb',1.0],hitotsume:['t_hitotsume-dd302cb7.glb',1.0],odokuro:['t_odokuro-6f43cc12.glb',1.0],mekaryu:['t_mekaryu-1312862b.glb',1.0],shishi:['t_shishi-3d32e8c6.glb',1.0],oshiro:['t_oshiro-e72d7f2c.glb',1.0],ryujin:['t_ryujin-e289fdac.glb',1.0],tsuchi:['t_tsuchi-50a13831.glb',1.0],orochi:['t_orochi-3ca6d3a9.glb',1.0],nue:['t_nue-c626a623.glb',1.0],kirin:['t_kirin-01daa364.glb',1.0],raiju:['t_raiju-42e8e283.glb',1.0],baku:['t_baku-fb0c9dbf.glb',1.0],kuzuryu:['t_kuzuryu-17abe8f4.glb',1.0],namazu:['t_namazu-a1c84837.glb',1.0],shachi:['t_shachi-09efc663.glb',1.0],umibozu:['t_umibozu-14a6560c.glb',1.0],takemika:['dv_takemika-fe4996b6.glb',1.0],hachiman:['dv_hachiman-a1cf5aca.glb',1.0],bishamon:['dv_bishamon-30900230.glb',1.0],inari:['dv_inari-4a1460ef.glb',1.0],saruta:['dv_saruta-8d8ee4c2.glb',1.0],minaka:['dv_minaka-2d88d37d.glb',1.0],kunitoko:['dv_kunitoko-18ccc86d.glb',1.0],yatono:['dv_yatono-746a081f.glb',1.0],marishi:['dv_marishi-fb414aaf.glb',1.0],mioya:['dv_mioya-eed6886a.glb',1.0],wata:['dv_wata-c2f6dabb.glb',1.0],oyama:['dv_oyama-e9d63ae6.glb',1.0],kurao:['dv_kurao-97db8dd0.glb',1.0],magatsu:['dv_magatsu-d252dfe4.glb',1.0],ryugu:['dv_ryugu-3a9390d6.glb',1.0],chochin:['dv_chochin-f35be0cc.glb',1.0],kane:['dv_kane-c8e3bbce.glb',1.0],karakasa:['dv_karakasa-0f461f2a.glb',1.0],ungai:['dv_ungai-6fc8dc4d.glb',1.0],orizuru:['dv_orizuru-75908bfe.glb',1.0],daruma:['dv_daruma-6973bb44.glb',1.0],biwa:['dv_biwa-c312ca87.glb',1.0],okina:['dv_okina-f8c117fe.glb',1.0],kotoryu:['dv_kotoryu-91557dba.glb',1.0],tsukumo:['dv_tsukumo-693abe19.glb',1.0]};
for(const k in KAY_FOE){ const [f,kk]=KAY_FOE[k]; KAY_DEFS['e:'+k]={url:'assets/models/'+f, lazy:true, k:kk, idle:'Idle', run:'Run', runRate:1.0, atk:['Attack_A','Attack_B'], hit:'Hit', die:['Death']}; KAY_ENEMY[k]='e:'+k; }
for(const k in KAY_UNIT){ const [f,kk]=KAY_UNIT[k]; KAY_DEFS['u:'+k]={url:'assets/models/'+f, lazy:true, k:kk, idle:'Idle', run:'Run', runRate:1.0, atk:['Attack_A','Attack_B'], hit:'Hit', die:['Death']}; KAY_TROOP[k]='u:'+k; }
for(const k in KAY_KBOSS){ const [f,kk]=KAY_KBOSS[k]; KAY_DEFS['b:'+k]={url:'assets/models/'+f, lazy:true, k:kk, boss:true, idle:'Idle', run:'Run', runRate:1.0, dash:'Run',
  atk:['Attack_A'], slam:'Attack_A', slamT:0.44, roar:'Cast', spin:'Attack_B', hit:'Hit', die:['Death'], dieDur:1.6}; KAY_BOSS[k]='b:'+k; }
/* v106: all 59 humanoid heroes, generated in Blender from their design specs (tools/pilot/build_heroes.py) on the shared KayKit rig.
   Each file holds only the hero's mesh (about 70 KB); every hero plays the same clip file, loaded once. Loaded on first use.
   KAY_HERO maps the hero's sprite key -> [model file, clip style, size factor (taller builds are smaller: chibi proportions add height)]. v107 adds the 11 creature heroes on Blender creature rigs; v108 swaps their bodies for detailed Tripo-generated meshes, re-rigged and skinned in Blender (same 7 clips). */
const KAY_CLIPS='assets/models/kay_clips-39be0c20.glb';
const KAY_STYLE={
  melee1:{idle:'Idle', atk:['1H_Melee_Attack_Slice_Diagonal','1H_Melee_Attack_Slice_Horizontal','1H_Melee_Attack_Chop'], ult:'2H_Melee_Attack_Spin'},
  stab1:{idle:'Idle', atk:['1H_Melee_Attack_Stab','1H_Melee_Attack_Slice_Diagonal','1H_Melee_Attack_Slice_Horizontal'], ult:'2H_Melee_Attack_Spin'},
  melee2:{idle:'2H_Melee_Idle', atk:['2H_Melee_Attack_Chop','2H_Melee_Attack_Slice'], ult:'2H_Melee_Attack_Spin'},
  pole:{idle:'2H_Melee_Idle', atk:['2H_Melee_Attack_Stab','2H_Melee_Attack_Slice'], ult:'2H_Melee_Attack_Spin'},
  cast:{idle:'Idle', atk:['Spellcast_Shoot'], ult:'Spellcast_Raise'},
  bow:{idle:'Idle', atk:['1H_Ranged_Shoot'], ult:'Spellcast_Raise'},
  beast:{idle:'Idle', run:'Run', atk:['Attack_A','Attack_B'], ult:'Cast', hit:'Hit', die:['Death'], cheer:'Cast'}};   /* v107 creature rigs: own clips inside each file */
const KAY_HERO={akaoni:['h_akaoni-8f6c84c4.glb','melee2',1.15],amaterasu:['h_amaterasu-13d58179.glb','cast',1.45],benkei:['h_benkei-0f4e958b.glb','pole',1.15],bishamon:['dv_bishamon-30900230.glb','beast',1.0],biwa:['dv_biwa-c312ca87.glb','beast',1.0],brute:['h_brute-ba443352.glb','melee2',1.15],chochin:['dv_chochin-f35be0cc.glb','beast',1.0],daidara:['h_daidara-e7aa0b2c.glb','melee2',1.15],daruma:['dv_daruma-6973bb44.glb','beast',1.0],enma:['h_enma-4614d953.glb','cast',1.15],fujin:['h_fujin-38feda6a.glb','cast',1.15],gasha:['h_gasha-9cd815ae.glb','melee2',1.15],hachiman:['dv_hachiman-a1cf5aca.glb','beast',1.0],hannya:['h_hannya-475c74ad.glb','cast',1.15],hero:['h_ronin-279aeed8.glb','bow',1.45],inari:['dv_inari-4a1460ef.glb','beast',1.0],izanagi:['h_izanagi-bb539342.glb','cast',1.15],izanami:['h_izanami-5a0eea45.glb','cast',1.15],jorogumo:['h_jorogumo-f949e3d3.glb','cast',1.15],kagutsuchi:['h_kagutsuchi-6183eca4.glb','cast',1.15],kamaitachi:['h_kamaitachi-89a16d0c.glb','stab1',1.15],kane:['dv_kane-c8e3bbce.glb','beast',1.0],kappa:['h_kappa-6d9050b4.glb','cast',1.35],karakasa:['dv_karakasa-0f461f2a.glb','beast',1.0],karura:['h_karura-fd67717f.glb','cast',1.15],kitsune:['h_kitsune-91aff4aa.glb','cast',1.45],kotoryu:['dv_kotoryu-91557dba.glb','beast',1.0],kunitoko:['dv_kunitoko-18ccc86d.glb','beast',1.0],kurao:['dv_kurao-97db8dd0.glb','beast',1.0],magatsu:['dv_magatsu-d252dfe4.glb','beast',1.0],mao:['h_mao-c0390241.glb','cast',1.15],marishi:['dv_marishi-fb414aaf.glb','beast',1.0],mikaboshi:['h_mikaboshi-cffffb57.glb','cast',1.15],minaka:['dv_minaka-2d88d37d.glb','beast',1.0],mioya:['dv_mioya-eed6886a.glb','beast',1.0],ninja:['h_ninja-50f4121e.glb','stab1',1.45],nurari:['h_nurari-fe80cc63.glb','cast',1.15],okina:['dv_okina-f8c117fe.glb','beast',1.0],onmyoji:['h_onmyoji-26545013.glb','cast',1.45],onryo:['h_onryo-fc4f542b.glb','melee1',1.15],orizuru:['dv_orizuru-75908bfe.glb','beast',1.0],oyama:['dv_oyama-e9d63ae6.glb','beast',1.0],raijin:['h_raijin-08f174a2.glb','cast',1.15],ryugu:['dv_ryugu-3a9390d6.glb','beast',1.0],samurai:['h_samurai-2d537a06.glb','melee1',1.45],saruta:['dv_saruta-8d8ee4c2.glb','beast',1.0],shogun:['h_shogun-fa3268fc.glb','cast',1.15],shuten:['h_shuten-4ca9751c.glb','cast',1.15],susanoo:['h_susanoo-47a35301.glb','cast',1.15],takemika:['dv_takemika-fe4996b6.glb','beast',1.0],tengu:['h_tengu-0a8a1cbf.glb','cast',1.35],tsukumo:['dv_tsukumo-693abe19.glb','beast',1.0],tsukuyomi:['h_tsukuyomi-578884ef.glb','cast',1.15],ungai:['dv_ungai-6fc8dc4d.glb','beast',1.0],ushioni:['h_ushioni-bfbfc971.glb','melee2',1.15],wata:['dv_wata-c2f6dabb.glb','beast',1.0],yatono:['dv_yatono-746a081f.glb','beast',1.0],yuki:['h_yuki-8b303886.glb','cast',1.15],yukionna:['h_yukionna-9e80371b.glb','cast',1.15],nue:['t_nue-c626a623.glb','beast',1.75],kirin:['t_kirin-01daa364.glb','beast',1.7],raiju:['t_raiju-42e8e283.glb','beast',1.75],baku:['t_baku-fb0c9dbf.glb','beast',1.7],ryujin:['t_ryujin-e289fdac.glb','beast',1.5],orochi:['t_orochi-3ca6d3a9.glb','beast',1.5],kuzuryu:['t_kuzuryu-17abe8f4.glb','beast',1.5],namazu:['t_namazu-a1c84837.glb','beast',1.3],shachi:['t_shachi-09efc663.glb','beast',1.3],tsuchi:['t_tsuchi-50a13831.glb','beast',1.8],umibozu:['t_umibozu-14a6560c.glb','beast',1.4],gokaryu:['t_gokaryu-ada7ffd4.glb','beast',1.0],mizuchi:['t_mizuchi-fe7b8346.glb','beast',1.0],genbu:['t_genbu-2666a273.glb','beast',1.0],yamata:['t_yamata-fa6e7147.glb','beast',1.0],otori:['t_otori-60125ccf.glb','beast',1.0],hitotsume:['t_hitotsume-dd302cb7.glb','beast',1.0],odokuro:['t_odokuro-6f43cc12.glb','beast',1.0],mekaryu:['t_mekaryu-1312862b.glb','beast',1.0],shishi:['t_shishi-3d32e8c6.glb','beast',1.0],oshiro:['t_oshiro-e72d7f2c.glb','beast',1.0]};
for(const k in KAY_HERO){ const [f,st,kk]=KAY_HERO[k], S=KAY_STYLE[st]; KAY_DEFS['h:'+k]={url:'assets/models/'+f, lazy:true, k:kk, idle:S.idle, run:S.run||'Running_A', atk:S.atk, ult:S.ult, hit:S.hit||'Hit_A', die:S.die||['Death_A'], cheer:S.cheer||'Cheer', runRate:S.run?1.0:0}; }
const KAY_RUN=1.6;   /* run clip's natural ground speed in model heights per second (KayKit chibi stride); each def's k scales it against the game's size */
const KAY={tpl:{},req:{},inst:new Map(),seen:new Set(),SU:null,loading:false,sharedP:null};
function kayInit(){ if(!PILOT||KAY.loading||GFX!=='3d') return; KAY.loading=true;
  import('three/addons/utils/SkeletonUtils.js').then(SU=>{ KAY.SU=SU;
    KAY.sharedP=loadModel(KAY_CLIPS).then(g=>{ const c={}; for(const a of g.animations) c[a.name]=a; return c; });
    for(const k in KAY_DEFS) if(!KAY_DEFS[k].lazy) kayLoad(k); })
  .catch(e=>console.warn('pilot: SkeletonUtils failed',e&&e.message)); }
function kayLoad(k){ if(KAY.req[k]) return; KAY.req[k]=1; const D=KAY_DEFS[k];
  Promise.all([loadModel(D.url), D.lazy?KAY.sharedP:null]).then(([g,shared])=>{ const sc=g.scene, clips=Object.assign({},shared||{});
      for(const c of g.animations) clips[c.name]=c;
      sc.traverse(o=>{ if(o.isMesh){ const m=o.material; if(m.map&&m.map.colorSpace!==T.NoColorSpace){ m.map.colorSpace=T.NoColorSpace; m.map.needsUpdate=true; } o.material=new T.MeshToonMaterial({map:m.map,color:0xE2DEDC,gradientMap:gradTex}); o.frustumCulled=false; } });
      sc.updateMatrixWorld(true); const box=new T.Box3().setFromObject(sc);
      KAY.tpl[k]={scene:sc,clips,height:Math.max(0.5,box.max.y-box.min.y)}; })
    .catch(e=>console.warn('pilot model failed',k,e&&e.message)); }
/* A character that leaves the field gives back its own bone texture and material; shape and colour texture stay shared with the template. */
function kayFree(I){ scene.remove(I.root); try{ I.mixer.stopAllAction(); I.mixer.uncacheRoot(I.root); }catch(e){}
  I.root.traverse(m=>{ if(m.isSkinnedMesh&&m.skeleton) m.skeleton.dispose(); if(m.isMesh&&m.material) m.material.dispose(); }); }
/* Between stages, textures of models the last stage did not use leave the graphics card; they are sent back on the next draw. */
function kayTrim(){ const keep=KAY.used||new Set(); KAY.used=new Set();
  for(const k in KAY.tpl){ const tp=KAY.tpl[k]; if(keep.has(k)||!tp.gpu) continue; tp.gpu=false;
    tp.scene.traverse(o=>{ if(o.isMesh&&o.material&&o.material.map) o.material.map.dispose(); }); if(CRW.tp[k]) CRW.tp[k].tex.dispose(); } }
const kayUse=k=>{ (KAY.used||(KAY.used=new Set())).add(k); KAY.tpl[k].gpu=true; };
function kayReset(){ for(const I of KAY.inst.values()) kayFree(I); KAY.inst.clear(); kayTrim(); CRW.inst.clear(); for(const k in CRW.tp){ const C=CRW.tp[k]; if(C) for(const m of [C.hi,C.loM]) if(m){ m.count=0; m.visible=false; } } }
function kayPlay(I,name,fade){ if(I.cur===name) return; const nx=I.acts[name]; if(!nx) return;
  nx.reset(); nx.setLoop(T.LoopRepeat); nx.timeScale=1; nx.fadeIn(fade).play(); if(I.cur&&I.acts[I.cur]) I.acts[I.cur].fadeOut(fade); I.cur=name; }
function kayOnce(I,name,dur,fade){ const nx=I.acts[name]; if(!nx) return; fade=fade==null?0.07:fade;
  nx.reset(); nx.setLoop(T.LoopOnce,1); nx.clampWhenFinished=true; nx.timeScale=nx.getClip().duration/dur; nx.fadeIn(fade).play();
  if(I.cur&&I.cur!==name&&I.acts[I.cur]) I.acts[I.cur].fadeOut(fade); I.cur=name; I.lock=dur*0.9; }
function kayDraw(ent,key,x,y,z,rot,o){ const tp=KAY.tpl[key]; if(!tp||!KAY.SU){ if(KAY.SU&&KAY_DEFS[key]) kayLoad(key); return false; }   /* not loaded yet: old look this frame */
  let I=KAY.inst.get(ent);
  if(!I){ const root=KAY.SU.clone(tp.scene), mixer=new T.AnimationMixer(root), acts={}; let mat=null;
    for(const n in tp.clips) acts[n]=mixer.clipAction(tp.clips[n]);
    root.traverse(m=>{ if(m.isMesh){ m.material=m.material.clone(); mat=m.material; m.castShadow=ent===G.hero||!!KAY_DEFS[key].boss; } });
    scene.add(root); I={root,mixer,acts,mat,def:KAY_DEFS[key],tp,cur:null,lock:0,prevAtk:0,prevFlash:0,last:null,spd:0,dying:-1,ai:0,ult:G.ultCd||0};
    KAY.inst.set(ent,I); kayPlay(I,I.def.idle,0); }
  if(I.dying>=0){ I.dying=-1; I.root.visible=true; I.lock=0; kayPlay(I,I.def.idle,0.1); }
  KAY.seen.add(ent); kayUse(key);
  const dt=Math.min(0.05,G._rdt||0.016)*(G.hitStop>0?0.1:1);
  let spd=0; if(I.last&&dt>0) spd=Math.hypot(x-I.last.x,z-I.last.z)/dt; I.last={x,z}; if(spd>40) spd=0;   /* ignore teleports */
  I.spd=lerp(I.spd,spd,1-Math.exp(-dt*12));
  const H=(o.H||2)/(ent===G.hero?(G._heroK||1):1)*(I.def.k||1), s=H/I.tp.height;   /* v103: same size in every style */ I.root.scale.setScalar(s);
  const a=o.atk||0, f=o.flash||0;
  if(I.def.boss) kayBoss(I,o);
  else { if(I.def.ult&&ent===G.hero&&(G.ultCd||0)>I.ult+1){ kayOnce(I,I.def.ult,0.7); }   /* special attack: spin */
    else if(a>I.prevAtk+0.2&&I.lock<=0.05){ const n=I.def.atk[(I.ai++)%I.def.atk.length]; kayOnce(I,n,Math.max(0.32,(o.atkDur||0.45)*1.3)); }
    if(f>0.5&&I.prevFlash<=0.5&&I.lock<=0) kayOnce(I,I.def.hit,0.32,0.05); }
  I.prevAtk=a; if(ent===G.hero) I.ult=G.ultCd||0; I.prevFlash=f;
  if(I.lock>0) I.lock-=dt;
  if(I.lock<=0){ const run=I.spd>0.5; kayPlay(I,run?I.def.run:I.def.idle,0.14);
    if(run) I.acts[I.def.run].timeScale=clamp(I.spd/((I.def.runRate||KAY_RUN)*H),0.7,1.7); }
  I.mixer.update((o.frozen||o.stun)?dt*0.08:dt);   /* frozen or stunned: the pose all but stops */
  I.root.position.set(x,y,z); I.root.rotation.y=rot;
  { const fk=f*(I.def.boss?0.2:0.34); if(I.mat) I.mat.emissive.setRGB(fk,fk*0.92,fk*0.85); }   /* bosses are hit nonstop: a softer flash keeps them readable */
  const W=H*0.5; bYaw(BLOB,x,0.04+y,z,0,W*1.1,1,W*0.65,WHITE);
  return true; }
/* v105: boss clips follow the boss state machine (castPattern). The slam wind-up is scrubbed by cast progress so the club
   meets the ground on the frame the telegraph pays out; recover plays the follow-through. Summon and other instant moves get a war cry.
   Bosses do not flinch on every hit: only the white flash shows damage. */
function kayBoss(I,o){ const d=I.def, st=o.st||'', pst=I.pst||'';
  if(st==='cast'&&o.castKind==='slam'&&d.slam){ const A=I.acts[d.slam];
    if(I.cur!==d.slam){ A.reset(); A.setLoop(T.LoopOnce,1); A.clampWhenFinished=true; A.fadeIn(0.12).play(); if(I.cur&&I.acts[I.cur]) I.acts[I.cur].fadeOut(0.12); I.cur=d.slam; }
    const u=clamp(o.castU||0,0,1); A.timeScale=0; A.time=d.slamT*(1-(1-u)*(1-u)); I.lock=0.2; }
  else if(st==='cast'){ if(I.cur!==d.roar) kayOnce(I,d.roar,Math.max(0.7,(o.castDur||1)+0.25),0.12); I.lock=Math.max(I.lock,0.15); }
  else if(st==='dash'&&d.dash){ kayPlay(I,d.dash,0.08); I.acts[d.dash].timeScale=1.7; I.lock=0.05; }
  else if(st==='recover'&&pst!=='recover'){
    if(I.cur===d.slam){ const A=I.acts[d.slam], rem=Math.max(0.05,A.getClip().duration-A.time); A.timeScale=rem/0.6; I.lock=0.55; }   /* follow-through */
    else if(pst!=='cast') kayOnce(I,d.roar,1.0,0.1); }   /* summon: war cry */
  I.pst=st; }
function kayBegin(){ KAY.seen.clear(); crowdBegin(); }
function kayEnd(){ crowdEnd(); if(!KAY.inst.size) return; const dt=Math.min(0.05,G._rdt||0.016);
  for(const [ent,I] of KAY.inst){ if(KAY.seen.has(ent)) continue;
    const dd=I.def.dieDur||0.9;
    if(I.dying<0){ I.dying=0; kayOnce(I,I.def.die[(I.ai++)%I.def.die.length],dd,0.05); if(I.mat) I.mat.emissive.setRGB(0,0,0); }   /* gone from the game this frame: fall over */
    I.dying+=dt; I.mixer.update(dt);
    if(I.dying>dd+0.4) I.root.position.y-=dt*1.4*(I.def.boss?1.6:1);
    if(I.dying>dd+1.3){ kayFree(I); KAY.inst.delete(ent); } } }
/* ================================================================ v112 · CROWDS: troops and enemies as instanced skinned meshes
   One draw call per soldier type instead of one skinned mesh, skeleton and mixer per soldier. When a type loads, its clips are
   sampled at 60 fps into a small bone-matrix texture; the vertex shader poses every instance from it, blending two poses for
   crossfades. A light mesh (about 30% of the triangles, assets/models/lo, built by tools/pilot/build_lo.mjs) takes over when the
   field is crowded or the device is struggling. Heroes, bosses and summons keep their own mixer (kayDraw). */
const KAY_LO={"t_bandit-de104a02.glb":"t_bandit-9c4463e8.glb","t_earcher-c0f717ae.glb":"t_earcher-bc1544ae.glb","t_eflier-182cfda0.glb":"t_eflier-86e00ec2.glb","t_egolem-7a87d2f6.glb":"t_egolem-853d8885.glb","t_epriest-25d3ecb5.glb":"t_epriest-4e07cb7c.glb","t_eronin-3f750bc5.glb":"t_eronin-31d4a9e9.glb","t_esapper-a990fd9b.glb":"t_esapper-0018d819.glb","t_eshaman-45f997dd.glb":"t_eshaman-3c76c27a.glb","t_eshield-662a3b8b.glb":"t_eshield-91c9c1ad.glb","t_espear-d0dfb2d9.glb":"t_espear-02b3bb31.glb","t_etreasure-e53b58ae.glb":"t_etreasure-42ee4300.glb","t_etunnel-835d00ff.glb":"t_etunnel-59dc3905.glb","t_kcrab-1b166c4d.glb":"t_kcrab-e59f3177.glb","t_kspawn-6900510f.glb":"t_kspawn-ac49dc99.glb","t_kspit-ae47e225.glb":"t_kspit-faf05ac3.glb","t_kwyrm-131a7698.glb":"t_kwyrm-2592a16b.glb","t_oni-f819c84a.glb":"t_oni-aed700cd.glb","tr_archer-0a064f4c.glb":"tr_archer-62d35a05.glb","tr_berserker-44ec77e4.glb":"tr_berserker-2cf105b5.glb","tr_bowmaster-1c9de414.glb":"tr_bowmaster-92d4b031.glb","tr_cannoneer-49dfe27b.glb":"tr_cannoneer-c5f9f72e.glb","tr_duelist-d072a7c5.glb":"tr_duelist-dd7e1b1e.glb","tr_falcon-18e9e427.glb":"tr_falcon-61deeeda.glb","tr_foxmage-f41fbd78.glb":"tr_foxmage-0329519e.glb","tr_kabuki-a5ccb041.glb":"tr_kabuki-ed9a5f6d.glb","tr_komainu-02035ff0.glb":"tr_komainu-5afe9faa.glb","tr_kunoichi-84acec4c.glb":"tr_kunoichi-ef06d4c1.glb","tr_kusari-5a01c40b.glb":"tr_kusari-3b1d9e68.glb","tr_miko-1c33e40f.glb":"tr_miko-fda8e1fa.glb","tr_naginata-679fc6dc.glb":"tr_naginata-1b420ec4.glb","tr_ninja-107a35c4.glb":"tr_ninja-04127ce9.glb","tr_onmyoji-c886b6d5.glb":"tr_onmyoji-ae52fd4b.glb","tr_samurai-17c85a29.glb":"tr_samurai-d93933ed.glb","tr_shugen-77f1cf20.glb":"tr_shugen-0239398e.glb","tr_sohei-f6158590.glb":"tr_sohei-5ac6b493.glb","tr_sumo-7b3ff259.glb":"tr_sumo-c23c8f30.glb","tr_taiko-d20c1d62.glb":"tr_taiko-43043d40.glb","tr_tanuki-12d8cd88.glb":"tr_tanuki-b6f64f41.glb","tr_tate-77860d71.glb":"tr_tate-71e8f927.glb","tr_teppo-636c3b87.glb":"tr_teppo-545371cb.glb","tr_tidecaller-93ea85cc.glb":"tr_tidecaller-480df89b.glb","tr_yari-d67ffa18.glb":"tr_yari-a3509d04.glb"};
const CRW={tp:{},inst:new Map(),n:0,lo:false,fr:new T.Frustum(),fm:new T.Matrix4(),sp:new T.Sphere()};
const CRW_FPS=60;
function crowdMat(map,tex){ const m=new T.MeshToonMaterial({map,color:0xE2DEDC,gradientMap:gradTex});   /* a touch under full white, so pale cloth keeps its shading in full sun */
  m.onBeforeCompile=sh=>{ sh.uniforms.uBones={value:tex};
    sh.vertexShader=`uniform highp sampler2D uBones; attribute vec3 aRow; attribute vec3 aGlow; varying vec3 vGlow;
#ifndef USE_SKINNING
attribute vec4 skinIndex; attribute vec4 skinWeight;
#endif
mat4 crwB(float r,float j){ int x=int(j+0.5)*3,y=int(r+0.5); vec4 a=texelFetch(uBones,ivec2(x,y),0),b=texelFetch(uBones,ivec2(x+1,y),0),c=texelFetch(uBones,ivec2(x+2,y),0);
  return mat4(a.x,b.x,c.x,0.,a.y,b.y,c.y,0.,a.z,b.z,c.z,0.,a.w,b.w,c.w,1.); }
mat4 crwP(float r){ mat4 m=crwB(r,skinIndex.x)*skinWeight.x; if(skinWeight.y>0.) m+=crwB(r,skinIndex.y)*skinWeight.y; if(skinWeight.z>0.) m+=crwB(r,skinIndex.z)*skinWeight.z; if(skinWeight.w>0.) m+=crwB(r,skinIndex.w)*skinWeight.w; return m; }
`+sh.vertexShader.replace('#include <beginnormal_vertex>',`mat4 crw=crwP(aRow.x); if(aRow.z>0.003) crw=crw*(1.-aRow.z)+crwP(aRow.y)*aRow.z; vGlow=aGlow;
#include <beginnormal_vertex>
 objectNormal=normalize(mat3(crw)*objectNormal);`).replace('#include <begin_vertex>',`#include <begin_vertex>
 transformed=(crw*vec4(transformed,1.)).xyz;`);
    sh.fragmentShader='varying vec3 vGlow;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=vGlow;'); };
  m.customProgramCacheKey=()=>'gk-crowd1'; return m; }
function crowdMesh(src,mat){ const g=src.geometry.clone(); const c=96;
  g.setAttribute('aRow',new T.InstancedBufferAttribute(new Float32Array(c*3),3).setUsage(T.DynamicDrawUsage)); g.setAttribute('aGlow',new T.InstancedBufferAttribute(new Float32Array(c*3),3).setUsage(T.DynamicDrawUsage));
  const m=new T.InstancedMesh(g,mat,c); m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.frustumCulled=false; m.castShadow=false; m.receiveShadow=false; m.count=0; m.visible=false; scene.add(m); return m; }
/* sample every clip of a loaded template into the bone texture */
function crowdBuild(key,tp){ let sk=null; tp.scene.traverse(o=>{ if(o.isSkinnedMesh&&!sk) sk=o; }); if(!sk){ CRW.tp[key]=false; return false; }
  const D=KAY_DEFS[key], names=[...new Set([D.idle,D.run,...D.atk,D.hit,...D.die])].filter(n=>tp.clips[n]), bones=sk.skeleton.bones, inv=sk.skeleton.boneInverses, nb=bones.length;
  const clips={}; let rows=0; for(const n of names){ const d=tp.clips[n].duration, f=Math.max(2,Math.round(d*CRW_FPS)+1); clips[n]={row:rows,f,dur:d}; rows+=f; }
  const W=nb*3, data=new Float32Array(W*rows*4), mx=new T.AnimationMixer(tp.scene), M=new T.Matrix4();
  for(const n of names){ const c=clips[n], a=mx.clipAction(tp.clips[n]); a.setLoop(T.LoopOnce,1); a.clampWhenFinished=true; a.play();
    for(let i=0;i<c.f;i++){ mx.setTime(Math.min(c.dur-1e-4,i/CRW_FPS)); tp.scene.updateMatrixWorld(true);
      for(let j=0;j<nb;j++){ M.multiplyMatrices(bones[j].matrixWorld,inv[j]).multiply(sk.bindMatrix); const e=M.elements, o=((c.row+i)*W+j*3)*4;
        data[o]=e[0];data[o+1]=e[4];data[o+2]=e[8];data[o+3]=e[12]; data[o+4]=e[1];data[o+5]=e[5];data[o+6]=e[9];data[o+7]=e[13]; data[o+8]=e[2];data[o+9]=e[6];data[o+10]=e[10];data[o+11]=e[14]; } }
    a.stop(); }
  mx.uncacheRoot(tp.scene);
  const tex=new T.DataTexture(data,W,rows,T.RGBAFormat,T.FloatType); tex.minFilter=tex.magFilter=T.NearestFilter; tex.generateMipmaps=false; tex.needsUpdate=true;
  const mat=crowdMat(sk.material.map,tex), C={key,tex,def:D,clips,height:tp.height,mat,hi:crowdMesh(sk,mat),loM:null,n:0}; CRW.tp[key]=C;
  const lf=KAY_LO[D.url.split('/').pop()]; if(lf) loadModel('assets/models/lo/'+lf).then(g=>{ let s=null; g.scene.traverse(o=>{ if(o.isSkinnedMesh&&!s) s=o; }); if(s) C.loM=crowdMesh(s,mat); }).catch(()=>{});
  return C; }
function crwPlay(I,name,fade,once,dur){ const c=I.C.clips[name]; if(!c) return; if(!once&&I.cl===c) return;
  I.pc=I.cl; I.pt=I.t; I.pr=I.once?0:I.rate; I.ponce=I.once; I.cl=c; I.t=0; I.once=!!once; I.rate=once?c.dur/dur:1; I.fade=I.fd=I.pc?fade:0; if(once) I.lock=dur*0.9; }
const crwRow=(c,t,once)=>{ const T0=once?Math.min(t,c.dur):t%c.dur; return c.row+Math.min(c.f-1,Math.floor(T0*CRW_FPS)); };
function crwStep(I,dt){ I.t+=dt*I.rate; I.pt+=dt*I.pr; if(I.fade>0) I.fade=Math.max(0,I.fade-dt); if(I.lock>0) I.lock-=dt; }
function crwPut(I,x,y,z,rot,s){ CRW.sp.center.set(x,y+s*I.C.height*0.5,z); CRW.sp.radius=s*I.C.height*0.9; if(!CRW.fr.intersectsSphere(CRW.sp)) return;   /* off screen: animate, don't draw */
  const C=I.C, m=(CRW.lo&&C.loM)||C.hi; let i=C.n; if(i>=m.instanceMatrix.count) return; C.n++;
  _p.set(x,y,z); _q.setFromAxisAngle(_Y,rot); _s.set(s,s,s); _m4.compose(_p,_q,_s); m.setMatrixAt(i,_m4);
  const mix=I.fade>0&&I.pc?I.fade/I.fd:0; m.geometry.attributes.aRow.setXYZ(i,crwRow(I.cl,I.t,I.once),mix>0?crwRow(I.pc,I.pt,I.ponce):0,mix); m.geometry.attributes.aGlow.setXYZ(i,I.gr,I.gg,I.gb); }
function crowdDraw(ent,key,x,y,z,rot,o){ let C=CRW.tp[key]; if(C===undefined){ const tp=KAY.tpl[key]; if(!tp){ if(KAY.SU) kayLoad(key); return false; }
    if(CRW.built>=2) return false; CRW.built++; C=crowdBuild(key,tp); }   /* at most two types prepared per frame, so a new wave never hitches */
  if(!C) return false; kayUse(key);
  let I=CRW.inst.get(ent); if(!I){ I={C,cl:null,t:0,pc:null,pt:0,pr:0,rate:1,fade:0,fd:1,lock:0,once:false,spd:0,lx:x,lz:z,pa:0,pf:0,ai:0,dying:-1,seen:0,gr:0,gg:0,gb:0}; CRW.inst.set(ent,I); crwPlay(I,C.def.idle,0); I.t=Math.random()*C.clips[C.def.idle].dur; }
  if(I.dying>=0){ I.dying=-1; I.lock=0; I.once=false; crwPlay(I,C.def.idle,0.1); }
  I.seen=CRW.f; const D=C.def, dt=Math.min(0.05,G._rdt||0.016)*(G.hitStop>0?0.1:1);
  let spd=dt>0?Math.hypot(x-I.lx,z-I.lz)/dt:0; I.lx=x; I.lz=z; if(spd>40) spd=0; I.spd=lerp(I.spd,spd,1-Math.exp(-dt*12));
  const H=(o.H||2)*(D.k||1), a=o.atk||0, f=o.flash||0;
  if(a>I.pa+0.2&&I.lock<=0.05) crwPlay(I,D.atk[(I.ai++)%D.atk.length],0.07,true,Math.max(0.32,(o.atkDur||0.45)*1.3));
  else if(f>0.5&&I.pf<=0.5&&I.lock<=0) crwPlay(I,D.hit,0.05,true,0.32);
  I.pa=a; I.pf=f;
  if(I.lock<=0){ const run=I.spd>0.5; crwPlay(I,run?D.run:D.idle,0.14); if(run) I.rate=clamp(I.spd/((D.runRate||KAY_RUN)*H),0.7,1.7); else if(!I.once) I.rate=1; }
  crwStep(I,o.frozen?dt*0.08:dt);
  const fk=f*0.34; I.gr=fk; I.gg=fk*0.92; I.gb=fk*0.85;
  if(o.glow){ const c=C_(o.glow), k=o.glowK||0.2; I.gr+=c.r*k; I.gg+=c.g*k; I.gb+=c.b*k; }
  I.x=x; I.y=y; I.z=z; I.rot=rot; I.s=H/C.height; crwPut(I,x,y,z,rot,I.s);
  const W=H*0.5; bYaw(BLOB,x,0.04+(o.gy!=null?o.gy:y),z,0,W*1.1,1,W*0.65,WHITE); return true; }
const _glc={}, C_=h=>_glc[h]||(_glc[h]=new T.Color(h));
function crowdBegin(){ CRW.f=(CRW.f||0)+1; CRW.built=0; camera.updateMatrixWorld(); CRW.fm.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse); CRW.fr.setFromProjectionMatrix(CRW.fm);
  const n=CRW.inst.size, lim=QL>=0.9?(isMobile?36:60):QL>=0.6?18:0; if(CRW.lo?n<lim-8:n>lim) CRW.lo=!CRW.lo;
  for(const k in CRW.tp) if(CRW.tp[k]) CRW.tp[k].n=0; }
function crowdEnd(){ const dt=Math.min(0.05,G._rdt||0.016);
  for(const [e,I] of CRW.inst){ if(I.seen===CRW.f) continue; const D=I.C.def, dd=D.dieDur||0.9;   /* gone from the game this frame: fall over, sink, leave */
    if(I.dying<0){ I.dying=0; I.once=false; crwPlay(I,D.die[0],0.05,true,dd); I.gr=I.gg=I.gb=0; }
    I.dying+=dt; crwStep(I,dt); if(I.dying>dd+0.3) I.y-=dt*1.6; if(I.dying>dd+0.9){ CRW.inst.delete(e); continue; } crwPut(I,I.x,I.y,I.z,I.rot,I.s); }
  for(const k in CRW.tp){ const C=CRW.tp[k]; if(!C) continue; const use=(CRW.lo&&C.loM)||C.hi; for(const m of [C.hi,C.loM]){ if(!m) continue; const on=m===use&&C.n>0; m.visible=on; m.count=on?C.n:0;
      if(on){ m.instanceMatrix.needsUpdate=true; m.geometry.attributes.aRow.needsUpdate=true; m.geometry.attributes.aGlow.needsUpdate=true; } } } }
/* fetch a stage's models before it starts, so nobody pops from the old look to the new one mid-fight */
function kayPreload(si){ if(!PILOT||GFX!=='3d') return; kayInit(); if(!KAY.SU){ setTimeout(()=>kayPreload(si),250); return; }
  const st=STAGES[si]; if(!st) return; const L=new Set(); const hs=(HEROES[SAVE.hero]||HEROES.ronin).sprite; L.add('h:'+hs); L.add('u:archer'); L.add('u:samurai');
  for(const c of SAVE.units||[]) L.add('u:'+c); if(KAY_BOSS[st.boss]) L.add(KAY_BOSS[st.boss]);
  try{ for(const w of genWaves(si)) for(const g of (w.g||w.groups||[])) L.add(KAY_ENEMY[g[0]]||KAY_BOSS[String(g[0]).split(':')[1]]||''); }catch(e){}
  for(const k of L) if(KAY_DEFS[k]) kayLoad(k); }
/* ================================================================ v112 · BASE SET: castle, towers, halls, walls, pads and props modelled in Blender
   (tools/base: kit.py + base.py, packed by pack.mjs) after the painted building art, with wood, stone, tile and contact shading baked into
   one texture each. Named nodes move: gun (aims, kicks), spin and orbit (elemental crystals), flag_N (sway), cart. Used in every 3D style;
   until a file arrives the previous model draws and is then swapped out. */
const BASE3D={"b_armory":"b_armory-b320a787.glb","b_banner":"b_banner-a3d737f9.glb","b_cannon":"b_cannon-3677ced2.glb","b_forge":"b_forge-1e3fcc5c.glb","b_mine":"b_mine-016d46e7.glb","b_onipit":"b_onipit-ca489288.glb","b_range":"b_range-ea8055fa.glb","b_shrine":"b_shrine-bf05c3de.glb","b_tower":"b_tower-20a04c8b.glb","castle":"castle-7c6c663b.glb","et_arcane":"et_arcane-78afade1.glb","et_frost":"et_frost-1c863907.glb","et_thunder":"et_thunder-a8e9b743.glb","f_iron_0":"f_iron_0-403c86b2.glb","f_iron_1":"f_iron_1-72cfa7ad.glb","f_iron_2":"f_iron_2-45be05b4.glb","f_stone_0":"f_stone_0-51a14662.glb","f_stone_1":"f_stone_1-f97f1c6b.glb","f_stone_2":"f_stone_2-b5eec119.glb","f_wood_0":"f_wood_0-82965edd.glb","f_wood_1":"f_wood_1-6ef5db79.glb","f_wood_2":"f_wood_2-24145951.glb","p_cart":"p_cart-e5ffa08e.glb","p_fountain":"p_fountain-9e74f530.glb","p_lantern":"p_lantern-d97c5d22.glb","p_sign":"p_sign-474c54b0.glb","p_torii":"p_torii-b3cbefac.glb","pad":"pad-83e6b755.glb"};
const BS={tp:{},p:{},live:[]}, TDECK=GFX==='3d'?3.0:2.45;   /* height of the arrow tower's deck */
function baseLoad(k){ return BS.p[k]||(BS.p[k]=loadModel('assets/models/base/'+BASE3D[k]).then(g=>{ const mats={};
    g.scene.traverse(o=>{ if(!o.isMesh) return; const gl=/^glow/.test(o.material.name), id=gl?'g':'a', map=o.material.map; map.colorSpace=T.NoColorSpace; map.anisotropy=4; map.needsUpdate=true;
      o.material=mats[id]||(mats[id]=gl?new T.MeshBasicMaterial({map}):new T.MeshToonMaterial({map,gradientMap:gradTex})); o.castShadow=!gl; o.receiveShadow=!gl; });
    g.scene.updateMatrixWorld(true); const bb=new T.Box3().setFromObject(g.scene); g.scene.userData.h=bb.max.y; return (BS.tp[k]=g.scene); }).catch(e=>{ console.warn('base model failed',k,e&&e.message); return null; })); }
const hasBase=k=>GFX==='3d'&&!!BASE3D[k];
function baseModel(k){ const t=BS.tp[k]; if(!t) return null; const m=t.clone(true), P={}; m.traverse(o=>{ if(/^(gun|muzzle|spin|orbit|top|smoke|cart|flag_\d)$/.test(o.name)) P[o.name]=o; });
  m.userData={h:t.userData.h,P}; const sd=Math.random()*6; for(const n in P) if(/^(spin|orbit|flag_\d|smoke)$/.test(n)) BS.live.push({o:P[n],n:n.slice(0,4),y0:P[n].position.y,sd:sd+n.length+(+n.slice(-1)||0),m});
  return m; }
/* put a base model into group g now, or as soon as it has loaded; old = what it replaces */
function useBase(g,k,old,then){ const put=()=>{ const m=baseModel(k); if(!m) return; for(const o of old||[]) if(o) g.remove(o); g.add(m); g.userData.model3d=m; if(then) then(m); renderer.shadowMap.needsUpdate=true; };
  if(BS.tp[k]) put(); else baseLoad(k).then(t=>{ if(t) put(); }); }
/* plain float geometry with its node transform applied, for instancing (the packed files store quantised positions) */
function baseGeos(k){ const t=BS.tp[k]; if(!t) return null; if(t.userData.geos) return t.userData.geos; const out=[]; t.updateMatrixWorld(true);
  t.traverse(o=>{ if(!o.isMesh) return; const s=o.geometry, g=new T.BufferGeometry(); for(const n of ['position','normal','uv']){ const a=s.attributes[n], c=a.itemSize, f=new Float32Array(a.count*c); for(let i=0;i<a.count;i++) for(let j=0;j<c;j++) f[i*c+j]=a.getComponent(i,j); g.setAttribute(n,new T.BufferAttribute(f,c)); }
    if(s.index) g.setIndex(s.index.clone()); g.applyMatrix4(o.matrixWorld); out.push({g,mat:o.material,glow:!o.castShadow}); });
  return (t.userData.geos=out); }
function baseInstanced(k,n){ const L=baseGeos(k); return L&&L.map(e=>{ const m=new T.InstancedMesh(e.g,e.mat,n); m.castShadow=!e.glow; m.receiveShadow=!e.glow; m.frustumCulled=false; return m; }); }
function baseTick(dt){ const t=TIME; for(const L of BS.live){ const o=L.o, k=L.m.userData.kick||0;
    if(L.n==='flag'){ o.rotation.x=Math.sin(t*2.1+L.sd)*0.13; o.rotation.y=Math.sin(t*1.7+L.sd*1.3)*0.16; }
    else if(L.n==='spin'){ o.rotation.y+=dt*(0.9+k*14); o.position.y=L.y0+Math.sin(t*1.8+L.sd)*0.08; o.scale.setScalar(1+k*0.28); }
    else if(L.n==='orbi'){ o.rotation.y-=dt*(1.3+k*10); o.position.y=L.y0+Math.sin(t*2.3+L.sd)*0.12; o.scale.setScalar(1+k*0.35); }
    else if(L.n==='smok'&&QL>=0.45&&Math.random()<dt*5&&L.m.parent&&L.m.parent.scale.x>0.9){ o.getWorldPosition(_v); spawnParticles(_v.x,_v.y,_v.z,1,0xB8B4B4,0.4,1.5,1.7,1.3); } } }
/* v114: what the first screen needs comes first; upgrade towers, later wall tiers and the rest follow (useBase still fetches any of them on demand) */
if(GFX==='3d'){ const first=['castle','pad','b_tower','b_range','b_mine','f_wood_0','p_torii','p_lantern'];
  Promise.all(first.map(baseLoad)).then(()=>{ const go=n=>{ if(n<=0||firstReady()>=1) for(const k in BASE3D) baseLoad(k); else setTimeout(()=>go(n-1),200); }; go(40); }); }
/* share (0..1) of the castle, hero and first soldiers that has arrived; boss pictures and later models wait for it */
function firstReady(){ if(GFX!=='3d') return 1; const need=PILOT?['h:'+(HEROES[SAVE.hero]||HEROES.ronin).sprite,'u:archer'].filter(k=>KAY_DEFS[k]):[];
  let n=BS.tp.castle?1:0; for(const k of need) if(KAY.tpl[k]) n++; return n/(1+need.length); }
window.GK_FIRST=()=>{ try{ return firstReady(); }catch(e){ return 0; } }; window.GK_LEAN=()=>GFX==='3d'&&PILOT;
function attach3D(g,kind,sprite,shadow){ const M=MODELS3D[kind]; if(GFX!=='3d'||!M) return;
  loadModel(M.url).then(gltf=>{ const m=gltf.scene.clone(true);
    m.traverse(o=>{ if(o.isMesh){ o.castShadow=true; o.receiveShadow=true; } });
    if(M.rotY) m.rotation.y=M.rotY; m.scale.setScalar(M.scale||1); g.add(m); sprite.visible=false; if(shadow) shadow.visible=false; g.userData.model3d=m; renderer.shadowMap.needsUpdate=true; })
  .catch(err=>{ console.warn('3D model failed, keeping sprite:',kind,err&&err.message); }); }
if(GFX==='3d') load3DKit().catch(err=>console.warn('3D kit failed to load:',err&&err.message));
/* v112: Effekseer combat effects (goldstack-effekseer.js). Starts once the loading screen has gone; vital effects
   (ultimate, boss defeat) always play, the rest are skipped when the device has dropped to its lowest quality. */
if(GFX==='3d'&&window.GK_EFX){ const efxGo=()=>{ if(document.getElementById('boot')) setTimeout(efxGo,800); else setTimeout(()=>window.GK_EFX.start(renderer),4000); }; setTimeout(efxGo,1500); }
function EFX(name,x,y,z,size,vital){ if(GFX!=='3d'||!window.GK_EFX) return; if(!vital&&typeof QL!=='undefined'&&QL<=0.3) return; window.GK_EFX.play(name,x,y,z,size,vital); }
if(GFX==='3d'&&PILOT) kayInit();
if(GFX==='3d'){ /* v79: mon coins with a square hole and a raised rim; trapezoid ingots */
  const sh=new T.Shape(); sh.absarc(0,0,0.3,0,Math.PI*2,false); const hole=new T.Path(); hole.moveTo(-0.075,-0.075); hole.lineTo(-0.075,0.075); hole.lineTo(0.075,0.075); hole.lineTo(0.075,-0.075); hole.lineTo(-0.075,-0.075); sh.holes.push(hole);
  const cg=new T.ExtrudeGeometry(sh,{depth:0.06,bevelEnabled:true,bevelThickness:0.02,bevelSize:0.02,bevelSegments:1,curveSegments:14}); cg.translate(0,0,-0.03); cg.rotateX(-Math.PI/2); B.coin.m.geometry=cg;
  const ig=new T.BoxGeometry(0.56,0.16,0.3,1,1,1), ip=ig.attributes.position; for(let i=0;i<ip.count;i++) if(ip.getY(i)>0) ip.setXYZ(i,ip.getX(i)*0.72,ip.getY(i),ip.getZ(i)*0.6); ig.computeVertexNormals(); B.ingot.m.geometry=ig; }
{ /* graphics switches: 3D / classic (reloads the page) and, in 3D, the character style anime / chibi (switches live) */
  const bar=document.createElement('div'); bar.id='gfxbar'; document.body.appendChild(bar);
  const chip=document.createElement('button'); chip.id='gfx3d'; chip.type='button';
  chip.textContent=GFX==='3d'?'3D on · tap for classic':'Classic · tap for 3D'; bar.appendChild(chip);
  chip.addEventListener('click',()=>{ try{ localStorage.setItem('gk-gfx2',GFX==='3d'?'sprite':'3d'); }catch(e){} const u=new URL(location.href); u.searchParams.delete('gfx'); location.replace(u.toString()); });
  if(GFX==='3d'){ const sb=document.createElement('button'); sb.id='gfxstyle'; sb.type='button'; bar.appendChild(sb);
    const cur=()=>{ if(PILOT) return 'model'; if(PAINT_ALL) return 'painted'; const C=window.GK3D_CHARS&&CH3(); return C?C.style():'chibi'; };
    const NEXT={model:'chibi',chibi:'anime',anime:'painted',painted:'model'}, NAME={model:'New 3D',chibi:'Chibi',anime:'Anime',painted:'Painted'};
    const label=()=>{ const c=cur(); sb.textContent='Style: '+NAME[c]+' · tap for '+NAME[NEXT[c]]; sb.className=c; };
    sb.addEventListener('click',ev=>{ ev.stopPropagation(); const C=CH3(); if(!C) return; const nx=NEXT[cur()];
      PILOT=nx==='model'; try{ localStorage.setItem('gk-models',PILOT?'1':'0'); }catch(_){} if(PILOT) kayInit(); else kayReset();
      PAINT_ALL=nx==='painted'; try{ localStorage.setItem('gk-paint',PAINT_ALL?'1':'0'); }catch(_){}
      if(nx!=='painted'&&nx!=='model') C.setStyle(nx);   /* painted keeps the 3D module's last style untouched underneath */
      label(); if(typeof sfx==='function') try{ sfx('rank'); }catch(_){} });
    setTimeout(label,0); }
  const st=document.createElement('style'); st.textContent='#gfxbar{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 6px);transform:translateX(-50%);z-index:30;display:flex;gap:6px;white-space:nowrap}'+
    '#gfxbar button{font:800 11px "Nunito Sans",sans-serif;color:#fff;border:0;border-radius:999px;padding:5px 12px;cursor:pointer;touch-action:manipulation}'+
    '#gfx3d{background:'+(GFX==='3d'?'rgba(46,125,50,.9)':'rgba(60,60,72,.85)')+'}#gfxstyle.anime{background:rgba(110,63,176,.9)}#gfxstyle.chibi{background:rgba(216,52,104,.88)}#gfxstyle.painted{background:rgba(176,120,32,.92)}#gfxstyle.model{background:rgba(24,110,170,.92)}'; document.head.appendChild(st); }

/* ================================================================ v66 · performance overlay
   ?perf=1 shows frame rate, frame time, draw calls, triangles, GPU objects and memory; ?perf=0 hides it. */
const PERF_ON=(()=>{ try{ const q=new URLSearchParams(location.search).get('perf'); if(q==='1'||q==='0') localStorage.setItem('gk-perf',q); return localStorage.getItem('gk-perf')==='1'; }catch(e){ return false; } })();
const PERF={frames:0,t0:performance.now(),fps:0,ms:0,worst:0,last:performance.now()};
function perfStats(){ const i=renderer.info, mem=performance.memory;
  return {fps:PERF.fps, frameMs:+PERF.ms.toFixed(1), worstMs:+PERF.worst.toFixed(1), drawCalls:i.render.calls, triangles:i.render.triangles, points:i.render.points,
    geometries:i.memory.geometries, textures:i.memory.textures, programs:(i.programs||[]).length, heapMB:mem?Math.round(mem.usedJSHeapSize/1048576):null,
    quality:typeof QL!=='undefined'?QL:null, pixelRatio:renderer.getPixelRatio(), gfx:GFX, three:T.REVISION}; }
function perfHudTick(){ const now=performance.now(), d=now-PERF.last; PERF.last=now; PERF.frames++; PERF.worst=Math.max(PERF.worst,d);
  if(now-PERF.t0>=500){ PERF.fps=Math.round(PERF.frames*1000/(now-PERF.t0)); PERF.ms=(now-PERF.t0)/PERF.frames; PERF.frames=0; PERF.t0=now;
    if(PERF_ON){ let el=document.getElementById('perfHud'); if(!el){ el=document.createElement('div'); el.id='perfHud';
        el.style.cssText='position:fixed;left:8px;bottom:calc(env(safe-area-inset-bottom) + 120px);z-index:40;pointer-events:none;font:700 11px/1.35 ui-monospace,Menlo,monospace;color:#fff;background:rgba(20,16,30,.78);border-radius:8px;padding:5px 8px;white-space:pre;';
        document.body.appendChild(el); }
      const p=perfStats(); el.textContent=`${p.fps} fps  ${p.frameMs} ms (worst ${p.worstMs})\n${p.drawCalls} draws  ${(p.triangles/1000).toFixed(0)}k tris\n${p.textures} tex  ${p.geometries} geo  ${p.programs} shaders\n${p.heapMB!=null?p.heapMB+' MB heap  ':''}Q ${p.quality}  r${p.three}  ${p.gfx}`; }
    PERF.worst=0; } }
function buildingSprite(kind,x,z){
  const H=BLD[kind]||3.2, W=H*(SPR_AR[kind]||1), g=new T.Group(); g.position.set(x,0,z);
  const m=new T.Mesh(sprGeo,new T.MeshBasicMaterial({map:tex(kind),alphaTest:0.5,side:T.DoubleSide}));
  m.scale.set(W,H,1); m.quaternion.copy(camBill); m.renderOrder=1; g.add(m);
  const sh=new T.Mesh(blobGeo0,new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.24,depthWrite:false}));
  sh.position.y=0.04; sh.scale.set(W*0.62,1,W*0.32); g.add(sh);
  if(GFX==='3d'&&MODELS3D[kind]) attach3D(g,kind,m,sh);
  else if(hasBase(kind)){ let o3=null; if(!BS.tp[kind]&&kind!=='b_tower'&&W3()&&W3().has(kind)){ o3=W3().model(kind); g.add(o3); m.visible=false; sh.visible=false; g.userData.model3d=o3; }
    g.userData.rise3d=true; g.position.y=TH(x,z);
    useBase(g,kind,[m,sh,o3],md=>{ const P=md.userData.P; if(P.gun){ P.gun.rotation.order='YXZ'; P.gun.rotation.y=YAW; P.gun.userData.muzzle=P.muzzle; g.userData.gun=P.gun; } }); }
  else if(kind!=='b_tower'&&W3()&&W3().has(kind)){ const md=W3().model(kind); g.add(md); m.visible=false; sh.visible=false; g.userData.model3d=md; g.userData.rise3d=true; g.position.y=TH(x,z);
    if(kind==='b_cannon'&&W3().has('b_cannon_gun')){ const gun=W3().model('b_cannon_gun'); gun.rotation.order='YXZ'; gun.position.y=2.38; gun.rotation.y=Math.PI*0.15; const mz=new T.Object3D(); mz.position.set(0,0.66,1.0); gun.add(mz); gun.userData.muzzle=mz; g.add(gun); g.userData.gun=gun; } }
  return g;
}
const blobGeo=new T.CircleGeometry(0.5,18); blobGeo.rotateX(-Math.PI/2);
const blobGeo0=blobGeo;
/* v85 contact shadow: a dense core that fades out softly, tinted indigo like painted anime ground shadows (was a flat 26% black disc) */
const blobTex=(()=>{ const n=64, d=new Uint8Array(n*n*4); for(let y=0;y<n;y++) for(let x=0;x<n;x++){ const r=Math.hypot((x+0.5)/n*2-1,(y+0.5)/n*2-1), u=Math.min(1,Math.max(0,(r-0.2)/0.8)), v=Math.round(255*(1-u*u*(3-2*u))); const i=(y*n+x)*4; d[i]=d[i+1]=d[i+2]=v; d[i+3]=255; }
  const t=new T.DataTexture(d,n,n,T.RGBAFormat); t.needsUpdate=true; t.minFilter=t.magFilter=T.LinearFilter; return t; })();
const BLOB=makeBatch(blobGeo,700,{mat:new T.MeshBasicMaterial({color:0x1E1838,alphaMap:blobTex,transparent:true,opacity:0.62,depthWrite:false,fog:false}),shadow:false,order:0});
const camBill=(()=>{ const o=new T.Object3D(); o.position.copy(OFF); o.lookAt(0,0,0); return o.quaternion.clone(); })();
const _sc=new T.Color();
function drawSprite(k,ent,x,y,z,rot,flash,moving,seed,frozen,atk,extraScale,burn,forceFrame){
  const fd=Math.sin(rot)*RIGHT.x+Math.cos(rot)*RIGHT.z; if(Math.abs(fd)>0.25) ent.face=fd>0?1:-1; const face=ent.face||1;
  const M=ANIM_META[k], base=SPR_H[k]*(extraScale||1), H=base*M.hs, W=H*M.ar;
  const NF=FRAMES(k), WALK=(M.cycle||(NF>=6?[1,2,3,2]:NF>=5?[1,2,1,0]:[1,0])), ATKF=(M.atkF!=null?M.atkF:(NF>=6?4:2)), HITF=(M.hitF!=null?M.hitF:(NF>=6?5:-1));
  let frame=0;
  /* v81: a soldier with a live target holds its aim / guard pose, coils back just before it strikes, then lunges */
  const tg=ent&&ent.target, engaged=!!(tg&&!tg.dead&&ent!==(G&&G.hero)&&!moving), coil=engaged&&(ent.cd!=null)&&ent.cd>0&&ent.cd<0.28&&(atk||0)<0.3?1-ent.cd/0.28:0;
  if(forceFrame!=null) frame=forceFrame;
  else if(HITF>=0&&flash>0.55) frame=HITF;
  else if((atk||0)>0.3) frame=ATKF;
  else if(moving){ const rate=(base>3?4.6:8.2)*(NF>=6?1.35:1); frame=WALK[Math.floor(TIME*rate+seed*3)%WALK.length]; }
  else if((flash||0)>0.25&&NF>=3) frame=2;   /* flinch on the attack pose when struck */
  if(!(frame>=0&&frame<NF)) frame=0; frame=frame|0;  /* never hand the GPU a missing or out-of-range frame */
  const b0=SB[k]; if(b0.n<b0.cap){ b0.fa.array[b0.n]=frame;
    if(ent){ if(ent._pf===undefined){ ent._pf=frame; ent._cf=frame; ent._ft=1; } if(frame!==ent._cf){ ent._pf=ent._cf; ent._cf=frame; ent._ft=0; } ent._ft+=(G&&G._rdt)||0.016; }
    const bl=ent?Math.max(0,1-ent._ft/0.11):0, o=b0.n*4;   /* 0.11 s crossfade from the previous pose */
    b0.ma.array[o]=seed||0; b0.ma.array[o+1]=clamp(atk||0,0,1); b0.ma.array[o+2]=ent?ent._pf:frame; b0.ma.array[o+3]=bl; }
  const spd=(base>3?7.2:13);
  /* five-beat motion: contact, pass, contact, pass, with a lean and a step bounce on each beat */
  const beat=moving?((TIME*spd*0.5+seed)%1):0, phase=Math.floor(beat*4);
  const step=Math.sin(beat*Math.PI*2), stepAbs=Math.abs(step);
  const bob=moving?(stepAbs*0.16+Math.max(0,Math.sin(beat*Math.PI*4))*0.05)*Math.min(1,base/2)
                  :engaged?Math.abs(Math.sin(TIME*5.2+seed*2))*0.055*Math.min(1.4,base/2)
                  :Math.sin(TIME*2.2+seed)*0.012*base+Math.sin(TIME*0.9+seed*2)*0.004*base;
  const a01=clamp((atk||0),0,1), wind=a01>0.65?(a01-0.65)/0.35:0, strike=a01<=0.65?a01/0.65:0;
  const land=moving?Math.max(0,-Math.sin(beat*Math.PI*4))*0.05:0;   /* squash as the foot lands */
  const sq=(atk||0)>0.3 ? (1.1+wind*0.1-strike*0.18)
         : flash>0.4 ? 0.9
         : coil ? 1-coil*0.12
         : moving?1+step*0.06-land:engaged?1+Math.sin(TIME*5.2+seed*2)*0.03:1+Math.sin(TIME*2.6+seed)*0.025;
  const lean=moving?step*0.13*Math.min(1.6,base/2):0;
  const recoil=flash>0.4?-0.22*Math.min(1,base/2):0;
  const lunge=((strike?strike*0.85:0)-(wind?wind*0.25:0)-coil*0.3)*Math.min(1.3,base/2)+recoil;
  const lx=x+Math.sin(rot)*lunge+RIGHT.x*lean, lz=z+Math.cos(rot)*lunge+RIGHT.z*lean;
  _sc.setRGB(1,1,1);
  if(false&&ent===G.hero&&G.heroDef&&G.heroDef.tint){ const t=G.heroDef.tint; _sc.setRGB(((t>>16)&255)/255,((t>>8)&255)/255,(t&255)/255); _sc.lerp(C(0xFFFFFF),0.12); }
  if(frozen) _sc.setRGB(0.62,0.9,1); if(burn) _sc.setRGB(1,0.82,0.7); if(flash>0) _sc.lerp(C(0xFF6B6B),clamp(flash,0,1)*0.75);
  const ty=_w3d?_w3d.terrainHeight(x,z):0;
  bQuat(SB[k],lx,y+bob+ty,lz,camBill,W*face*(2-sq),H*sq,1,_sc);
  bYaw(BLOB,x,y+0.04+ty,z,0,W*0.62,1,W*0.36,WHITE);
  return H;
}

/* character looks: [batch, ox, oy, oz, sx, sy, sz, color | 'rank'] ; head centre sits at y 0.82 */
const LOOKS={
  archer: {S:1.0,  body:0x2F5DB8, skin:0xF6D2B0, face:'faceAlly', parts:[['hair',0,0.84,-0.02,1,1,1,0x3A2418],['headband',0,0.88,0,1,1,1,'rank'],['bow',0.34,0.5,0.1,1,1,1,0x4A2418]]},
  samurai:{S:1.12, body:0x2D7F8A, skin:0xF6D2B0, face:'faceAlly', parts:[['kabuto',0,0.9,0,1,1,1,0x24324A],['maedate',0,1.2,0.26,1,1,1,0xF5C542],['blade',0.33,0.45,0.18,1,1,1,0xE6ECF2]]},
  onmyoji:{S:1.0,  body:0xF3F1EA, skin:0xF6D2B0, face:'faceAlly', parts:[['hair',0,0.82,-0.02,1,1,1,0x1C1C22],['eboshi',0,1.1,-0.05,1,1,1,0x1E1E24],['gohei',0.34,0.55,0.12,1,1,1,0xFFFFFF],['scarf',0,0.55,0,0.9,0.7,0.9,0x8E4FD6]]},
  ninja:  {S:0.95, body:0x2A2433, skin:0xF6D2B0, face:'faceAlly', parts:[['hood',0,0.82,-0.02,1,1,1,0x2A2433],['scarf',0,0.56,0,1,1,1,0xB04FD6],['blade',0.3,0.42,0.16,0.8,0.8,0.8,0xD9DEE6]]},
  bandit: {S:1.0,  body:0xC7372F, skin:0xF2C29A, face:'faceEnemy', parts:[['hair',0,0.84,-0.02,1,1,1,0x3A2418],['jingasa',0,1.12,0,1,1,1,0xC0392B],['blade',0.34,0.45,0.2,0.9,0.9,0.9,0xD5D9DE]]},
  oni:    {S:1.5,  body:0xE0A11B, skin:0x7C6BD6, face:'faceOni',   parts:[['hair',0,0.84,-0.02,1.05,1,1.05,0xF2F2F2],['horns',0,1.12,0.05,1,1,1,0xF5E6B8],['club',0.4,0.5,0.1,1,1,1,0x6B4A36]]}
};
const HEADP=new Set(['hair','headband','kabuto','maedate','eboshi','hood','jingasa','horns']);
const CAMROT=Math.atan2(Math.sin(22*Math.PI/180),Math.cos(22*Math.PI/180));
const RANKCOL=[C(0xE03A3A),C(0xD9DEE6),C(0xF5C542)];
const tmpCol=new T.Color();
function tint(hex,flash,frozen){ tmpCol.copy(C(hex)); if(frozen) tmpCol.lerp(C(0x9FE8FF),0.65); if(flash>0) tmpCol.lerp(WHITE,clamp(flash,0,1)); return tmpCol; }
let TIME=0;
function drawChar(type,x,y,z,rot,flash,moving,seed,rank,frozen,atk){
  const L=LOOKS[type], S=L.S, s=Math.sin(rot), c=Math.cos(rot);
  const bob=moving?Math.abs(Math.sin(TIME*14+seed))*0.12:0;
  const lunge=(atk||0)*0.25; const bx=x+s*lunge, bz=z+c*lunge;
  const P=(b,ox,oy,oz,sx,sy,sz,col)=>{ bYaw(b, bx+(ox*c+oz*s)*S, y+bob+oy*S, bz+(-ox*s+oz*c)*S, rot, sx*S,sy*S,sz*S, col); };
  const HS=1.22, HC=0.9;
  P(B.body,0,0,0,1,1,1,tint(L.body,flash,frozen)); P(B.bodyOL,0,-0.015,0,1.06,1.04,1.06,BLACK);
  P(B.head,0,HC,0,HS,HS,HS,tint(L.skin,flash,frozen)); P(B.headOL,0,HC,0,HS*1.05,HS*1.05,HS*1.05,BLACK);
  P(B[L.face],0,HC-0.04*HS,0.35*HS,HS,HS,HS,WHITE);
  for(const p of L.parts){ const col=p[7]==='rank'?RANKCOL[rank||0]:(frozen?tint(p[7],0,true):C(p[7]));
    if(HEADP.has(p[0])) P(B[p[0]],p[1]*HS,HC+(p[2]-0.82)*HS,p[3]*HS,p[4]*HS,p[5]*HS,p[6]*HS,col); else P(B[p[0]],p[1],p[2],p[3],p[4],p[5],p[6],col); }
  if(rank>0) P(B.badge,0,1.85+Math.sin(TIME*3+seed)*0.05,0,1,1,1,RANKCOL[rank]);
}

/* ================================================================ static & per-stage environment */
const env=new T.Group(); scene.add(env);
const dyn=new T.Group(); scene.add(dyn);
function disposeGroup(g){ g.traverse(o=>{ if(o.geometry&&!o.userData.keepGeo&&!SHARED.has(o.geometry)) o.geometry.dispose(); if(o.material&&o.material!==OLMAT){ (Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose()); } }); while(g.children.length) g.remove(g.children[0]); }
function mk(geo,mat,x=0,y=0,z=0,shadow=true){ const m=new T.Mesh(geo,mat); m.position.set(x,y,z); m.castShadow=shadow; m.receiveShadow=true; return m; }
const phong=c=>new T.MeshPhongMaterial({color:c,flatShading:true,shininess:0});
function OL(mesh,s=1.06){ const o=new T.Mesh(mesh.geometry,OLMAT); o.scale.setScalar(s); o.castShadow=false; o.userData.keepGeo=true; mesh.add(o); return mesh; }
function part(g,geo,col,pos,rot,scl,ol=1.06,matOverride){
  const m=new T.Mesh(geo, matOverride||toon(col)); m.position.set(...pos); if(rot) m.rotation.set(...rot); if(scl) m.scale.set(...scl);
  m.castShadow=true; if(ol) OL(m,ol); g.add(m); return m;
}

let LAYOUT=null;
function buildEnvironment(si){
  disposeGroup(env);
  const st=STAGES[si], th=THEMES[st.theme], MATCH=(Math.random()*1e6)|0, R=rng(900+si*31+MATCH);
  const MOODS=[
    {n:'Midday',     grad:null, op:0.45, sun:1.0,  hemi:1.0,  tint:0xFFFFFF},
    {n:'Golden hour',sc:0xFFC98A,hc:0xEADCC4,grad:'linear-gradient(180deg,#FFC27A,#FFE6B8)', op:0.62, sun:1.08, hemi:0.9, tint:0xFFE8C8},
    {n:'Dusk',sc:0xFFB896,hc:0xBDB6EA,       grad:'linear-gradient(180deg,#B89CE8,#FFB08A)', op:0.6,  sun:0.82, hemi:0.85, tint:0xE8D8F0},
    {n:'Dawn',sc:0xFFD6C4,hc:0xC6D8FF,       grad:'linear-gradient(180deg,#FFD0E4,#CFE6FF)', op:0.55, sun:0.92, hemi:0.95, tint:0xF6EEF6},
    {n:'Overcast',sc:0xEDF1F6,hc:0xD2DDE8,   grad:'linear-gradient(180deg,#BFCAD6,#E4EAF0)', op:0.5,  sun:0.7,  hemi:1.08, tint:0xE6ECF0},
    {n:'Spring bloom',sc:0xFFE8EC,hc:0xE6EEFF,grad:'linear-gradient(180deg,#FFE0F0,#E8FFE0)', op:0.5, sun:1.0, hemi:1.0, tint:0xFFF4FA}];
  const MOOD=(()=>{ try{ const q=(new URLSearchParams(location.search).get('mood')||'').toLowerCase(); if(q){ const m=MOODS.find(m=>m.n.toLowerCase().startsWith(q)); if(m) return m; } }catch(e){} return MOODS[(Math.random()*MOODS.length)|0]; })(); window.__mood=MOOD;
  scene.background.setHex(th.sky); scene.fog.color.setHex(th.sky); hemi.groundColor.setHex(th.hemiG);
  sun.color.setHex(MOOD.sc||0xFFEBD0); hemi.color.setHex(MOOD.hc||0xDCEFFF);   /* v85: each stage mood now colours the key (warm) and the sky fill (cool), which the character shader picks up */
  hemi.intensity = (st.theme==='snow'?0.5:(st.theme==='cave'||st.theme==='eclipse')?0.72:0.62)*MOOD.hemi*LK; sun.intensity = (st.theme==='volcano'?0.62:0.7)*MOOD.sun*LK;
  const W=W3(); if(W) W.clearTickers(); BS.live.length=0;
  const gg=W?new T.PlaneGeometry(240,240,TERRAIN_SEG[0],TERRAIN_SEG[0]):new T.PlaneGeometry(240,240,48,48); gg.rotateX(-Math.PI/2);
  const cols=[], base=new T.Color(th.ground);
  for(let i=0;i<gg.attributes.position.count;i++){ const v=0.9+R()*0.12; cols.push(v,v,v); }
  gg.setAttribute('color',new T.Float32BufferAttribute(cols,3));
  const POOLS={sakura:[['land_lush',0xFFFFFF],['land_forest',0xF0FFE8],['land_stone',0xFFE8F0]],
    bamboo:[['land_forest',0xD8F0C8],['land_lush',0xE0F4D0]], autumn:[['land_dry',0xF4E2BE],['land_forest',0xF0D0A0],['land_lush',0xF6D8A8]],
    snow:[['land_snow',0xFFFFFF],['land_stone',0xE8F0FF]], volcano:[['land_lava',0xFFFFFF],['land_stone',0x9A8078]],
    swamp:[['land_lush',0xD2E2AE],['land_forest',0xC8DCA8]], grave:[['land_stone',0xD8CEE2],['land_dry',0xC8BCD4]],
    storm:[['land_snow',0xE2EAF6],['land_stone',0xD0DCEC]], mist:[['land_forest',0xCFE6C8],['land_lush',0xD8ECD4]],
    coast:[['land_dry',0xFFF6DE],['land_lush',0xE8F6E0]], cave:[['land_stone',0xBDB6CC],['land_lava',0x8E88A0]],
    eclipse:[['land_lava',0xBFA8B8],['land_stone',0xB8A0C0]], forest:[['land_forest',0xFFFFFF],['land_lush',0xE8F6E0]],
    ember:[['land_lava',0xFFD8B8],['land_dry',0xE8B090]], temple:[['land_stone',0xFFFFFF],['land_dry',0xFFF0DC]],
    moon:[['land_stone',0xD2DCF6],['land_snow',0xD8E0F8]]};
  const SEASON=si>=40?['winter','volcano','ocean','land'][(si-40)%4]:null;
  const SEASON_LAND={winter:[['land_snow',0xFFFFFF]], volcano:[['land_lava',0xFFFFFF]], ocean:[['land_dry',0xFFF3D6]], land:[['land_lush',0xFFFFFF]]};
  const pool=(SEASON&&SEASON_LAND[SEASON])||POOLS[st.theme]||[['land_lush',0xFFFFFF]], pick=pool[(Math.random()*pool.length)|0];
  const jit=new T.Color(pick[1]).multiply(new T.Color(MOOD.tint)).offsetHSL((Math.random()-0.5)*0.03,(Math.random()-0.5)*0.08,(Math.random()-0.5)*0.04);
  const LANDMAP=[pick[0],jit.getHex()], LROT=((Math.random()*4)|0)*Math.PI/2;
  let POND=null;
  if(W){ /* hills ring the battlefield; lanes cut flat valleys through them; Sakura gets a koi pond */
    const PONDC={sakura:[0x2F7FA8,0x8FD8E6],bamboo:[0x2F7A6E,0x8FD8C0],autumn:[0x3A6E8C,0xA8D8E0],swamp:[0x3A4A2A,0x7A8A4A],mist:[0x2F5A5A,0x8AB8B0],coast:[0x1E7AA8,0x6FD8E6],temple:[0x2F6A8C,0x9FD8E6],forest:[0x234A44,0x6E9A8A],snow:[0x8CB8D8,0xE6F4FC]}[st.theme];
    if(PONDC){ for(let q=0;q<400&&!POND;q++){ const a=R()*Math.PI*2, r=13+R()*8, x=KEEP.x+Math.sin(a)*r, z=KEEP.z-Math.cos(a)*r;
      let bad=LAYOUT.pads.some(p=>Math.hypot(p.x-x,p.z-z)<7.5); for(const pts of LAYOUT.lanes) for(let i=0;i<pts.length-1;i++) if(pointSegDist(x,z,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1])<6.5) bad=true;
      for(const k in LAYOUT.fences){ const f=LAYOUT.fences[k]; for(let i=0;i<f.length-1;i++) if(pointSegDist(x,z,f[i][0],f[i][1],f[i+1][0],f[i+1][1])<5) bad=true; }
      if(!bad) POND={x,z,r:(st.theme==='coast'?4.4:3.2)+R()*0.8,deep:PONDC[0],shal:PONDC[1]}; } }
    W.setupTerrain(LAYOUT,KEEP,si*7+MATCH%97,POND); W.shapeGround(gg,LROT); }
  const ground=new T.Mesh(gg,new T.MeshLambertMaterial({vertexColors:true,color:LANDMAP[1],map:tex(LANDMAP[0],14)})); ground.rotation.y=LROT; ground.receiveShadow=true; env.add(ground);
  { // a second, larger pass of the same painting breaks up any sense of repetition
    const big=new T.Mesh(W?new T.PlaneGeometry(240,240,TERRAIN_SEG[1],TERRAIN_SEG[1]):new T.PlaneGeometry(240,240),new T.MeshLambertMaterial({map:tex(LANDMAP[0],3.5),color:LANDMAP[1],transparent:true,opacity:0.45,depthWrite:false,polygonOffset:!!W,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));
    if(W){ big.geometry.rotateX(-Math.PI/2); big.rotation.y=LROT+Math.PI/4; W.shapeGround(big.geometry,LROT+Math.PI/4); } else { big.rotation.x=-Math.PI/2; big.rotation.z=LROT+Math.PI/4; } big.position.y=0.008; env.add(big);
    const detail=new T.Mesh(W?new T.PlaneGeometry(170,170,TERRAIN_SEG[2],TERRAIN_SEG[2]):new T.PlaneGeometry(170,170),new T.MeshLambertMaterial({map:tex({forest:'g_mist',ember:'g_volcano',temple:'g_grave',moon:'g_snow'}[st.theme]||('g_'+st.theme),26),transparent:true,opacity:0.28,depthWrite:false}));
    if(W){ detail.geometry.rotateX(-Math.PI/2); W.shapeGround(detail.geometry,0); detail.material.polygonOffset=true; detail.material.polygonOffsetFactor=-2; detail.material.polygonOffsetUnits=-4; } else detail.rotation.x=-Math.PI/2;
    detail.position.y=0.014; env.add(detail); }
  if(W&&POND){ const pm=W.pondMesh(POND); pm.position.y=-0.16; env.add(pm);
    const lily=new T.InstancedMesh(new T.CircleGeometry(0.32,10,0.4,Math.PI*1.8),new T.MeshLambertMaterial({color:0x5E9F46}),7);
    for(let i=0;i<7;i++){ const a=R()*Math.PI*2, r=R()*POND.r*0.7; _p.set(POND.x+Math.sin(a)*r,-0.13,POND.z+Math.cos(a)*r); _q.setFromEuler(_e.set(-Math.PI/2,0,R()*6)); _s.setScalar(0.7+R()*0.6); _m4.compose(_p,_q,_s); lily.setMatrixAt(i,_m4); } env.add(lily);
    const rk=W.instanced('p_rock',12); for(let i=0;i<12;i++){ const a=i/12*Math.PI*2+R()*0.3, r=POND.r*(1.02+R()*0.12), x=POND.x+Math.sin(a)*r, z=POND.z+Math.cos(a)*r;
      _p.set(x,TH(x,z)-0.12,z); _q.setFromAxisAngle(_Y,R()*6); _s.setScalar(0.45+R()*0.4); _m4.compose(_p,_q,_s); for(const m of rk) m.setMatrixAt(i,_m4); } env.add(...rk); }
  const pathTint={forest:0xD8CBA8,ember:0xC49878,temple:0xEFE4CC,moon:0xD6DEF2,sakura:0xFFFFFF,bamboo:0xE8DCC4,autumn:0xF4E0C0,snow:0xD9E6F2,volcano:0x9A7F72,swamp:0xB8A67E,grave:0xB0A6BA,storm:0xF0F2F8,mist:0xC6BE9A,coast:0xFFF4D8,cave:0xB6AEC4,eclipse:0x8C8092}[st.theme];
  const pathMat=new T.MeshLambertMaterial({color:pathTint,map:tex('g_path',1)});
  LAYOUT.lanes.forEach(pts=>{
    const curve=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p[0],0,p[1])));
    const N=90,w=1.25,pos=[],idx=[];
    for(let i=0;i<=N;i++){ const p=curve.getPoint(i/N), t=curve.getTangent(i/N), nx=-t.z, nz=t.x, ww=w*(1+0.12*Math.sin(i*0.7));
      pos.push(p.x+nx*ww,0.03,p.z+nz*ww, p.x-nx*ww,0.03,p.z-nz*ww); if(i<N){ const a=i*2; idx.push(a,a+1,a+2,a+1,a+3,a+2); } }
    const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); const uvs=[]; for(let q=0;q<pos.length;q+=3) uvs.push(pos[q]/3.2,pos[q+2]/3.2); g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2)); g.setIndex(idx); g.computeVertexNormals();
    if(g.attributes.normal.array[1]<0){ idx.reverse(); g.setIndex(idx); g.computeVertexNormals(); }
    const m=new T.Mesh(g,pathMat); m.receiveShadow=true; env.add(m);
  });
  const court=new T.Mesh(new T.CircleGeometry(6.6,40),new T.MeshLambertMaterial({color:pathTint,map:tex('g_path',5)})); court.rotation.x=-Math.PI/2; court.position.set(0,0.025,1.5); court.receiveShadow=true; env.add(court);

  const nearLane=(x,z,d)=>{ for(const pts of LAYOUT.lanes) for(let i=0;i<pts.length-1;i++) if(pointSegDist(x,z,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1])<d) return true; return false; };
  const nearPad=(x,z,d)=>LAYOUT.pads.some(p=>Math.hypot(p.x-x,p.z-z)<d);
  const nearFence=(x,z,d)=>Object.values(LAYOUT.fences).some(f=>{ for(let i=0;i<f.length-1;i++) if(pointSegDist(x,z,f[i][0],f[i][1],f[i+1][0],f[i+1][1])<d) return true; return false; });
  const wet=(x,z,m)=>!!(W&&W.inPond(x,z,m));
  const ok=(x,z,laneD=3.4)=>Math.hypot(x-KEEP.x,z-KEEP.z)>12&&!nearLane(x,z,laneD)&&!nearPad(x,z,5.6)&&!nearFence(x,z,2.8)&&!wet(x,z,2.6);

  // ground detail
  { const tuftCol=new T.Color(th.ground).offsetHSL(0,0.05,-0.08), flowerCols={forest:[0xFFFFFF,0xE8C86A],ember:[0xFF8A2A,0x6E3A2A],temple:[0xF6E8C8,0xE2B8C8],moon:[0xDCE6FF,0xFFFFFF],sakura:[0xF7B6D2,0xFFFFFF],bamboo:[0xFFF3A8,0xFFFFFF],autumn:[0xE8742B,0xF0B429],snow:[0xBFE3F5,0xFFFFFF],mist:[0xE8F5C8,0xFFFFFF],coast:[0xFFFFFF,0xBFF0FF],cave:[0xC58CFF,0x9FD8FF],eclipse:[0xFF6B6B,0x8C4A6E],volcano:[0xFF8A2A,0x3A2E2B],swamp:[0xF6A5C8,0xFFFFFF],grave:[0xC58CFF,0x8E84A6],storm:[0xFFF27A,0xFFFFFF]}[st.theme];
    const tufts=[], flowers=[], pebs=[]; let gd=0;
    while(tufts.length<180&&gd++<6000){ const x=-30+R()*64, z=-42+R()*66; if(Math.hypot(x-KEEP.x,z-KEEP.z)>8.5&&!nearLane(x,z,2.2)&&!nearPad(x,z,1.8)&&!wet(x,z,0.6)) tufts.push([x,z,0.6+R()*0.7,R()*6]); }
    gd=0; while(flowers.length<40&&gd++<3000){ const x=-28+R()*60, z=-40+R()*62; if(Math.hypot(x-KEEP.x,z-KEEP.z)>9&&!nearLane(x,z,2.4)&&!nearPad(x,z,2)&&!wet(x,z,0.6)) flowers.push([x,z,R()]); }
    LAYOUT.lanes.forEach(pts=>{ for(let i=0;i<pts.length-1;i++) for(let k=0;k<14;k++){ const t=R(), x=lerp(pts[i][0],pts[i+1][0],t), z=lerp(pts[i][1],pts[i+1][1],t), dx=pts[i+1][0]-pts[i][0], dz=pts[i+1][1]-pts[i][1], l=Math.hypot(dx,dz)||1, side=(R()<0.5?-1:1)*(1.8+R()*0.5);
      if(Math.hypot(x-KEEP.x,z-KEEP.z)>6) pebs.push([x-dz/l*side,z+dx/l*side,0.5+R()*0.6,R()*6]); } });
    const tg=new T.ConeGeometry(0.12,0.5,4); tg.translate(0,0.25,0);
    const tm=new T.InstancedMesh(mergeGeos([{geo:tg,pos:[0,0,0]},{geo:tg,pos:[0.12,0,0.05],rot:[0,0,-0.35]},{geo:tg,pos:[-0.1,0,-0.04],rot:[0,0,0.35]}]),toon(tuftCol.getHex()),tufts.length);
    tufts.forEach((t,i)=>{ _p.set(t[0],TH(t[0],t[1]),t[1]); _q.setFromAxisAngle(_Y,t[3]); _s.set(t[2],t[2],t[2]); _m4.compose(_p,_q,_s); tm.setMatrixAt(i,_m4); }); env.add(tm);
    const fm=new T.InstancedMesh(new T.IcosahedronGeometry(0.16,0),new T.MeshLambertMaterial({color:0xffffff}),flowers.length);
    flowers.forEach((f,i)=>{ _p.set(f[0],0.14+TH(f[0],f[1]),f[1]); _q.identity(); _s.set(1,0.7,1); _m4.compose(_p,_q,_s); fm.setMatrixAt(i,_m4); fm.setColorAt(i,C(flowerCols[f[2]<0.6?0:1])); }); env.add(fm);
    const pm=new T.InstancedMesh(new T.DodecahedronGeometry(0.22,0),phong(st.theme==='snow'?0x9AA7B4:st.theme==='volcano'?0x3A302D:0xA9A39A),pebs.length);
    pebs.forEach((p,i)=>{ _p.set(p[0],0.06+TH(p[0],p[1]),p[1]); _q.setFromAxisAngle(_Y,p[3]); _s.set(p[2],p[2]*0.55,p[2]); _m4.compose(_p,_q,_s); pm.setMatrixAt(i,_m4); }); pm.receiveShadow=true; env.add(pm); }
  { const sets={forest:['p_bush','p_rock','p_fountain','p_lantern'],ember:['p_rock','p_sign','p_cart','p_rock'],temple:['p_lantern','p_torii','p_fountain','p_sign'],moon:['p_rock','p_torii','p_lantern','p_rock'],sakura:['p_bush','p_lantern','p_torii','p_cart'],bamboo:['p_bush','p_fountain','p_lantern','p_sign'],autumn:['p_torii','p_lantern','p_rock','p_pampas'],
      snow:['p_rock','p_lantern','p_sign','p_pampas'],volcano:['p_rock','p_sign','p_cart','p_rock'],swamp:['p_fountain','p_pampas','p_bush','p_rock'],
      grave:['p_grave','p_lantern','p_grave','p_torii'],storm:['p_rock','p_torii','p_pampas','p_lantern'],mist:['p_torii','p_bush','p_rock','p_fountain'],
      coast:['p_rock','p_pampas','p_sign','p_cart'],cave:['p_rock','p_lantern','p_rock','p_sign'],eclipse:['p_rock','p_torii','p_sign','p_rock']}[st.theme]||['p_rock','p_bush','p_lantern','p_sign'];
    const H0={p_rock:1.9,p_bush:1.7,p_lantern:2.2,p_torii:3.6,p_fountain:1.8,p_sign:2.1,p_pampas:1.9,p_cart:1.8};
    const spots2=[]; let g2=0;
    while(spots2.length<26&&g2++<2500){ const a=R()*Math.PI*2, r=9+R()*22, x=KEEP.x+Math.sin(a)*r, z=KEEP.z-Math.cos(a)*r;
      if(!nearLane(x,z,2.8)&&!nearPad(x,z,5.6)&&!nearFence(x,z,2.6)&&Math.hypot(x-KEEP.x,z-KEEP.z)>11&&!wet(x,z,3)) spots2.push({x,z,k:sets[Math.floor(R()*sets.length)],s:0.85+R()*0.4,f:R()<0.5?-1:1}); }
    const byKind={}; spots2.forEach(o=>{ (byKind[o.k]=byKind[o.k]||[]).push(o); });
    for(const kind in byKind){ const list=byKind[kind], H=H0[kind]||2;
      if(W&&W.has(kind)){ if(kind==='p_torii') list.splice(2); const bp=hasBase(kind)&&baseInstanced(kind,list.length), ms=bp||W.instanced(kind,list.length), mh=bp?BS.tp[kind].userData.h:W.heightOf(kind);
        list.forEach((o,i)=>{ _p.set(o.x,TH(o.x,o.z),o.z); _q.setFromAxisAngle(_Y,kind==='p_torii'?YAW+(R()-0.5)*0.5:R()*6.28); _s.setScalar(o.s*H/mh*0.95); _m4.compose(_p,_q,_s); for(const m of ms) m.setMatrixAt(i,_m4); });
        env.add(...ms); continue; }
      const pm=new T.InstancedMesh(sprGeo,new T.MeshBasicMaterial({map:tex(kind),alphaTest:0.5,side:T.DoubleSide}),list.length);
      const sm=new T.InstancedMesh(blobGeo0,new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.2,depthWrite:false}),list.length);
      list.forEach((o,i)=>{ const hh=H*o.s, ww=hh*(SPR_AR[kind]||1);
        const ty=TH(o.x,o.z); _p.set(o.x,ty,o.z); _s.set(ww*o.f,hh,1); _m4.compose(_p,camBill,_s); pm.setMatrixAt(i,_m4);
        _p.set(o.x,0.03+ty,o.z); _q.identity(); _s.set(ww*0.55,1,ww*0.3); _m4.compose(_p,_q,_s); sm.setMatrixAt(i,_m4); });
      env.add(pm,sm); } }
  // painted cliffs
  { const ck={snow:'c_snow',storm:'c_snow',moon:'c_snow',volcano:'c_lava',eclipse:'c_lava',ember:'c_lava',cave:'c_lava'}[st.theme]||'c_rock';
    const tint={sakura:0xFFFFFF,bamboo:0xE8F2DC,autumn:0xF6E6C8,snow:0xFFFFFF,volcano:0xFFFFFF,swamp:0xE2ECD2,grave:0xD8D0E4,storm:0xE6EEF8,
      mist:0xDCE8D8,coast:0xF6ECD8,cave:0xCFC6DC,eclipse:0xD8C4CC,forest:0xDCE8D0,ember:0xF0C0A0,temple:0xF2ECDC,moon:0xE0E8FA}[st.theme]||0xFFFFFF;
    const cl=[]; for(let i=0;i<30;i++){ const a=(i/30)*Math.PI*2+R()*0.22, r=26+R()*14, x=KEEP.x+Math.sin(a)*r, z=KEEP.z-Math.cos(a)*r;
      if(nearLane(x,z,6)||nearPad(x,z,11)||Math.hypot(x-KEEP.x,z-KEEP.z)<24||(z>KEEP.z-6&&Math.hypot(x-KEEP.x,z-KEEP.z)<48)) continue; cl.push({x,z,s:0.85+R()*0.75,f:R()<0.5?-1:1}); }
    if(W){ const ms=W.instanced({snow:'rock_snow',storm:'rock_snow',moon:'rock_snow',volcano:'rock_lava',ember:'rock_lava',eclipse:'rock_ash',swamp:'rock_moss',mist:'rock_moss',forest:'rock_moss',bamboo:'rock_moss',coast:'rock_sand',cave:'rock_dark',grave:'rock_dark'}[st.theme]||'rockout',cl.length);
      cl.forEach((c,i)=>{ _p.set(c.x,TH(c.x,c.z)-0.5,c.z); _q.setFromAxisAngle(_Y,R()*6.28); const k=1.6+c.s*1.9; _s.set(k*(0.9+R()*0.3),k*(0.7+R()*0.5),k); _m4.compose(_p,_q,_s); for(const m of ms) m.setMatrixAt(i,_m4); });
      for(const m of ms) env.add(m); }
    else { const H=9.5;
    const cm=new T.InstancedMesh(sprGeo,new T.MeshBasicMaterial({map:tex(ck),alphaTest:0.5,side:T.DoubleSide,color:tint}),cl.length);
    const csh=new T.InstancedMesh(blobGeo0,new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.22,depthWrite:false}),cl.length);
    cl.forEach((c,i)=>{ const hh=H*c.s, ww=hh*(SPR_AR[ck]||1);
      _p.set(c.x,0,c.z); _s.set(ww*c.f,hh,1); _m4.compose(_p,camBill,_s); cm.setMatrixAt(i,_m4);
      _p.set(c.x,0.04,c.z); _q.identity(); _s.set(ww*0.6,1,ww*0.3); _m4.compose(_p,_q,_s); csh.setMatrixAt(i,_m4); });
    env.add(cm,csh); } }

  // trees by theme
  const spots=[]; let guard=0;
  while(spots.length<90&&guard++<4000){ const x=-36+R()*76, z=-50+R()*84; if(ok(x,z)) spots.push({x,z,s:0.8+R()*0.5,r:R()*6}); }
  const inst=(geo,mat,list,fn)=>{ const m=new T.InstancedMesh(geo,mat,list.length); list.forEach((t,i)=>{ fn(t); _m4.compose(_p,_q,_s); m.setMatrixAt(i,_m4); }); m.castShadow=true; env.add(m); return m; };
  const trunk=(col,h=0.9)=>inst(new T.CylinderGeometry(0.18,0.24,h,6),toon(col),spots,t=>{ _p.set(t.x,h/2*t.s,t.z); _q.setFromAxisAngle(_Y,t.r); _s.set(t.s,t.s,t.s); });
  { const tk={cedar:'t_cedar',ashtree:'t_ashtree',crystal:'t_crystal',sakura:'t_sakura',bamboo:'t_bamboo',maple:'t_maple',snowpine:'t_snowpine',dead:'t_dead',willow:'t_willow',spooky:'t_spooky',stormpine:'t_storm',cedar:'t_cedar',coastpine:'t_coastpine',crystal:'t_crystal',ashtree:'t_ashtree'}[th.tree], th0={t_cedar:5.4,t_coastpine:4.4,t_crystal:3.4,t_ashtree:4.6,t_willow:5.0,t_spooky:4.6,t_storm:5.0,t_sakura:4.2,t_bamboo:5.6,t_maple:4.4,t_snowpine:5.0,t_dead:4.2}[tk];
    const T3={sakura:'t_sakura',bamboo:'t_bamboo',maple:'t_maple',snowpine:'t_snowpine',dead:'t_dead',willow:'t_willow',spooky:'t_spooky',stormpine:'t_stormpine',cedar:'t_cedar',coastpine:'t_coastpine',crystal:'t_crystal',ashtree:'t_ashtree'};
    const SECOND={sakura:'t_pine',maple:'t_cedar',willow:'t_bamboo',cedar:'t_pine',bamboo:'t_cedar',spooky:'t_dead',crystal:'t_crystal',snowpine:'t_snowpine',coastpine:'t_coastpine',stormpine:'t_snowpine',dead:'t_ashtree',ashtree:'t_dead'};
    const t3=T3[th.tree];
    if(W&&t3){ const sec=SECOND[th.tree]||t3, main=spots.filter((t,i)=>i%5!==4), alt=spots.filter((t,i)=>i%5===4);
      /* v83: trees near the battlefield keep their ink outline; trees out at the map edge drop it (about 300
         triangles saved per tree, and at that distance the outline was barely a pixel anyway) */
      TREEG.length=0;
      const nearK=t=>Math.hypot(t.x-KEEP.x,t.z-KEEP.z)<TREE_OUTLINE_R, groups=[];
      for(const [kind,list] of [[t3,main],[sec,alt]]){ groups.push([kind,list.filter(nearK),true],[kind,list.filter(t=>!nearK(t)),false]); }
      for(const [kind,list,ol] of groups){ if(!list.length) continue; const ms=W.instanced(kind,list.length,ol?null:{outline:false}), mh=W.heightOf(kind), kh=kind==='t_crystal'?3.4:kind==='t_bamboo'?5.6:kind==='t_cedar'?5.6:th0;
        const tg={ms,mats:[],xs:[],ys:[],zs:[],hh:kh*1.1,sig:-1}; TREEG.push(tg);
        list.forEach((t,i)=>{ _p.set(t.x,TH(t.x,t.z)-0.05,t.z); _q.setFromAxisAngle(_Y,t.r); _s.setScalar(t.s*kh/mh); _m4.compose(_p,_q,_s); for(const m of ms) m.setMatrixAt(i,_m4); tg.mats.push(_m4.clone()); tg.xs.push(t.x); tg.ys.push(_p.y); tg.zs.push(t.z); tg.hh=Math.max(tg.hh,kh*1.1*t.s); });
        env.add(...ms); }
      /* drifting air: petals, leaves, snow, embers, ash, wisps, fireflies, crystal sparkles */
      const AIRK={sakura:'petal',autumn:'leaf',bamboo:'greenleaf',snow:'snow',storm:'storm',volcano:'ember',ember:'ember',eclipse:'ash',grave:'wisp',swamp:'firefly',mist:'firefly',forest:'firefly',cave:'sparkle',moon:'sparkle',temple:'gold',coast:null}[st.theme];
      if(AIRK){ const pt=W.petals(AIRK==='storm'?320:AIRK==='firefly'||AIRK==='wisp'||AIRK==='sparkle'?90:200,64,{x:KEEP.x,z:KEEP.z+4},AIRK); env.add(pt); W.addTicker(pt.userData.tick); }
      if(st.theme==='volcano'||st.theme==='ember'||st.theme==='eclipse'){ const lava=[]; let gl=0; while(lava.length<7&&gl++<600){ const x=-30+R()*60, z=-44+R()*70; if(ok(x,z,4.5)) lava.push({x,z,s:1+R()*1.4}); }
        const lm=W.instanced('p_lavapool',lava.length); lava.forEach((l,i)=>{ _p.set(l.x,TH(l.x,l.z)-0.02,l.z); _q.setFromAxisAngle(_Y,R()*6); _s.set(l.s,1,l.s); _m4.compose(_p,_q,_s); for(const m of lm) m.setMatrixAt(i,_m4); }); env.add(...lm); } }
    else { const tm=new T.InstancedMesh(sprGeo,sprMat(tk),spots.length), bm=new T.InstancedMesh(blobGeo,new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.22,depthWrite:false}),spots.length);
    spots.forEach((t,i)=>{ const H=th0*t.s, Wd=H*(SPR_AR[tk]||1), fl=R()<0.5?-1:1, ty=TH(t.x,t.z); _p.set(t.x,ty,t.z); _s.set(Wd*fl,H,1); _m4.compose(_p,camBill,_s); tm.setMatrixAt(i,_m4);
      _p.set(t.x,0.03+ty,t.z); _q.identity(); _s.set(Wd*0.7,1,Wd*0.45); _m4.compose(_p,_q,_s); bm.setMatrixAt(i,_m4); });
    env.add(tm,bm); }
    if(th.tree==='dead'&&!W){ const lava=[]; let gl=0; while(lava.length<9&&gl++<600){ const x=-30+R()*60, z=-44+R()*70; if(ok(x,z,4.5)) lava.push({x,z,s:1+R()*1.8}); }
      const lm=new T.InstancedMesh(new T.CircleGeometry(1,10),new T.MeshBasicMaterial({color:0xFF6A1A}),lava.length);
      lava.forEach((l,i)=>{ _p.set(l.x,0.04,l.z); _q.setFromEuler(_e.set(-Math.PI/2,0,0)); _s.set(l.s,l.s,1); _m4.compose(_p,_q,_s); lm.setMatrixAt(i,_m4); }); env.add(lm); } }
  // torii gates on lanes (shrine theme) and stone lanterns
  if(st.theme==='autumn'||st.theme==='sakura'){
    LAYOUT.lanes.forEach(pts=>{ const p=pts[1], q=pts[2], a=Math.atan2(q[0]-p[0],q[1]-p[1]); const g=new T.Group(); g.position.set(lerp(p[0],q[0],0.5),0,lerp(p[1],q[1],0.5)); g.rotation.y=a;
      const red=toon(0xD8342C), blk=toon(0x22202A);
      g.add(mk(new T.CylinderGeometry(0.18,0.2,3.2,8),red,-1.9,1.6,0), mk(new T.CylinderGeometry(0.18,0.2,3.2,8),red,1.9,1.6,0));
      g.add(mk(new T.BoxGeometry(5.2,0.3,0.4),blk,0,3.3,0), mk(new T.BoxGeometry(4.4,0.22,0.3),red,0,2.7,0)); env.add(g); });
  }
  for(const [lx,lz] of [[-7.5,-4],[7.5,-4],[-7,7],[7,7.5]]){ if(nearLane(lx,lz,1.8)||nearPad(lx,lz,2.4)) continue; const g=new T.Group(); g.position.set(lx,0,lz); { const lm=hasBase('p_lantern')&&baseModel('p_lantern'); if(lm){ lm.rotation.y=YAW; g.add(lm); env.add(g); continue; } } const stone=toon(st.theme==='volcano'?0x5A5250:0xB9B3A6);
    g.add(mk(new T.CylinderGeometry(0.25,0.35,0.6,6),stone,0,0.3,0), mk(new T.BoxGeometry(0.55,0.4,0.55),toon(0xFFE9A8,{emissive:0x5a3a00}),0,0.8,0), mk(new T.ConeGeometry(0.55,0.35,4),stone,0,1.18,0)); env.add(g); }

  // castle keep
  const keep=new T.Group(); keep.position.set(KEEP.x,0,KEEP.z);
  if(hasBase('castle')){ const cm=!BS.tp.castle&&W&&W.has('castle')?W.model('castle'):null; if(cm) keep.add(cm); useBase(keep,'castle',[cm]); env.add(keep); env.userData.keep=keep; return; }
  if(W&&W.has('castle')){ const cm=W.model('castle'); keep.add(cm); keep.userData.model3d=cm; env.add(keep); env.userData.keep=keep; return; }
  { const H=7.6, W=H*(SPR_AR.b_castle||1);
    const cm=new T.Mesh(sprGeo,new T.MeshBasicMaterial({map:tex('b_castle'),alphaTest:0.5,side:T.DoubleSide}));
    cm.scale.set(W,H,1); cm.quaternion.copy(camBill); cm.renderOrder=1; keep.add(cm);
    const cs=new T.Mesh(blobGeo0,new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.26,depthWrite:false}));
    cs.position.y=0.05; cs.scale.set(W*0.62,1,W*0.3); keep.add(cs);
    env.add(keep); env.userData.keep=keep; return; }
  const stoneB=part(keep,new T.CylinderGeometry(2.3,2.8,1.2,4),0x8E8A84,[0,0.6,0],[0,Math.PI/4,0],null,0);
  part(keep,new T.BoxGeometry(3.2,1.3,3.2),0xF4F1EA,[0,1.85,0],null,null,1.03);
  const r1=part(keep,new T.ConeGeometry(3.1,1.0,4),0x2F5D62,[0,3.0,0],[0,Math.PI/4,0],null,1.03);
  part(keep,new T.BoxGeometry(2.0,1.0,2.0),0xF4F1EA,[0,3.9,0],null,null,1.04);
  part(keep,new T.ConeGeometry(2.0,1.2,4),0x2F5D62,[0,5.0,0],[0,Math.PI/4,0],null,1.04);
  part(keep,new T.ConeGeometry(0.15,0.5,6),0xF5C542,[0,5.8,0],null,null,0);
  part(keep,new T.BoxGeometry(0.8,1.0,0.08),0x3F2A1C,[0,1.7,1.62],null,null,0);
  const pole=part(keep,new T.CylinderGeometry(0.05,0.05,3.2,6),0x3F2A1C,[2.0,1.6,1.6],null,null,0);
  const flag=part(keep,new T.BoxGeometry(0.06,1.6,0.7),0xD8342C,[2.0,2.3,1.95],null,null,0);
  keep.userData.flag=flag; env.add(keep); env.userData.keep=keep;
}

/* ================================================================ layout generator */
function genLayout(si){
  const st=STAGES[si], R=rng(77+si*13);
  const FEAT=stageFeat(si), hasSq=c=>SAVE.units.includes(c)||FEAT.includes(c);
  const lanes=st.lanes.map(a0=>{ const a=a0*Math.PI/180, pts=[];
    [52,38,26,16,8,2.8].forEach((r,i)=>{ const wig=(i===0||i===5)?0:(i%2?1:-1)*(0.05+R()*0.09); pts.push(polar(a+wig,r)); }); return pts; });
  const fences={}, pads=[];
  const bd=Math.max(0.5,1-0.04*PK('build')), costScale=(1+0.15*si)*(si>=8?0.7:1)*bd, ingScale=(si>=8?0.7:1)*bd;
  const BC=(window.G&&G.mods&&G.mods.buildCost)||1;
  const P=(id,kind,cost,x,z,extra={})=>{ const p=Object.assign({id,kind,cost:extra.cur==='ingot'?Math.max(1,Math.round(cost*ingScale*BC)):Math.max(1,Math.round(cost*costScale*BC)),cur:'gold',x,z,req:[]},extra); pads.push(p); return p; };
  const laneCross=(pts,r)=>{ for(let i=0;i<pts.length-1;i++){ const a=pts[i],b=pts[i+1], da=Math.hypot(a[0]-KEEP.x,a[1]-KEEP.z), db=Math.hypot(b[0]-KEEP.x,b[1]-KEEP.z);
    if(da>=r&&db<r){ const t=(da-r)/(da-db); return [lerp(a[0],b[0],t),lerp(a[1],b[1],t)]; } } return pts[pts.length-2]; };
  const nearLane=(x,z,d)=>{ for(const pts of lanes) for(let i=0;i<pts.length-1;i++) if(pointSegDist(x,z,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1])<d) return true; return false; };
  const nearFence=(x,z,d)=>Object.values(fences).some(f=>{ for(let i=0;i<f.length-1;i++) if(pointSegDist(x,z,f[i][0],f[i][1],f[i+1][0],f[i+1][1])<d) return true; return false; });
  const okPad=(x,z,padD=3.3,laneD=2.0)=>Math.hypot(x-KEEP.x,z-KEEP.z)>=4.8 && Math.hypot(x-KEEP.x,z-KEEP.z)<=23.5 && Math.hypot(x,z-6)>1.8 &&
    !pads.some(p=>Math.hypot(p.x-x,p.z-z)<padD) && !nearLane(x,z,laneD) && !nearFence(x,z,1.6);
  const crossA=lanes.map(pts=>{ const c=laneCross(pts,12.5); return angOf(c[0],c[1]); });
  lanes.forEach((pts,i)=>{ const ca=crossA[i], f=[]; for(let k=-2;k<=2;k++) f.push(polar(ca+k*0.17,12.5+(k%2?0.3:0))); fences[i]=f; });
  // lane order for towers: outer lanes first
  const order=[]; let lo=0, hi=lanes.length-1; while(lo<=hi){ order.push(lo); if(hi!==lo) order.push(hi); lo++; hi--; }
  P('range1','acad_ground',0,0,0);
  /* back camp: everything that trains troops sits south of the keep, behind the castle and inside the gates */
  const inCamp=(x,z)=>{ const d=Math.hypot(x-KEEP.x,z-KEEP.z); if(z<KEEP.z+2.4||d>23.5||Math.abs(x)>17) return false;
    return d<=11.2||Math.abs(angOf(x,z))>=2.25; };
  const camp=[]; for(let z=KEEP.z+3;z<=KEEP.z+23.5;z+=1.0) for(let x=-17;x<=17;x+=1.0) if(inCamp(x,z)) camp.push([x,z]);
  camp.sort((a,b)=>Math.hypot(a[0],a[1]-(KEEP.z+8))-Math.hypot(b[0],b[1]-(KEEP.z+8)));
  const place=(p)=>{ for(const pd of [3.0,2.8,2.6]) for(const s of camp){ if(okPad(s[0],s[1],pd,1.6)){ p.x=s[0]; p.z=s[1]; return true; } }
    for(let k=0;k<400;k++){ const x=rand(-14,14), z=rand(KEEP.z+3,KEEP.z+21); if(inCamp(x,z)&&okPad(x,z,2.6,1.2)){ p.x=x; p.z=z; return true; } } return false; };
  pads.pop(); const range1=P('range1','acad_ground',0,0,0); place(range1);
  const towers=[];
  /* v86 even towers: pick, for every lane, whether its tower sits just left or just right of the lane so the gaps between neighbouring
     towers are as even as possible. The old fixed +/-0.5 rad offsets stacked towers together in the middle and left a 116 degree gap
     (top left of the camp on the 7-lane stages) with none. */
  let towerSide=0; { const nl=lanes.length, MAG=0.3; let best=-1e9; for(let m=0;m<(1<<nl);m++){ const as=[]; for(let i=0;i<nl;i++) as.push(crossA[i]+(((m>>i)&1)?1:-1)*MAG); as.sort((a,b)=>a-b);
      let mn=1e9, mx=0; for(let i=1;i<nl;i++){ const g=as[i]-as[i-1]; mn=Math.min(mn,g); mx=Math.max(mx,g); } if(nl<2){ mn=0; }
      const sc=mn-mx*0.5-Math.abs(as[0]+as[nl-1])*0.02; if(sc>best){ best=sc; towerSide=m; } } }
  const ctJobs=[];   /* bomb-tower pads are placed after every watchtower, so they can never push a watchtower out of its best spot */
  order.forEach((li,k)=>{
    const ca=crossA[li]; let spot=null; const sd=((towerSide>>li)&1)?1:-1;
    /* v86: first try the side that keeps the towers evenly spread round the keep (a quarter-turn offset never reaches the next lane) */
    { const cand=[]; for(const mag of [0.22,0.26,0.3,0.34,0.38,0.42,0.47,0.52,0.58]) for(const sg of [sd,-sd]) for(const r of [9.5,10.4,9.0,11.0,11.8]) cand.push([sg*mag,r,Math.abs(sg*mag-sd*0.3)*(sg===sd?1:2)+Math.abs(r-10)*0.03]);
      cand.sort((a,b)=>a[2]-b[2]);
      for(const [da,r] of cand){ const [x,z]=polar(ca+da,r); if(okPad(x,z,5.2,2.1)){ spot=[x,z,ca+da,da>0?1:-1]; break; } } }
    if(!spot) for(const [da,r] of [[0.5,9.5],[-0.5,9.5],[0.68,10.4],[-0.68,10.4],[0.5,11.6],[-0.5,11.6],[0.9,9.2],[-0.9,9.2],[0.34,12.4],[-0.34,12.4]]){ const [x,z]=polar(ca+da,r); if(okPad(x,z,5.2,2.2)){ spot=[x,z,ca+da,da>0?1:-1]; break; } }
    if(!spot){ const [x,z]=polar(ca+0.5,9.5); spot=[x,z,ca+0.5,1]; }
    const req = k<2?['range1']:['tower_'+order[k-2]];
    const t=P('tower_'+li,'tower',12,spot[0],spot[1],{req, lane:li, ang:spot[2]}); towers.push(t);
    ctJobs.push(()=>{
    let cspot=null;   /* bomb tower: every lane gets one; relax the spacing step by step until a spot is found */
    const ctry=[[-spot[3]*0.55,10.8],[spot[3]*0.95,9.0],[-spot[3]*0.95,9.0],[spot[3]*0.55,12.0],[-spot[3]*0.55,12.0],[0,13.4],[spot[3]*0.3,14.4],[-spot[3]*0.3,14.4],[0,15.6]];
    for(const [pc,rc] of [[5.0,2.2],[4.2,1.8],[3.5,1.4],[2.9,1.0],[2.5,0.7]]){
      for(const [da,r] of ctry){ const [x2,z2]=polar(ca+da,r); if(okPad(x2,z2,pc,rc)){ cspot=[x2,z2]; break; } }
      for(let a=0;a<18&&!cspot;a++) for(const rr of [3.4,4.2,5.0,5.8]){ const x2=spot[0]+Math.sin(a/18*6.283)*rr, z2=spot[1]+Math.cos(a/18*6.283)*rr;
        if(Math.hypot(x2-KEEP.x,z2-KEEP.z)>6&&okPad(x2,z2,pc,rc)){ cspot=[x2,z2]; break; } }
      if(cspot) break; }
    if(cspot){ const c=P('ctower_'+li,'ctower',13,cspot[0],cspot[1],{req:['tower_'+li], lane:li}); towers.push(c); }
    });
  });
  ctJobs.forEach(f=>f());
  lanes.forEach((pts,i)=>{ const [x,z]=polar(crossA[i],9.6); P('fence_'+i,'fence',17,x,z,{req:['tower_'+i], fence:i}); });
  const basePad=(id,kind,cost,req,extra={})=>{ const p=P(id,kind,cost,0,0,Object.assign({req},extra)); if(!place(p)) pads.splice(pads.indexOf(p),1); return p; };
  if(ACAD.acad_heavy.order.some(hasSq)) basePad('acad_heavy','acad_heavy',30,['range1']);
  if(ACAD.acad_mage.order.some(hasSq)) basePad('acad_mage','acad_mage',30,['range1']);
  basePad('mine','mine',25,['range1']);
  basePad('banner1','banner',20,['range1']);
  basePad('armory','armory',30,['mine']);
  basePad('forge','forge',45,['mine']);
  if(si>=2) basePad('banner2','banner',40,['forge']);
  // level-2 and tower upgrade pads near their parent
  const near=(parent,id,kind,cost,req,extra)=>{ if(!parent||pads.indexOf(parent)<0) return;
    const spots=[[0,2.7],[2.7,0.8],[-2.7,0.8],[0,-2.7],[2.4,2.4],[-2.4,2.4]];
    for(const r of [3.2,3.9,4.7,5.6,6.6,7.6,8.8]) for(let a=0;a<16;a++) spots.push([Math.sin(a/16*6.283)*r,Math.cos(a/16*6.283)*r]);
    /* try generous spacing first, then tighter spacing, so no tower is ever left without an upgrade */
    for(const [pc,rc] of [[2.6,1.6],[2.3,1.2],[2.05,0.8],[1.9,0.3]])
      for(const [dx,dz] of spots){ const x=parent.x+dx, z=parent.z+dz; if(Math.hypot(x-KEEP.x,z-KEEP.z)<4.2) continue;
        if(!/tower|fence/.test(parent.kind)&&!inCamp(x,z)) continue;
        if(okPad(x,z,pc,rc)){ P(id,kind,cost,x,z,Object.assign({req,cur:'ingot'},extra)); return; } }
    if(!/tower|fence/.test(parent.kind)){   /* camp is crowded: take the nearest free camp slot instead */
      const c2=camp.slice().sort((a,b)=>Math.hypot(a[0]-parent.x,a[1]-parent.z)-Math.hypot(b[0]-parent.x,b[1]-parent.z));
      for(const pd of [2.6,2.3,2.0]) for(const [x,z] of c2) if(okPad(x,z,pd,1.0)){ P(id,kind,cost,x,z,Object.assign({req,cur:'ingot'},extra)); return; } } };
  towers.forEach(t=>near(t,'tup_'+t.id,'tup',5,[t.id,'forge'],{target:t.id}));
  pads.filter(q=>q.kind==='fence').forEach(fp=>near(fp,'fup_'+fp.id,'fup',6,[fp.id,'forge'],{target:fp.fence}));
  [['range1','aup_ground','acad_ground'],['acad_heavy','aup_heavy','acad_heavy'],['acad_mage','aup_mage','acad_mage']].forEach(([a,b,k])=>{ const par=pads.find(p=>p.id===a); near(par,b,'aup',ACAD[k].cost,[a],{target:a,cur:'gold'}); });
  return v65Layout(si,{lanes, fences, pads});
}

/* ================================================================ v65 · stage identity
   F1  every new barracks brings the command points it needs, and a blocked squad says so
   F2  two featured trial troops per stage, pre-built and free for that stage
   F3  an authored rule per stage (from stage 6)
   F7  one signature wave per stage, and mini-bosses drawn from earlier stage bosses */
const UNIT_MAX=60;
const TRIAL_ORDER=['onmyoji','yari','ninja','teppo','oniw','miko','tanuki','sohei','kabuki','falcon','sumo','kusari','komainu','naginata','tate','foxmage','shugen','kunoichi','taiko'];
const padKindOf=c=>({onmyoji:'shrine',ninja:'ninja',oniw:'onipit'})[c]||(c+'pit');
function stageFeat(si){ if(si<1) return []; const n=TRIAL_ORDER.length; return [TRIAL_ORDER[(si*2-2)%n],TRIAL_ORDER[(si*2-1)%n]]; }
const RULES={
  fog:    {name:'Night Fog',    icon:'🌫️', desc:'Towers see 35% less in the dark. Towers near your hero see clearly.'},
  swarm:  {name:'Swarm',        icon:'🐜', desc:'Twice as many foes, each with half the health.'},
  drought:{name:'Gold Drought', icon:'🏜️', desc:'No gold mine on this map. Every defeated foe drops double gold.'},
  sky:    {name:'Sky Raid',     icon:'🦅', desc:'Every other wave is flying raiders only.'},
  rams:   {name:'Siege Rams',   icon:'🐏', desc:'Armoured rams join every third wave. Palisades start 50% tougher.'},
  fort:   {name:'Old Fort',     icon:'🏯', desc:'Every watchtower stands ready from the start.'}};
const RULE_ORDER=['fog','swarm','drought','sky','rams','fort'];
const stageRule=si=>si>=5?RULE_ORDER[(si-5)%RULE_ORDER.length]:null;
const _allLanes=nL=>[...Array(nL).keys()];
const SIGS=[
  {id:'warband',name:'Oni Warband',  icon:'👹',from:2, desc:'Oni warriors charge down every lane at once.',  make:(nL,si)=>_allLanes(nL).map(li=>['oni',li,2+Math.floor(si/12),1.1])},
  {id:'sappers',name:'Sapper Rush',  icon:'💣',from:5, desc:'Bomb carriers sprint for your walls on the outer lanes.', make:(nL,si)=>[0,nL-1].map(li=>['esapper',li,3+Math.floor(si/14),0.5])},
  {id:'twins',  name:'Twin Brutes',  icon:'🪓',from:6, desc:'Two brutes arrive together from opposite sides.', make:(nL,si)=>[['mini:brute',0,1,0],['mini:brute',nL-1,1,0]]},
  {id:'storm',  name:'Sky Storm',    icon:'🌪️',from:8, desc:'A flock of flying raiders crosses every lane.',  make:(nL,si)=>_allLanes(nL).map(li=>['eflier',li,3+Math.floor(si/14),0.6])},
  {id:'tunnel', name:'Tunnel Ambush',icon:'🕳️',from:12,desc:'Diggers surface along every other lane.',       make:(nL,si)=>_allLanes(nL).filter(li=>li%2===0).map(li=>['etunnel',li,3,0.9])},
  {id:'shields',name:'Shield Wall',  icon:'🛡️',from:16,desc:'A shield line with spears behind marches up the middle.', make:(nL,si)=>{ const m=Math.floor(nL/2); return [['eshield',m,2,2.2],['espear',m,6,0.7]]; }},
  {id:'ronin',  name:'Ronin Duel',   icon:'⚔️',from:50,desc:'Masterless swordsmen dash in on every lane.',    make:(nL,si)=>_allLanes(nL).map(li=>['eronin',li,2,0.9])}];
function stageSig(si){ if(si<2) return null; const el=SIGS.filter(s=>si>=s.from); if(!el.length) return null;
  const fresh=el.filter(s=>si-s.from<3); if(fresh.length) return fresh[si%fresh.length];   /* a newly unlocked signature wave debuts right away */
  return el[(si*5+Math.floor(si/7))%el.length]; }
const sigWave=si=>{ const s=STAGES[si], n=s.waves, b=si<5?n:(s.baseWaves||n); return Math.min(n-2,Math.floor(b*0.6)); };
function miniType(si,w){ if(si<3) return 'boss:brute';
  const pool=[], add=j=>{ const b=STAGES[j].boss; if(BOSSES[b]&&!BOSSES[b].super&&ART[b]&&b!==STAGES[si].boss&&b!==STAGES[si].boss2&&!pool.includes(b)) pool.push(b); };
  for(let j=Math.max(0,si-14);j<si;j++) add(j); if(!pool.length) for(let j=0;j<si;j++) add(j);
  return pool.length?'mini:'+pool[(si*7+w)%pool.length]:'boss:brute'; }
function applyStageWaves(si,W){
  const nL=STAGES[si].lanes.length, rule=stageRule(si), boss=g=>/^(boss|mini|div):/.test(g[0]);
  W.forEach((wv,w)=>{
    if(rule==='swarm') wv.g.forEach(g=>{ if(!boss(g)){ g[2]=Math.max(2,Math.round(g[2]*2)); g[3]=g[3]*0.6; } });
    if(rule==='sky'&&w%2===1) wv.g.forEach(g=>{ if(!boss(g)) g[0]='eflier'; });
    if(rule==='rams'&&w%3===2) for(let li=0;li<nL;li+=2) wv.g.push(['eshield',li,1,2.5]); });
  const S=stageSig(si); if(S){ const w=sigWave(si); W[w].g.push(...S.make(nL,si)); W[w].sig=S; }
  return W; }
function v65Layout(si,L){ const rule=stageRule(si), FEAT=stageFeat(si);
  for(const p of L.pads) if(ACAD[p.kind]&&FEAT.some(c=>ACAD[p.kind].order.includes(c))) p.trial=true;
  const drop=new Set(); if(rule==='drought') drop.add('mine'); L.pads.forEach(p=>{ if(p.kind==='ctower') drop.add(p.id); });
  if(drop.size){ let pads=L.pads.filter(p=>!drop.has(p.id));
    pads.forEach(p=>{ if(p.req.includes('mine')) p.req=p.req.map(r=>r==='mine'?'range1':r); });
    pads=pads.filter(p=>!p.req.some(r=>drop.has(r))); L.pads=pads; }
  return L; }
const fogMul=a=>(G&&G.rule==='fog'&&Math.hypot(a.x-G.hero.x,a.z-G.hero.z)>9)?0.65:1;
function sigAnnounce(S){ toast(`${S.icon} Signature wave: ${S.name}!`,2.8); sfx('warn'); flashRing(0xFF5A3A); G.shake=Math.max(G.shake,0.35); }
function stageBriefHtml(si){ const r=stageRule(si), S=stageSig(si), F=stageFeat(si), BT=TRAITS[traitOf(STAGES[si].boss)];
  const R=r?RULES[r]:null, own=SAVE.units||[];
  return `<div class="loadsec"><h4>This stage</h4><div class="v65row">`+
    (BT?`<div class="v65card"><b>${BT.ic} Boss trait: ${BT.n}</b>${BT.tip} Bosses now fight in 3 phases and carry a guard: break it to stun them.</div>`:'')+
    (R?`<div class="v65card"><b>${R.icon} ${R.name}</b>${R.desc}</div>`:'')+
    (S?`<div class="v65card"><b>${S.icon} ${S.name}</b>Signature wave ${sigWave(si)+1}: ${S.desc}</div>`:'')+
    (F.length?`<div class="v65card"><b>🎖️ Trial troops</b><span class="v65imgs">${F.map(c=>`<span class="v65u"><img src="${ART[UNIT_SPR[c]]||''}" alt=""><i>${RECRUITS[c].name}</i></span>`).join('')}</span>Pre-built and free this stage.${F.some(c=>!own.includes(c))?' Win to get 30% off them in Recruits.':''}</div>`:'')+
    `</div></div>`; }
function stageStartV65(si){
  G.rule=stageRule(si); G.feat=stageFeat(si); G.acad={}; G.v2Q=[]; G.v2Burn=[]; G.sqWarnT=0; G.sqToldT=-99; G.tierT=0;
  if(G.rule==='drought') G.mods.kill=(G.mods.kill||1)*2;
  if(G.rule==='rams') for(const k in G.fences){ const f=G.fences[k]; f.max=Math.round(f.max*1.5); if(f.built) f.hp=f.max; }
  const pre=p=>{ p.done=true; p.active=false; p.g.visible=false; p.el.style.display='none'; buildStructure(p); };
  G.pads.filter(p=>p.trial&&!p.done).forEach(pre);
  for(const id in G.acad){ const A=G.acad[id]; let n=0; while(G.feat.some(c=>ACAD[A.kind].order.includes(c)&&acadAvail(A.kind).includes(c)&&!A.types.includes(c))&&n++<4) acadLevelUp(id); }
  if(G.rule==='fort') G.pads.filter(p=>p.kind==='tower'&&!p.done).forEach(pre);
  { let fg=$('v65fog'); if(!fg){ fg=document.createElement('div'); fg.id='v65fog'; document.body.appendChild(fg); } fg.classList.toggle('on',G.rule==='fog'); }
  /* stage brief: the rule and the trial troops, shown for six seconds, then a chip under the wave panel */
  const R=G.rule?RULES[G.rule]:null, hud=$('hud'); let el=$('v65brief');
  if(!el&&hud){ el=document.createElement('div'); el.id='v65brief'; hud.appendChild(el); }
  let chip=$('v65chip'); if(!chip&&$('wave')){ chip=document.createElement('small'); chip.id='v65chip'; $('wave').appendChild(chip); }
  if(chip) chip.textContent=R?`${R.icon} ${R.name}`:'';
  if(el){ const F=G.feat;
    el.innerHTML=(R?`<b>${R.icon} ${R.name}</b><div>${R.desc}</div>`:'')+(F.length?`<div class="tr">${F.map(c=>`<img src="${ART[UNIT_SPR[c]]||''}" alt="">`).join('')}<span>Trial troops: ${F.map(c=>RECRUITS[c].name).join(' and ')} fight for you this stage</span></div>`:'');
    el.classList.remove('show'); clearTimeout(el._t); clearTimeout(el._t0);
    if(el.innerHTML) el._t0=setTimeout(()=>{ el.classList.add('show'); el._t=setTimeout(()=>el.classList.remove('show'),6500); },2500); }
}
function v65Win(){ SAVE.trialDisc=SAVE.trialDisc||{}; for(const c of (G.feat||[])) if(!(SAVE.units||[]).includes(c)) SAVE.trialDisc[c]=1; }
function unitDeal(id,d){ return (SAVE.trialDisc&&SAVE.trialDisc[id]&&!d.starter)?Object.assign({},d,{price:Math.round(d.price*0.7),jade:Math.round((d.jade||0)*0.7),deal:true}):d; }
const v2Later=(t,f)=>{ if(G&&G.v2Q) G.v2Q.push({t,f}); };
function v65Tick(dt){
  if(G.v2Q&&G.v2Q.length){ for(const q of G.v2Q){ q.t-=dt; if(q.t<=0&&!q.done){ q.done=true; try{ q.f(); }catch(err){} } } G.v2Q=G.v2Q.filter(q=>!q.done); }
  if(G.v2Burn&&G.v2Burn.length){ for(const b of G.v2Burn){ b.t-=dt; b.k=(b.k||0)-dt;
      if(b.k<=0){ b.k=0.16; const a=Math.random()*6.283, r=b.r*Math.sqrt(Math.random()); fx('st_flame'+(1+((Math.random()*3)|0)),b.x+Math.sin(a)*r,0.7,b.z+Math.cos(a)*r,1.5,0.5,0xFFB070,{grow:0.3,rot:rand(-0.2,0.2)}); } }
    G.v2Burn=G.v2Burn.filter(b=>b.t>0); }
  /* squad pill pulses red while any barracks waits for command points */
  G.sqWarnT-=dt; if(G.sqWarnT<=0){ G.sqWarnT=0.5; let blocked=false;
    for(const b of G.barracks){ const have=G.units.filter(u=>u.cls===b.cls).length+G.pending.filter(p=>p.cls===b.cls).length;
      const cap=G.barracks.filter(x=>x.cls===b.cls).reduce((s,x)=>s+x.cap,0);
      if(have<cap&&(cpUsed()+CLS[b.cls].cp>G.cpCap||G.units.length>=UNIT_MAX)){ blocked=true; break; } }
    const pill=$('sqPill'); if(pill&&pill.classList.contains('blocked')!==blocked) pill.classList.toggle('blocked',blocked);
    if(blocked&&G.clock-G.sqToldT>40){ G.sqToldT=G.clock; toast(G.units.length>=UNIT_MAX?'Army at full size: 60 soldiers':'Squad full: build a War Banner for more command',2.6); } }
  { const fg=$('v65fog'); if(fg){ const on=G.rule==='fog'&&G.state==='play'; if(fg.classList.contains('on')!==on) fg.classList.toggle('on',on); } }
  /* Legendary-power heroes (1500+) carry a living aura of their element */
  G.tierT-=dt; if(G.tierT<=0&&G.hero.alive&&G.heroDef){ G.tierT=0.45; if(heroTier(G.heroDef)>=3){ vfx2Init(); const h=G.hero, c=HCOL[G.heroDef.attack]||0xFFE27A;
      fx('fx_glow',h.x,0.12,h.z,4.2,0.6,dimC(c,0.6),{flat:true,grow:0.25}); fx('v2_ring',h.x,0.14,h.z,2.6,0.7,dimC(c,0.5),{flat:true,grow:0.45});
      for(let k=0;k<2;k++){ const a=Math.random()*6.283; fx('v2_spark',h.x+Math.sin(a)*0.9,0.6,h.z+Math.cos(a)*0.9,0.55,0.9,c,{vy:2.2,grow:-0.4,spin:3}); } } }
}

/* ================================================================ v100 · guided first battle
   Stage 1 teaches the loop one step at a time: move, pick up gold, build the free Archery Range, pay for a watchtower
   (the first wave waits until it stands, or 90 s at most), fight, keep building. After that, one-off tips for the
   special attack, Call wave and the boss. Shown once: winning stage 1 or tapping Skip sets SAVE.tut. Anyone who has
   already cleared stage 1 never sees it. The cyan guide arrows point at each step's target. */
const TUT_STEPS=[
  {id:'move',  icon:'👆', title:'Move your hero',   text:'Drag anywhere on the screen. Your hero walks the way you drag.',
    done:g=>Math.hypot(g.hero.x,g.hero.z-6)>2.5},
  {id:'gold',  icon:'🪙', title:'Grab the gold',    text:'Walk over the coins. They stack up on your hero’s head.',
    done:g=>g.stack>=18||!g.coins.some(c=>c.st===0),
    target:g=>{ let b=null,bd=1e9; for(const c of g.coins){ if(c.st!==0) continue; const d=Math.hypot(c.x-g.hero.x,c.z-g.hero.z); if(d<bd){ bd=d; b=c; } } return b; }},
  {id:'range', icon:'🏹', title:'Build on a pad',   text:'Stand on the glowing pad. The Archery Range is free and trains archers who follow you.',
    done:g=>g.builtIds.has('range1'), target:g=>g.pads.find(p=>p.id==='range1'&&p.active&&!p.done)},
  {id:'tower', icon:'🗼', title:'Raise a watchtower', text:'Stand on a tower pad until your gold pours in. Towers shoot every foe in range.',
    done:g=>[...g.builtIds].some(id=>id.startsWith('tower_')),
    target:g=>{ let b=null,bd=1e9; for(const p of g.pads){ if(p.kind!=='tower'||!p.active||p.done) continue; const d=Math.hypot(p.x-g.hero.x,p.z-g.hero.z); if(d<bd){ bd=d; b=p; } } return b; }},
  {id:'fight', icon:'⚔️', title:'Here they come!',  text:'Bandits march down the lanes. Your hero and archers attack on their own, so stay close to the fight.',
    done:g=>g.kills>=6},
  {id:'build', icon:'🏯', title:'Spend your loot',  text:'Fallen foes drop gold. Grab it and follow the arrows to more towers, fences and the gold mine.',
    done:g=>g.builtIds.size>=6},
  {id:'go',    icon:'👑', title:'You’ve got it!', text:'Hold the castle until the boss falls. Between battles, spend your gold on upgrades.', time:6}];
const TUT_TIPS=[
  {id:'ult',  icon:'✨', title:'Special attack ready', text:'Tap your hero portrait to unleash it.', el:'ultBtn', time:14, when:g=>ultReady()},
  {id:'call', icon:'📯', title:'Call the next wave',   text:'Tap Call wave to start it early and earn bonus gold.', el:'callWave', time:12,
    when:g=>g.waveIdx>=1&&g.waveIdx<g.waves.length&&$('callWave')&&$('callWave').style.display!=='none'},
  {id:'boss', icon:'👹', title:'The boss is here!',    text:'Glowing rings on the ground show where it will strike. Step out of them!', time:7, when:g=>!!g.boss}];
const TUT={on:false,i:0,t:0,tip:null,seen:{}};
function tutCss(){ if($('tutCss')) return; const s=document.createElement('style'); s.id='tutCss'; s.textContent=`
  #tutBox{ position:absolute; left:50%; top:calc(env(safe-area-inset-top) + 70px); transform:translate(-50%,-10px); width:min(90vw,400px); box-sizing:border-box;
    background:rgba(255,250,238,.97); color:#2A1F14; border:3px solid #6B3A06; border-radius:16px; padding:9px 12px 8px 58px;
    box-shadow:0 4px 0 #6B3A06, 0 10px 24px rgba(0,0,0,.3); opacity:0; transition:opacity .3s, transform .3s; pointer-events:none; font-family:"Nunito Sans","Trebuchet MS",sans-serif; z-index:30; }
  #tutBox.show{ opacity:1; transform:translate(-50%,0); }
  #tutBox .ic{ position:absolute; left:10px; top:50%; transform:translateY(-50%); font-size:32px; line-height:1; animation:tutBob 1.6s ease-in-out infinite; }
  #tutBox b{ display:block; font-family:"Lilita One","Trebuchet MS",sans-serif; font-weight:400; font-size:19px; color:#A8560A; }
  #tutBox p{ margin:1px 0 4px; font-size:14px; font-weight:800; line-height:1.25; }
  #tutBox .ft{ display:flex; align-items:center; justify-content:space-between; }
  #tutBox .dots i{ display:inline-block; width:7px; height:7px; border-radius:50%; background:#E2CFA8; margin-right:4px; }
  #tutBox .dots i.on{ background:#F0A21B; }
  #tutBox button{ pointer-events:auto; font:800 12px "Nunito Sans",sans-serif; color:#8A6A40; background:none; border:0; padding:4px 2px; text-decoration:underline; cursor:pointer; touch-action:manipulation; }
  #tutBox.ok{ border-color:#2F8A3A; box-shadow:0 4px 0 #2F8A3A, 0 10px 24px rgba(0,0,0,.3); }
  .tutPulse{ animation:tutPulse 1s ease-out infinite !important; }
  @keyframes tutPulse{ 0%{ box-shadow:0 0 0 0 rgba(255,214,80,.95), 0 5px 0 rgba(0,0,0,.3); } 100%{ box-shadow:0 0 0 18px rgba(255,214,80,0), 0 5px 0 rgba(0,0,0,.3); } }
  @keyframes tutBob{ 50%{ transform:translateY(-58%); } }
  @media (max-width:600px){ #tutBox{ left:10px; width:calc(100vw - 96px); transform:translate(0,-10px); } #tutBox.show{ transform:translate(0,0); } }
  #tutBox.away{ opacity:0 !important; }
  @media (prefers-reduced-motion: reduce){ #tutBox .ic, .tutPulse{ animation:none !important; } }`; document.head.appendChild(s); }
function tutStart(si){
  TUT.on=si===0&&!SAVE.tut&&!((SAVE.stars||[])[0]>0); TUT.i=0; TUT.t=0; TUT.tip=null; TUT.seen={}; TUT.ult0=0; TUT.shown='';
  let box=$('tutBox'); if(!TUT.on){ if(box) box.classList.remove('show'); return; }
  tutCss(); const hud=$('hud');
  if(!box&&hud){ box=document.createElement('div'); box.id='tutBox'; box.innerHTML='<span class="ic"></span><b></b><p></p><div class="ft"><span class="dots"></span><button type="button">Skip tutorial</button></div>'; hud.appendChild(box);
    onTap(box.querySelector('button'),()=>tutFinish(true)); }
}
function tutFinish(skipped){ TUT.on=false; SAVE.tut=1; persist(); tutPulse(null); const box=$('tutBox'); if(box) box.classList.remove('show'); if(skipped) toast('Tutorial skipped',1.2); }
function tutPulse(id){ document.querySelectorAll('.tutPulse').forEach(e=>{ if(e.id!==id) e.classList.remove('tutPulse'); }); if(id&&$(id)) $(id).classList.add('tutPulse'); }
function tutShow(card,ok){ const box=$('tutBox'); if(!box) return; const key=card.id+(ok?'+':'');
  if(TUT.shown!==key){ TUT.shown=key; box.querySelector('.ic').textContent=ok?'✅':card.icon; box.querySelector('b').textContent=card.title; box.querySelector('p').textContent=card.text;
    const core=TUT_STEPS.length-1; box.querySelector('.dots').innerHTML=card.time&&!TUT_STEPS.includes(card)?'':TUT_STEPS.slice(0,core).map((s,k)=>`<i class="${k<=TUT.i?'on':''}"></i>`).join('');
    box.classList.toggle('ok',!!ok); }
  box.classList.add('show'); }
/* the first wave waits for the first watchtower */
const tutHoldClock=()=>TUT.on&&TUT.i<4&&G.time<90;
const tutTarget=()=>{ if(!TUT.on||TUT.tip) return null; const s=TUT_STEPS[TUT.i]; return s&&s.target?s.target(G)||null:null; };
function tutEvent(kind){ if(TUT.on&&TUT.tip&&TUT.tip.id===kind) TUT.t=Math.min(TUT.t,0.9); }
function tutTick(dt){
  if(!TUT.on||!G||G.state!=='play') return;
  { const box=$('tutBox'); if(box) box.classList.toggle('away',G.breakT>0||G.cardOpen||G.armOpen); }   /* stay out of the way of the wave-cleared card and menus */
  if(TUT.tip){ TUT.t-=dt; if(TUT.t<=0){ TUT.tip=null; tutPulse(null); TUT.shown=''; } else return; }
  /* one-off tips, once the fighting has started */
  if(TUT.i>=4) for(const tip of TUT_TIPS){ if(TUT.seen[tip.id]||!tip.when(G)) continue;
    TUT.seen[tip.id]=1; TUT.tip=tip; TUT.t=tip.time; tutShow(tip); tutPulse(tip.el||null); sfx('click'); return; }
  const s=TUT_STEPS[TUT.i];
  if(!s){ if(TUT_TIPS.every(t=>TUT.seen[t.id])){ TUT.on=false; const box=$('tutBox'); if(box) box.classList.remove('show'); } else { const box=$('tutBox'); if(box) box.classList.remove('show'); } return; }
  if(TUT.okT>0){ TUT.okT-=dt; if(TUT.okT<=0){ TUT.i++; TUT.t=0; } return; }
  if(s.time){ tutShow(s); TUT.t+=dt; if(TUT.t>=s.time){ TUT.i++; TUT.t=0; } return; }
  if(TUT.shown.split('+')[0]!==s.id&&s.done(G)){ TUT.i++; return; }   /* already done before it came up: skip it */
  tutShow(s);
  if(s.done(G)){ tutShow(s,true); TUT.okT=0.9; sfx('rank'); if(s.id==='tower') toast('The first wave is coming!',1.8); }
}

/* ================================================================ v65 · effect textures
   Procedural white sprites (tinted per use) for the reworked hero attacks and Special Attack II. */
let _v2ok=false;
function vfx2Init(){ if(_v2ok) return; _v2ok=true;
  const mk=(k,cap,draw)=>{ if(FX[k]) return; const cv=document.createElement('canvas'); cv.width=cv.height=256; const c=cv.getContext('2d'); draw(c); const t=new T.CanvasTexture(cv);
    const m=new T.InstancedMesh(fxGeo,new T.MeshBasicMaterial({map:t,transparent:true,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,side:T.DoubleSide}),cap);
    m.frustumCulled=false; m.renderOrder=9; m.count=0; scene.add(m); FX[k]={mesh:m,items:[],cap,vital:true}; };
  const glow=(c,x,y,r,a)=>{ const g=c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,`rgba(255,255,255,${a})`); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; c.fillRect(0,0,256,256); };
  mk('v2_ring',72,c=>{ c.strokeStyle='#fff'; c.shadowColor='#fff'; c.shadowBlur=18; c.lineWidth=9; c.beginPath(); c.arc(128,128,104,0,6.283); c.stroke(); c.lineWidth=3; c.globalAlpha=0.6; c.beginPath(); c.arc(128,128,86,0,6.283); c.stroke(); });
  mk('v2_beam',80,c=>{ const g=c.createLinearGradient(78,0,178,0); g.addColorStop(0,'rgba(255,255,255,0)'); g.addColorStop(0.35,'rgba(255,255,255,0.55)'); g.addColorStop(0.5,'rgba(255,255,255,1)'); g.addColorStop(0.65,'rgba(255,255,255,0.55)'); g.addColorStop(1,'rgba(255,255,255,0)');
    c.fillStyle=g; c.fillRect(78,0,100,256); c.globalCompositeOperation='destination-in'; const v=c.createLinearGradient(0,0,0,256); v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(0.18,'rgba(0,0,0,1)'); v.addColorStop(0.85,'rgba(0,0,0,1)'); v.addColorStop(1,'rgba(0,0,0,0)'); c.fillStyle=v; c.fillRect(0,0,256,256); });
  mk('v2_spark',160,c=>{ glow(c,128,128,60,0.9); c.fillStyle='#fff'; c.shadowColor='#fff'; c.shadowBlur=14;
    for(const [rx,ry] of [[9,118],[118,9]]){ c.beginPath(); c.ellipse(128,128,rx,ry,0,0,6.283); c.fill(); } c.globalAlpha=0.5; for(const r of [0.785,-0.785]){ c.save(); c.translate(128,128); c.rotate(r); c.beginPath(); c.ellipse(0,0,5,62,0,0,6.283); c.fill(); c.restore(); } });
  mk('v2_shard',120,c=>{ const g=c.createLinearGradient(0,0,0,256); g.addColorStop(0,'#fff'); g.addColorStop(1,'rgba(255,255,255,0.35)'); c.shadowColor='#fff'; c.shadowBlur=16; c.fillStyle=g;
    c.beginPath(); c.moveTo(128,6); c.lineTo(156,150); c.lineTo(128,250); c.lineTo(100,150); c.closePath(); c.fill(); c.globalAlpha=0.9; c.fillStyle='#fff'; c.beginPath(); c.moveTo(128,20); c.lineTo(134,150); c.lineTo(128,230); c.lineTo(122,150); c.closePath(); c.fill(); });
  mk('v2_bolt',48,c=>{ const path=(x0,y0,y1,amp,seg)=>{ const p=[[x0,y0]]; for(let i=1;i<=seg;i++){ p.push([x0+(i<seg?(Math.random()*2-1)*amp:0),y0+(y1-y0)*i/seg]); } return p; };
    const draw=(p,w)=>{ c.beginPath(); c.moveTo(p[0][0],p[0][1]); for(const q of p) c.lineTo(q[0],q[1]); c.lineWidth=w; c.stroke(); };
    c.strokeStyle='#fff'; c.lineJoin='round'; c.shadowColor='#fff'; c.shadowBlur=22; const main=path(128,0,256,34,11); draw(main,7); c.shadowBlur=0; draw(main,3);
    for(let b=0;b<3;b++){ const s=main[2+b*3]; c.globalAlpha=0.75; draw(path(s[0],s[1],s[1]+60,22,4).map((q,i)=>[q[0]+(b%2?1:-1)*i*9,q[1]]),3); } });
  mk('v2_rays',16,c=>{ c.translate(128,128); for(let i=0;i<14;i++){ c.rotate(6.283/14); const g=c.createLinearGradient(0,0,0,-124); g.addColorStop(0,'rgba(255,255,255,0.9)'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; c.beginPath(); c.moveTo(-7,0); c.lineTo(0,-124); c.lineTo(7,0); c.closePath(); c.fill(); } });
  mk('v2_petal',96,c=>{ glow(c,128,128,70,0.35); c.fillStyle='rgba(255,255,255,0.95)'; c.shadowColor='#fff'; c.shadowBlur=18; c.beginPath(); c.ellipse(128,128,34,84,0,0,6.283); c.fill(); });
}
const scrRot=(dx,dz)=>{ const sx=dx*RIGHT.x+dz*RIGHT.z, sy=-(dx*DOWN.x+dz*DOWN.z); return Math.atan2(-sx,sy); };
function elFlash(bg,peak,ms){ let el=document.getElementById('v2flash'); if(!el){ el=document.createElement('div'); el.id='v2flash'; document.body.appendChild(el); }
  el.style.background=bg; const a=anim(el,[{opacity:peak},{opacity:0}],{duration:ms||600,easing:'cubic-bezier(.2,.7,.3,1)'}); if(!a) el.style.opacity='0'; }

/* ================================================================ v65 · hero attack tiers
   Power = the hero's damage after War Camp, armory and card bonuses. 600+ adds element accents, 1500+ adds the full show. */
const HCOL={arrow:0xFFE9A8,wind:0xBFF7FF,orb:0xC58CFF,fox:0x6FE3FF,melee:0xFF9A30,blade:0xD8B4FF,ice:0x9FE6FF,bolt:0xFFF27A,flame:0xFF7A2A,comet:0xFF8A2A,lance:0x9FE6FF,bloom:0x9BE04A,sweep:0xFFD27A,thrust:0xFFFFFF};
const dimC=(c,f)=>((((c>>16)&255)*f)<<16)|((((c>>8)&255)*f)<<8)|((c&255)*f|0);
const heroPower=HD=>HD.dmg*(1+0.12*PK('hero'))*((HD.pass&&HD.pass.dmg)||1);   /* v67: permanent power only, so a hero looks the same in every stage */
const heroTier=HD=>{ const p=heroPower(HD); return p>=1500?3:p>=600?2:1; };
function heroFxPlus(h,HD){ const tg=h.target; if(!tg||!h.alive) return; vfx2Init();
  const tier=heroTier(HD), A=HD.attack, c=(h.vel&&EL_NEW.has(h.vel))?ELCOL[h.vel]:(HCOL[A]||0xFFFFFF), tx=tg.x, tz=tg.z, dx=tx-h.x, dz=tz-h.z, L=Math.max(0.5,Math.hypot(dx,dz)), sr=scrRot(dx,dz);
  fx('v2_spark',tx,1.2,tz,1.0+0.5*tier,0.22,c,{grow:0.6,spin:4,rot:rand(0,1)});
  if(tier<2) return;
  fx('fx_glow',h.x,0.12,h.z,2.4+tier,0.35,c,{flat:true,grow:0.5});
  switch(A){
    case 'arrow': case 'wind': case 'lance': fx('v2_beam',(h.x+tx)/2,1.45,(h.z+tz)/2,1.4,0.16,c,{rot:sr,grow:0,sy:L/1.4});
      if(A==='wind') for(let k=0;k<4;k++){ const a=h.rot+k*1.57+TIME*6; fx('v2_petal',h.x+Math.sin(a)*1.3,1.3,h.z+Math.cos(a)*1.3,0.9,0.4,c,{rot:a,spin:7,grow:0.3}); } break;
    case 'orb': case 'fox': case 'comet': case 'bloom': { const d=Math.max(0.3,L/(A==='fox'?12:14));
      v2Later(d,()=>{ fx('v2_ring',tx,0.15,tz,2.8+tier,0.45,c,{flat:true,grow:1.1}); fx((A==='fox'||A==='comet')?'hx_fire':A==='bloom'?'fx_splash':'fx_seal',tx,(A==='fox'||A==='comet')?1.3:0.16,tz,2.6,0.45,c,{flat:!(A==='fox'||A==='comet'),grow:0.8,spin:3});
        for(let k=0;k<6;k++){ const a=k/6*6.283; fx('v2_spark',tx+Math.sin(a)*1.4,1,tz+Math.cos(a)*1.4,0.8,0.35,c,{vy:1.5,spin:5}); } }); break; }
    case 'melee': case 'sweep': fx('v2_ring',h.x,0.15,h.z,HD.range*1.7,0.32,dimC(c,0.55),{flat:true,grow:0.8}); spawnParticles(h.x,0.3,h.z,10,0xC8A46E,5,0.45,1.6,-10);
      if(tier>=3) for(const s of [-0.7,0.7]) fx('fx_slash',h.x+Math.sin(h.rot+s)*1.8,1.4,h.z+Math.cos(h.rot+s)*1.8,HD.range*1.05,0.32,c,{rot:-h.rot+Math.PI/2+s,grow:0.7}); break;
    case 'blade': case 'thrust': for(const s of [-0.8,0.8]) fx('fx_slash',tx,1.3,tz,2.0+0.4*tier,0.26,c,{rot:sr+s,grow:0.5});
      for(let k=1;k<5;k++){ const u=k/5; fx('v2_spark',lerp(h.x,tx,u),1.2,lerp(h.z,tz,u),0.7,0.25,c,{spin:6}); } break;
    case 'ice': for(let k=0;k<7;k++){ const a=k/7*6.283+rand(-0.2,0.2), r=HD.range*0.75, sx=Math.sin(a), sz=Math.cos(a);
        fx('v2_shard',h.x+sx*r,0.9,h.z+sz*r,1.0,0.45,c,{rot:scrRot(sx,sz),sy:2,grow:0.25}); }
      fx('v2_ring',h.x,0.15,h.z,HD.range*2.1,0.4,dimC(c,0.55),{flat:true,grow:0.6}); break;
    case 'bolt': fx('v2_bolt',tx,3.6,tz,7,0.12,dimC(c,0.85),{rot:rand(-0.15,0.15),grow:0}); fx('v2_bolt',tx,3.6,tz,4.5,0.09,0x9C8CFF,{rot:rand(-0.1,0.1),grow:0}); fx('v2_ring',tx,0.15,tz,2.4,0.3,dimC(c,0.6),{flat:true,grow:1.2}); break;
    case 'flame': fx('v2_beam',tx,2.2,tz,2.4,0.32,c,{rot:0,grow:0.3,sy:2.2}); fx('v2_ring',h.x,0.15,h.z,HD.range*1.9,0.36,dimC(c,0.55),{flat:true,grow:0.8});
      spawnParticles(tx,0.6,tz,8,0xFFD27A,3,0.7,1.2,2); break; }
  if(tier<3) return;
  /* 1500+: shockwave, sunburst and an echo strike on every hit */
  fx('v2_ring',tx,0.15,tz,2.8,0.45,dimC(c,0.6),{flat:true,grow:1.6}); fx('v2_rays',tx,1.3,tz,3.0,0.28,dimC(c,0.7),{spin:3,grow:0.6});
  v2Later(0.12,()=>{ fx('v2_spark',tx,1.6,tz,2.4,0.24,dimC(c,0.9),{grow:0.4,spin:-5}); spawnParticles(tx,1.1,tz,10,c,6,0.4,1.4,-6); });
  G.shake=Math.max(G.shake,0.12);
}

/* ================================================================ v65 · Special Attack II, one look per element */
const SKYTINT={meteor:'radial-gradient(circle at 50% 42%, rgba(255,150,40,0) 30%, rgba(190,40,10,.62) 100%)',
  glacier:'radial-gradient(circle at 50% 45%, rgba(220,250,255,.18) 20%, rgba(90,180,255,.62) 100%)',
  thunder:'linear-gradient(180deg, rgba(24,16,58,.72), rgba(60,40,110,.32))',
  moonbeam:'radial-gradient(circle at 50% 40%, rgba(230,255,240,.32), rgba(60,150,110,.42) 100%)',
  cataclysm:'radial-gradient(circle at 50% 45%, rgba(255,252,230,.95), rgba(255,196,80,.55) 75%)'};
function skyCastFx(S,x,z,R){ vfx2Init(); const c=S.col;
  elFlash(SKYTINT[S.id]||SKYTINT.cataclysm,1,S.id==='cataclysm'?1100:950);
  fx('v2_ring',x,0.15,z,R*2.2,0.9,c,{flat:true,grow:0.15,spin:1.2}); fx('fx_seal',x,0.14,z,R*1.9,1.0,c,{flat:true,spin:-1.6,grow:0.1});
  if(S.id==='thunder') for(const d of [0.25,0.45,0.7]) v2Later(d,()=>elFlash('rgba(255,255,255,.7)',0.55,140));
  if(S.id==='glacier') for(let k=0;k<26;k++){ const a=Math.random()*6.283, r=R*Math.sqrt(Math.random()); fx('v2_spark',x+Math.sin(a)*r,rand(2,7),z+Math.cos(a)*r,0.5,1.4,0xFFFFFF,{vy:-1.2,spin:2}); }
  if(S.id==='moonbeam') fx('v2_beam',x,9,z,10,1.1,0x6FBF95,{rot:0,grow:0.1,sy:1.8});
  if(S.id==='cataclysm') for(let k=0;k<5;k++) v2Later(k*0.13,()=>fx('v2_ring',x,0.2,z,R*2.8,0.4,c,{flat:true,grow:-0.85})); }
function skyFallFx(b,fallT){ const u=Math.max(0,b.t/fallT), c=b.col;
  if(!b.mk){ b.mk=1; fx('v2_ring',b.x,0.12,b.z,(b.R||3.2)*2,fallT,b.kind==='thunder'?0xB98CFF:c,{flat:true,grow:-0.55}); }
  switch(b.kind){
    case 'meteor': { const s=1-u, x=b.x+(RIGHT.x*5-DOWN.x*7)*s, z=b.z+(RIGHT.z*5-DOWN.z*7)*s, y=0.6+15*s;
      fx('hx_fire',x,y,z,2.2,0.1,0xFFFFFF,{grow:0.2}); fx('fx_glow',x,y,z,3,0.1,0xFF7A2A,{grow:0});
      spawnParticles(x,y,z,2,u>0.5?0xFFD27A:0xFF6A1F,0.8,0.45,1.5,1); break; }
    case 'glacier': { const y=0.5+14*(1-u); fx('v2_shard',b.x,y+1.6,b.z,1.4,0.06,0xCFF4FF,{rot:0,grow:0,sy:2.4}); spawnParticles(b.x,y+3,b.z,1,0xFFFFFF,0.3,0.3,1.2,0); break; }
    case 'thunder': if(Math.random()<0.4){ const a=Math.random()*6.283; fx('v2_spark',b.x+Math.sin(a)*1.2,0.4,b.z+Math.cos(a)*1.2,0.7,0.12,0xC9A8FF,{spin:9}); }
      if(!b.cl){ b.cl=1; fx('fx_glow',b.x,11,b.z,7,fallT+0.2,0x3A2A6A,{grow:0.3}); } break;
    case 'moonbeam': fx('v2_beam',b.x,7,b.z,4,0.06,0x4F9F78,{rot:0,grow:0,sy:3.4}); if(Math.random()<0.5) spawnParticles(b.x+rand(-1,1),8,b.z+rand(-1,1),1,0xDFFFEA,0.3,0.6,1.1,-6); break;
    case 'cataclysm': fx('v2_beam',b.x,12,b.z,1.2+3*u,0.06,0xFFE6A8,{rot:0,grow:0,sy:20/(1.2+3*u)}); if(!b.ry){ b.ry=1; fx('v2_rays',b.x,0.2,b.z,(b.R||8)*2.4,fallT+0.3,c,{flat:true,spin:1.4,grow:0.4}); } break;
    default: spawnParticles(b.x,(b.big?22:14)*(1-u),b.z,b.big?4:2,c,1.4,0.24,b.big?3:1.5,0); } }
function skyImpactFx(b,R){ const c=b.col, x=b.x, z=b.z;
  switch(b.kind){
    case 'meteor':
      fx('fx_fire',x,1.6,z,R*1.9,0.5,c,{grow:1.2}); fx('hx_fire',x,1.5,z,R*1.1,0.45,0xFFFFFF,{grow:1.1});
      fx('v2_ring',x,0.14,z,R*1.6,0.55,0xFF8A2A,{flat:true,grow:1.6}); fx('fx_glow',x,0.1,z,R*2.2,1.1,0xB8401A,{flat:true,grow:0.2});
      for(let k=0;k<8;k++){ const a=k/8*6.283; fx('st_flame'+(1+k%3),x+Math.sin(a)*R*0.75,0.9,z+Math.cos(a)*R*0.75,1.6,0.7,0xFFB070,{grow:0.4}); }
      spawnParticles(x,0.8,z,16,0xFFD27A,7,0.8,1.5,-7); spawnParticles(x,0.6,z,10,0x5A3A2A,3,1.0,2.2,1.5);
      G.v2Burn&&G.v2Burn.push({x,z,t:2.4,r:R*0.65}); G.shake=Math.max(G.shake,0.55); sfx('fire'); break;
    case 'glacier':
      for(let k=0;k<9;k++){ const a=k/9*6.283+rand(-0.15,0.15), sx=Math.sin(a), sz=Math.cos(a), r=R*rand(0.35,0.7);
        fx('v2_shard',x+sx*r,1.0,z+sz*r,1.3,0.75,0xCFF4FF,{rot:scrRot(sx,sz),sy:2.2,grow:0.15}); }
      fx('v2_shard',x,1.8,z,2,0.8,0xFFFFFF,{rot:0,sy:2.4,grow:0.1}); fx('fx_ice',x,1.2,z,R*1.5,0.6,c,{grow:0.8});
      fx('v2_ring',x,0.14,z,R*1.8,0.6,0xE6FBFF,{flat:true,grow:1.1}); fx('fx_glow',x,0.1,z,R*2,0.9,0x6FC8FF,{flat:true,grow:0.2});
      for(let k=0;k<12;k++){ const a=Math.random()*6.283; fx('v2_spark',x+Math.sin(a)*R*0.6,rand(0.3,1.2),z+Math.cos(a)*R*0.6,0.45,1.0,0xFFFFFF,{vy:0.5,spin:2}); }
      G.shake=Math.max(G.shake,0.35); sfx('ice'); break;
    case 'thunder':
      fx('v2_bolt',x,6,z,11,0.22,0xFFF27A,{rot:rand(-0.12,0.12),grow:0}); fx('v2_bolt',x+RIGHT.x*0.5,6,z+RIGHT.z*0.5,10,0.2,0xB98CFF,{rot:rand(-0.2,0.2),grow:0}); fx('v2_bolt',x,6,z,7,0.12,0xFFFFFF,{rot:rand(-0.06,0.06),grow:0});
      v2Later(0.14,()=>fx('v2_bolt',x-RIGHT.x*0.4,5.5,z-RIGHT.z*0.4,9,0.14,0xE6D8FF,{rot:rand(-0.2,0.2),grow:0}));
      fx('fx_glow',x,1.2,z,R*1.2,0.14,0xFFFFFF,{grow:0.6}); fx('fx_glow',x,0.1,z,R*2,0.9,0x5A3AD8,{flat:true,grow:0.2}); fx('v2_ring',x,0.14,z,R*1.7,0.4,c,{flat:true,grow:1.5}); fx('v2_ring',x,0.16,z,R*1.1,0.5,0xB98CFF,{flat:true,grow:1.1});
      for(let k=0;k<10;k++){ const a=k/10*6.283; fx('v2_spark',x+Math.sin(a)*R*0.5,0.5,z+Math.cos(a)*R*0.5,0.9,0.3,k%2?0xFFFFFF:c,{spin:10,grow:0.5}); }
      { let n=0; eachEnemyNear(x,z,R+4,e=>{ if(n>=3) return; n++; const dx=e.x-x, dz=e.z-z, L=Math.max(0.6,Math.hypot(dx,dz)); fx('v2_bolt',(x+e.x)/2,1.3,(z+e.z)/2,1.6,0.2,c,{rot:scrRot(dx,dz),sy:L/1.6,grow:0}); }); }
      G.shake=Math.max(G.shake,0.5); sfx('zap'); break;
    case 'moonbeam':
      fx('v2_beam',x,7,z,6.5,0.7,0xBFF0C8,{rot:0,grow:0.15,sy:2.4}); fx('v2_beam',x,7,z,3,0.6,0xFFFFFF,{rot:0,grow:0.1,sy:4.6});
      fx('fx_seal',x,0.14,z,R*2,1.0,0x8CFFD8,{flat:true,spin:1.2,grow:0.25}); fx('v2_ring',x,0.14,z,R*1.6,0.7,0xBFF0C8,{flat:true,grow:0.9});
      for(let k=0;k<6;k++){ const a=k/6*6.283; fx('v2_petal',x+Math.sin(a)*R*0.5,0.5,z+Math.cos(a)*R*0.5,0.55,1.3,0x8FE0AE,{vy:2.4,spin:1.5,rot:a}); }
      spawnParticles(x,0.5,z,12,0xDFFFEA,1.2,1.5,1.2,2.4);
      for(const u2 of G.units) if(Math.hypot(u2.x-x,u2.z-z)<R+2) fx('v2_spark',u2.x,1.6,u2.z,0.8,0.6,0x9BF57E,{vy:1.4,spin:3});
      sfx('magic'); break;
    case 'cataclysm':
      fx('v2_beam',x,13,z,9,0.95,0xFFE6A8,{rot:0,grow:0.25,sy:3.2}); fx('v2_beam',x,13,z,4,0.85,0xFFFFFF,{rot:0,grow:0.2,sy:7});
      fx('v2_rays',x,0.25,z,R*3.4,1.0,c,{flat:true,spin:-1.8,grow:0.3}); fx('v2_rays',x,3,z,R*2.4,0.6,0xFFFFFF,{spin:2.4,grow:0.4});
      for(let k=0;k<3;k++) v2Later(k*0.16,()=>fx('v2_ring',x,0.2,z,R*1.2,0.7,k?c:0xFFFFFF,{flat:true,grow:2.6}));
      elFlash('radial-gradient(circle at 50% 48%, rgba(255,255,240,.9), rgba(255,210,120,.5) 70%)',0.7,700);
      spawnParticles(x,1,z,40,0xFFE9A8,11,0.9,1.8,-6); G.shake=Math.max(G.shake,1.2); sfx('boss'); break;
    default:
      fx('fx_glow',x,2.4,z,R*1.6,0.45,c,{grow:1.2}); fx('fx_seal',x,0.14,z,R*1.7,0.6,c,{flat:true,spin:3,grow:1.2}); spawnParticles(x,0.8,z,b.big?34:14,c,b.big?11:7,0.55,1.5,-6); sfx(b.big?'boss':'slam'); }
}

/* ================================================================ v65 · styles */
(function(){ const st=document.createElement('style'); st.textContent=`
  #v65brief{ position:absolute; left:50%; top:calc(env(safe-area-inset-top) + 132px); transform:translate(-50%,-8px); width:min(88vw,420px); box-sizing:border-box;
    background:rgba(26,20,34,.88); color:#fff; border-radius:16px; padding:10px 14px; font-family:"Nunito Sans",sans-serif; font-weight:800; font-size:13px; line-height:1.3;
    opacity:0; transition:opacity .4s, transform .4s; pointer-events:none; z-index:12; box-shadow:0 6px 0 rgba(0,0,0,.25); text-align:left; }
  #v65brief.show{ opacity:1; transform:translate(-50%,0); }
  #v65brief b{ font-family:"Lilita One",sans-serif; font-weight:400; font-size:18px; color:#FFE27A; display:block; margin-bottom:2px; }
  #v65brief .tr{ display:flex; gap:6px; align-items:center; margin-top:7px; }
  #v65brief .tr img{ width:32px; height:32px; border-radius:50%; background:#fff; object-fit:cover; border:2px solid #F5B820; flex:none; }
  #v65chip{ display:block; font-family:"Nunito Sans",sans-serif; font-weight:800; font-size:11px; color:#7A4E12; }
  #v65chip:empty{ display:none; }
  .pill.blocked{ animation:v65blk .9s ease-in-out infinite; }
  @keyframes v65blk{ 0%,100%{ background:rgba(31,28,40,.8) } 50%{ background:rgba(198,40,40,.95) } }
  .stage .v65r{ position:absolute; right:4px; top:4px; font-size:13px; line-height:1; background:rgba(255,255,255,.92); border-radius:8px; padding:2px 3px; box-shadow:0 1px 0 rgba(0,0,0,.2); }
  .v65row{ display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:6px; }
  .v65card{ background:#fff; color:#2A2433; border-radius:12px; padding:8px 9px; text-align:left; font-family:"Nunito Sans",sans-serif; font-size:12px; font-weight:700; line-height:1.3; }
  .v65card b{ display:block; font-family:"Lilita One",sans-serif; font-weight:400; font-size:15px; margin-bottom:2px; color:#2A2433; }
  .v65imgs{ display:flex; gap:6px; margin:4px 0; flex-wrap:wrap; align-items:center; }
  .v65imgs img{ width:30px; height:30px; border-radius:50%; object-fit:cover; border:2px solid #F5B820; background:#FFF6E0; }
  .v65imgs .v65u{ display:inline-flex; align-items:center; gap:4px; margin-right:6px; }
  .v65imgs i{ font-style:normal; font-size:11px; }
  .hbtn .deal{ display:block; font-size:10px; color:#2E7D32; }
  #v2flash{ position:fixed; inset:0; pointer-events:none; z-index:7; opacity:0; }
  .hcard .pow{ display:block; font-size:10.5px; font-weight:800; color:#7A4E12; margin-top:1px; }
  .pad .lv{ font-size:11px; margin-left:3px; color:#7A4E12; font-family:"Nunito Sans",sans-serif; font-weight:800; }
  #v65fog{ position:fixed; inset:0; pointer-events:none; z-index:6; opacity:0; transition:opacity 1.2s;
    background:radial-gradient(circle at 50% 54%, rgba(12,18,46,0) 16%, rgba(12,18,46,.5) 52%, rgba(6,10,30,.8) 100%); }
  #v65fog.on{ opacity:1; }
`; document.head.appendChild(st); })();

/* v98: each Kaiju God brings two Divine-series guardians who descend mid-stage and march on the keep */
const KAIJU_GUESTS={gokaryu:['magatsu','hachiman'],mizuchi:['wata','ryugu'],genbu:['oyama','saruta'],yamata:['yatono','kurao'],otori:['takemika','orizuru'],
  hitotsume:['bishamon','daruma'],odokuro:['biwa','okina'],mekaryu:['kane','tsukumo'],shishi:['inari','marishi'],oshiro:['mioya','minaka']};
function genWaves(si){
  const st=STAGES[si], R=rng(4242+si*7), W=[]; let t=8; const nL=st.lanes.length;
  /* v100: a shortened stage plays its waves at the matching points of the original curve (we), a little denser (pack) */
  const bw=st.baseWaves||st.waves, early=si<5, pack=early?Math.pow(bw/st.waves,0.6):1;
  for(let w0=0;w0<st.waves;w0++){
    const w=early?Math.round(w0/(st.waves-1)*(bw-1)):w0, prog=w/(bw-1), g=[];   /* prog: place on the old curve (lanes, spawn gaps, troop mix) */
    const count=Math.min(nL, 1+Math.floor(prog*nL+R()*0.9));
    const idx=[...Array(nL).keys()].sort(()=>R()-0.5).slice(0,count);
    idx.forEach(li=>{
      const n=Math.max(2,Math.round((3+w*1.35)*(0.85+R()*0.3)/Math.sqrt(count)*1.15*(1+0.025*si)*(w0===0?1:pack)));
      g.push(['bandit',li,n,Math.max(0.4,1.4-prog*0.9)]);
      if(st.enemies.includes('oni')&&w>=2&&R()<0.3+prog*0.45) g.push(['oni',li,1+Math.floor(w/5),2.0]);
      if(si>=3&&w>=1&&R()<0.3+prog*0.3) g.push(['espear',li,1+Math.floor(w/4),1.3]);
      if(si>=6&&w>=2&&R()<0.28+prog*0.32) g.push(['earcher',li,1+Math.floor(w/5),1.7]);
      if(si>=11&&w>=3&&R()<0.22+prog*0.3) g.push(['eshaman',li,1+Math.floor(w/6),2.3]);
      if(si>=16&&w>=3&&R()<0.22+prog*0.28) g.push(['eshield',li,1+Math.floor(w/6),2.5]);
      if(si>=5&&w>=2&&R()<0.22+prog*0.25) g.push(['esapper',li,1+Math.floor(w/5),1.6]);
      if(si>=8&&w>=2&&R()<0.22+prog*0.28) g.push(['eflier',li,1+Math.floor(w/4),1.2]);
      if(si>=12&&w>=3&&R()<0.18+prog*0.25) g.push(['etunnel',li,1+Math.floor(w/6),2.2]);
      if(si>=50&&w>=1&&R()<0.24+prog*0.3) g.push(['eronin',li,1+Math.floor(w/5),1.0]);
      if(si>=50&&w>=4&&R()<0.14+prog*0.22) g.push(['egolem',li,1+Math.floor(w/7),3.0]);
      if(si>=50&&w>=3&&R()<0.16+prog*0.24) g.push(['epriest',li,1+Math.floor(w/7),2.4]);
      if(BOSSES[st.boss]&&BOSSES[st.boss].kaiju){   /* v96: Kaiju minions march with every Kaiju God */
        g.push(['kspawn',li,3+Math.floor(w/2),0.7]);
        if(w>=1&&R()<0.45+prog*0.3) g.push(['kcrab',li,1+Math.floor(w/5),2.4]);
        if(w>=1&&R()<0.4+prog*0.3) g.push(['kwyrm',li,2+Math.floor(w/3),1.0]);
        if(w>=2&&R()<0.4+prog*0.3) g.push(['kspit',li,1+Math.floor(w/4),2.0]); }
    });
    const at=k=>early?Math.floor(st.waves*k):Math.min(st.waves-2,Math.floor(bw*k));   /* v100: from stage 6, mini-bosses keep their old wave */
    if(st.mini&&(w0===at(0.45)||(si>=4&&w0===at(0.72)))) g.push([miniType(si,w),idx[0],1,0]);
    if(BOSSES[st.boss]&&BOSSES[st.boss].kaiju&&KAIJU_GUESTS[st.boss]){ const gp=KAIJU_GUESTS[st.boss];   /* first guardian ~40% in, second ~70% in, from opposite flanks */
      if(w0===Math.floor(st.waves*0.4)) g.push(['div:'+gp[0],Math.min(1,nL-1),1,0]);
      if(w0===Math.floor(st.waves*0.7)) g.push(['div:'+gp[1],Math.max(0,nL-2),1,0]); }
    if(w0===st.waves-1){ g.push(['boss:'+st.boss,Math.floor(nL/2),1,0]); if(st.boss2) g.push(['boss:'+st.boss2,(Math.floor(nL/2)+Math.ceil(nL/2))%nL,1,3]); }
    W.push({t:Math.round(t),g}); t+=20+w0*1.5;
  }
  return applyStageWaves(si,W);
}

/* ================================================================ hero model */
const hero=(function(){
  const g=new T.Group();
  part(g,new T.CylinderGeometry(0.26,0.42,0.44,12),0x2B3D8F,[0,0.22,0]);
  const haori=part(g,new T.CylinderGeometry(0.22,0.3,0.36,12),0xF4F1EA,[0,0.6,0]);
  part(g,new T.BoxGeometry(0.44,0.06,0.44),0xD8342C,[0,0.44,0],null,null,0);
  part(g,new T.BoxGeometry(0.08,0.36,0.03),0x2B3D8F,[0.06,0.6,0.27],[0,0,0.35],null,0);
  part(g,new T.BoxGeometry(0.08,0.36,0.03),0x2B3D8F,[-0.06,0.6,0.27],[0,0,-0.35],null,0);
  part(g,new T.CylinderGeometry(0.1,0.1,0.55,8),0x6B3F1F,[-0.1,0.72,-0.3],[0.3,0,0.4]);
  const head=part(g,GEO.head,0xF6D2B0,[0,1.02,0],null,null,1.07);
  part(g,GEO.hair,0x2A3A7A,[0,1.04,-0.02],null,null,1.05);
  part(g,GEO.headband,0xE03A3A,[0,1.09,0],null,null,0);
  const face=new T.Mesh(GEO.face,faceMat('hero')); face.position.set(0,0.98,0.35); face.renderOrder=2; g.add(face);
  const bow=part(g,GEO.bow,0x3A1F1A,[0.38,0.66,0.12],null,null,0);
  const bow2=part(g,GEO.bow,0xFFE45C,[0.46,0.66,0.12],null,[1.15,1.15,1.15],0); bow2.visible=false;
  g.scale.setScalar(1.3); scene.add(g);
  const ring=new T.Mesh(new T.RingGeometry(0.93,1,56),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85,depthWrite:false}));
  ring.rotation.x=-Math.PI/2; ring.renderOrder=2; scene.add(ring);
  return {g,ring,bow,bow2,haori,mats:[]};
})();
hero.g.traverse(o=>{ if(o.material&&o.material.isMeshToonMaterial) hero.mats.push(o.material); });

/* ================================================================ boss models */
function bossMats(g){ const mats=[]; g.traverse(o=>{ if(o.material&&o.material.isMeshToonMaterial) mats.push(o.material); }); return mats; }
function faceMesh(g,key,pos,scale){ const f=new T.Mesh(GEO.face,faceMat(key)); f.position.set(...pos); f.scale.setScalar(scale); f.renderOrder=2; g.add(f); return f; }
function buildOniBoss(skin,loin,hairCol,clubCol,scale){
  const g=new T.Group(), arm=new T.Group();
  part(g,new T.CylinderGeometry(0.3,0.34,0.8,8),skin,[-0.5,0.4,0]); part(g,new T.CylinderGeometry(0.3,0.34,0.8,8),skin,[0.5,0.4,0]);
  part(g,new T.CylinderGeometry(0.95,1.0,0.5,12),loin,[0,0.95,0]);
  for(let k=0;k<3;k++) part(g,new T.CylinderGeometry(1.01,1.01,0.07,12),0x22202A,[0,0.8+k*0.15,0],null,null,0);
  const body=part(g,new T.SphereGeometry(1,14,12),skin,[0,1.7,0],null,[1.2,1.05,1.0]);
  part(g,new T.SphereGeometry(0.62,14,10),skin,[0,2.95,0.1]);
  part(g,GEO.hair,hairCol,[0,3.05,0.05],null,[1.9,1.9,1.9],1.04);
  part(g,GEO.horns,0xF5E6B8,[0,3.45,0.15],null,[1.8,1.8,1.8],0);
  faceMesh(g,'oni',[0,2.9,0.72],1.75);
  arm.position.set(1.05,2.25,0);
  part(arm,new T.CylinderGeometry(0.27,0.32,1.1,8),skin,[0,-0.45,0.1]);
  const club=part(arm,new T.CylinderGeometry(0.34,0.14,2.2,10),clubCol,[0,-1.0,1.2],[Math.PI/2,0,0]);
  for(let k=0;k<5;k++) part(arm,new T.ConeGeometry(0.09,0.2,5),0xC9C9D2,[Math.cos(k*1.3)*0.3,-1.0+Math.sin(k*1.3)*0.3,1.8],[Math.PI/2,0,0],null,0);
  g.add(arm); part(g,new T.CylinderGeometry(0.27,0.32,1.1,8),skin,[-1.05,1.75,0.1],[0,0,-0.3]);
  g.scale.setScalar(scale); dyn.add(g);
  return {g,arm};
}
function buildTengu(){
  const g=new T.Group(), arm=new T.Group();
  part(g,new T.CylinderGeometry(0.35,0.95,1.5,12),0x4B2E83,[0,0.75,0]);
  part(g,new T.CylinderGeometry(0.4,0.42,0.8,12),0x2A2433,[0,1.85,0]);
  part(g,new T.BoxGeometry(0.95,0.14,0.95),0xF5C542,[0,1.5,0],null,null,0);
  part(g,new T.SphereGeometry(0.55,14,10),0x2A2433,[0,2.75,0]);
  part(g,new T.ConeGeometry(0.2,0.8,8),0xF2A33A,[0,2.6,0.75],[Math.PI/2,0,0]);
  part(g,new T.BoxGeometry(0.34,0.28,0.34),0x111111,[0,3.35,0.1],null,null,1.08);
  faceMesh(g,'enemy',[0,2.85,0.52],1.5);
  for(const sx of [-0.22,0.22]) part(g,new T.BoxGeometry(0.2,1.3,0.06),0xF5C542,[sx,1.75,0.4],[0.12,0,0],null,0);
  const wings=[];
  for(const s of [-1,1]){ const w=new T.Group(); w.position.set(s*0.4,2.2,-0.35);
    for(let k=0;k<4;k++) part(w,new T.BoxGeometry(1.8-k*0.3,0.34,0.08),k%2?0x1E1B26:0x2D2838,[s*(0.9-k*0.05),0.4-k*0.3,0],[0,0,s*(0.35-k*0.15)],null,1.05);
    g.add(w); wings.push(w); }
  arm.position.set(0.55,2.1,0);
  part(arm,new T.CylinderGeometry(0.05,0.05,2.6,6),0x8B5A2B,[0,-0.6,0.6],[Math.PI/2.3,0,0],null,0);
  part(arm,new T.TorusGeometry(0.22,0.04,6,14),0xC9C9D2,[0,-0.1,1.8],null,null,0);
  g.add(arm); g.scale.setScalar(1.15); dyn.add(g);
  return {g,arm,wings};
}
function buildKitsune(){
  const g=new T.Group(), arm=new T.Group(), tails=[];
  part(g,new T.ConeGeometry(0.95,1.8,14),0xF7F3EC,[0,0.9,0]);
  part(g,new T.CylinderGeometry(0.42,0.5,0.25,14),0xD8342C,[0,1.55,0],null,null,0);
  part(g,new T.CylinderGeometry(0.32,0.42,0.6,12),0xF7F3EC,[0,1.9,0]);
  part(g,new T.SphereGeometry(0.52,14,10),0xF9DCC4,[0,2.62,0]);
  part(g,new T.BoxGeometry(0.9,1.3,0.3),0xF5F5F5,[0,2.2,-0.35],null,null,1.04);
  part(g,GEO.hair,0xF5F5F5,[0,2.7,0],null,[1.5,1.5,1.5],1.04);
  for(const s of [-1,1]){ part(g,new T.ConeGeometry(0.2,0.55,5),0xF5F5F5,[s*0.33,3.25,0],[0,0,-s*0.35]); part(g,new T.ConeGeometry(0.1,0.3,5),0xF6A5B8,[s*0.33,3.2,0.08],[0,0,-s*0.35],null,0); }
  faceMesh(g,'fox',[0,2.55,0.5],1.45);
  for(let k=0;k<9;k++){ const t=new T.Group(); t.position.set(0,1.2,-0.55); const a=(k-4)*0.28; t.rotation.set(-0.7,0,a);
    part(t,new T.SphereGeometry(0.28,10,8),0xFAFAFA,[0,0.95,0],null,[1,3.2,1]); part(t,new T.SphereGeometry(0.2,8,6),0xF28A2E,[0,1.85,0],null,null,0); g.add(t); tails.push(t); }
  const orbs=[]; for(let k=0;k<3;k++){ const o=mk(new T.SphereGeometry(0.2,10,8),new T.MeshBasicMaterial({color:0x6FE3FF}),0,2,0,false); g.add(o); orbs.push(o); }
  g.add(arm); g.scale.setScalar(1.15); dyn.add(g);
  return {g,arm,tails,orbs};
}
function buildYuki(){
  const g=new T.Group(), arm=new T.Group();
  part(g,new T.CylinderGeometry(0.34,0.38,0.9,8),0x2F4C7A,[-0.45,0.45,0]); part(g,new T.CylinderGeometry(0.34,0.38,0.9,8),0x2F4C7A,[0.45,0.45,0]);
  part(g,new T.CylinderGeometry(0.85,1.0,0.7,10),0xA9D8F0,[0,1.2,0]);
  part(g,new T.CylinderGeometry(0.75,0.85,1.0,10),0xE9F6FF,[0,2.0,0]);
  part(g,new T.BoxGeometry(2.2,0.2,1.0),0x6FB6DE,[0,2.5,0],null,null,1.05);
  for(const s of [-1,1]) for(let k=0;k<3;k++) part(g,new T.ConeGeometry(0.12,0.6,6),0xBFF0FF,[s*(0.8+k*0.15),2.85,k*0.2-0.2],[0,0,-s*0.3],null,0);
  part(g,new T.BoxGeometry(1.6,1.9,0.08),0x1D3557,[0,1.7,-0.7],[0.15,0,0],null,1.03);
  part(g,new T.SphereGeometry(0.55,14,10),0xF3E3E3,[0,3.1,0.05]);
  part(g,GEO.kabuto,0xDCEBF5,[0,3.25,0],null,[1.6,1.6,1.6],1.05);
  part(g,GEO.maedate,0x6FE3FF,[0,3.9,0.45],null,[2.2,2.2,2.2],0);
  faceMesh(g,'ice',[0,3.02,0.54],1.55);
  arm.position.set(1.0,2.5,0);
  part(arm,new T.CylinderGeometry(0.05,0.05,3.6,6),0x3F2A1C,[0,-0.7,0.9],[Math.PI/2.4,0,0],null,0);
  part(arm,new T.BoxGeometry(0.1,0.3,1.0),0xBFF0FF,[0,-0.05,2.6],[Math.PI/2.4-Math.PI/2,0,0],null,1.08);
  g.add(arm); g.scale.setScalar(1.12); dyn.add(g);
  return {g,arm};
}
function buildShogun(){
  const o=buildOniBoss(0x5B3F8F,0x22202A,0xF28A2E,0x22202A,1.3);
  const g=o.g;
  part(g,new T.CylinderGeometry(1.25,1.25,0.9,12),0x22202A,[0,1.85,0],null,null,1.03);
  part(g,new T.BoxGeometry(2.8,0.25,1.2),0xF5C542,[0,2.45,0],null,null,1.04);
  part(g,GEO.kabuto,0xF5C542,[0,3.35,0],null,[1.7,1.7,1.7],1.04);
  part(g,GEO.maedate,0xFF6A1A,[0,4.0,0.5],null,[2.4,2.4,2.4],0);
  for(let k=0;k<7;k++){ const a=(k/7)*Math.PI*2; part(g,new T.ConeGeometry(0.16,0.7,5),0xFF7A2A,[Math.sin(a)*0.55,3.55,Math.cos(a)*0.55-0.25],[Math.cos(a)*0.6,0,-Math.sin(a)*0.6],null,0); }
  return o;
}

/* ================================================================ audio: adaptive music + sound FX (all synthesised, no files) */
let AC=null, master=null, sfxBus=null, musBus=null, revIn=null, noiseBuf=null; const lastSfx={};
let AUDIO_MODE=(SAVE.audio==null?2:SAVE.audio); if([0,1,2].indexOf(AUDIO_MODE)<0) AUDIO_MODE=2; // 2 = music+sfx, 1 = sfx only, 0 = muted
try{ if(navigator.audioSession&&navigator.audioSession.type!=='playback') navigator.audioSession.type='playback'; }catch(e){}
function audioInit(){
  if(AC){ if(AC.state!=='running'&&AC.resume) AC.resume().catch(()=>{}); return; }
  try{
    AC=new (window.AudioContext||window.webkitAudioContext)();
    const comp=AC.createDynamicsCompressor(); comp.threshold.value=-14; comp.knee.value=10; comp.ratio.value=4; comp.attack.value=0.004; comp.release.value=0.18; comp.connect(AC.destination);
    master=AC.createGain(); master.connect(comp);
    sfxBus=AC.createGain(); sfxBus.gain.value=0.55; sfxBus.connect(master);
    musBus=AC.createGain(); musBus.gain.value=0.30; musBus.connect(master);
    noiseBuf=AC.createBuffer(1,AC.sampleRate*1,AC.sampleRate); const d=noiseBuf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
    const conv=AC.createConvolver(), len=AC.sampleRate*2.2, ir=AC.createBuffer(2,len,AC.sampleRate);
    for(let c=0;c<2;c++){ const ch=ir.getChannelData(c); for(let i=0;i<len;i++) ch[i]=(Math.random()*2-1)*Math.pow(1-i/len,3); }
    conv.buffer=ir; revIn=AC.createGain(); revIn.gain.value=0.35; revIn.connect(conv); conv.connect(master);
    applyAudioMode();
  }catch(e){ AC=null; }
}
/* ---------------- bridge to the new Goldstack score engine (audio.js) ----------------
   When the page loads audio.js, it owns the music and the core effects; the old built-in
   score goes silent and the game drives the new engine's stage, phase and intensity. */
function GS(){ return null; }
function silenceOldScore(){ const a=window.gsAudio; if(!a) return; try{ if(a.stopMusic) a.stopMusic(); if(a.setMuted) a.setMuted(true); a.playMusic=function(){}; a.sfx=function(){}; a.unlock=function(){}; }catch(e){} }
silenceOldScore(); setTimeout(silenceOldScore,500); setTimeout(silenceOldScore,3000);
const GS_SFX={click:'uiTap',coin:'coin',deposit:'stack',ingot:'coin',build:'build',buy:'upgrade',bow:'shootArrow',magic:'shootMagic',zap:'shootMagic',
  hit:'hit',die:'enemyDeath',hurt:'gateHit',warn:'waveIncoming',horn:'waveIncoming',boss:'bossRoar',waveclear:'stageClear'};
const GS_STINGER={wave:'waveIncoming',boss:'bossRoar',win:'stageClear',lose:'gameOver'};
let gsState={stage:0,phase:'',inten:-1,started:false};
function gsApplyMode(){ const a=GS(); if(!a) return;
  try{ if(a.setMuted) a.setMuted(AUDIO_MODE===0); if(a.setMusicVolume) a.setMusicVolume(AUDIO_MODE>=2?0.8:0); if(a.setSfxVolume) a.setSfxVolume(AUDIO_MODE>=1?0.9:0); }catch(e){} }
function gsDrive(G){ const a=GS(); if(!a) return;
  try{
    if(!gsState.started&&AC){ if(a.unlock) a.unlock(); if(a.playMusic) a.playMusic(); gsState.started=true; gsApplyMode(); }
    let phase='menu', inten=0.15, stage=1;
    if(G&&G.state==='play'){
      stage=(G.si%5)+1;
      const n=G.enemies.length, boss=!!G.boss, prog=G.waves?G.waveIdx/Math.max(1,G.waves.length):0;
      if(boss){ phase='boss'; inten=0.8+0.2*(1-G.boss.hp/Math.max(1,G.boss.max)); }
      else if(n>0){ phase='combat'; inten=0.35+Math.min(0.45,n/40)+prog*0.2; }
      else { phase='build'; inten=0.2+prog*0.25; }
      if(G.keepHp<G.keepMax*0.3) inten=Math.max(inten,0.9);
      if(G.paused||G.armOpen) inten=Math.min(inten,0.25);
    } else if(G&&G.state==='win'){ phase='victory'; inten=0.5; }
    else if(G&&G.state==='lose'){ phase='defeat'; inten=0.2; }
    if(stage!==gsState.stage){ gsState.stage=stage; a.setStage(stage); }
    if(phase!==gsState.phase){ gsState.phase=phase; a.setPhase(phase); }
    const iv=Math.round(Math.min(1,inten)*20)/20; if(iv!==gsState.inten&&a.setIntensity){ gsState.inten=iv; a.setIntensity(iv); }
  }catch(e){} }
function applyAudioMode(){ SND.applyMode(); if(!AC) return; const t=AC.currentTime; sfxBus.gain.setTargetAtTime(AUDIO_MODE>=1?0.55:0,t,0.05); musBus.gain.setTargetAtTime(AUDIO_MODE>=2?0.30:0,t,0.3); }
function cycleAudio(){ AUDIO_MODE=(AUDIO_MODE+2)%3; SAVE.audio=AUDIO_MODE; persist(); applyAudioMode(); const el=document.getElementById('audioBtn'); if(el) el.textContent=['🔇','🔔','🎵'][AUDIO_MODE]; toast(['Sound off','Music off, effects on','Music and effects on'][AUDIO_MODE],1.2); }

/* ---- instruments (time-scheduled) ---- */
function aenv(g,t,a,peak,dec){ g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(Math.max(peak,0.0002),t+a); g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec); }
function osc(type,f,t,dur,dest){ const o=AC.createOscillator(); o.type=type; o.frequency.setValueAtTime(f,t); o.connect(dest); o.start(t); o.stop(t+dur+0.05); return o; }
function nz(t,dur,dest,type,freq,q){ const s=AC.createBufferSource(); s.buffer=noiseBuf; const f=AC.createBiquadFilter(); f.type=type; f.frequency.value=freq; if(q) f.Q.value=q; s.connect(f); f.connect(dest); s.start(t,Math.random()*0.5); s.stop(t+dur+0.05); return f; }
function pluck(f,t,vol,dur,bus,rev){ // koto / shamisen
  const g=AC.createGain(), lp=AC.createBiquadFilter(); lp.type='lowpass'; lp.frequency.setValueAtTime(Math.min(9000,f*7),t); lp.frequency.exponentialRampToValueAtTime(Math.max(300,f*1.5),t+dur);
  g.connect(lp); lp.connect(bus); if(rev) { const s=AC.createGain(); s.gain.value=rev; lp.connect(s); s.connect(revIn); }
  aenv(g,t,0.004,vol,dur); const o1=osc('triangle',f,t,dur,g); o1.frequency.exponentialRampToValueAtTime(f*0.997,t+dur);
  const g2=AC.createGain(); g2.gain.value=0.35; g2.connect(g); osc('sawtooth',f*2.001,t,dur*0.5,g2);
}
function taiko(t,vol,bus,big){
  const g=AC.createGain(); g.connect(bus); aenv(g,t,0.003,vol,big?0.9:0.38);
  const o=osc('sine',big?95:140,t,big?1:0.45,g); o.frequency.exponentialRampToValueAtTime(big?38:55,t+(big?0.5:0.22));
  const gn=AC.createGain(); gn.connect(bus); aenv(gn,t,0.002,vol*0.5,0.08); nz(t,0.1,gn,'bandpass',big?300:600,1);
  if(big){ const s=AC.createGain(); s.gain.value=0.4; g.connect(s); s.connect(revIn); }
}
function shime(t,vol,bus){ const g=AC.createGain(); g.connect(bus); aenv(g,t,0.001,vol,0.07); nz(t,0.09,g,'bandpass',2200,3); const g2=AC.createGain(); g2.connect(bus); aenv(g2,t,0.001,vol*0.4,0.04); osc('sine',900,t,0.06,g2); }
function woodblock(t,vol,bus){ const g=AC.createGain(); g.connect(bus); aenv(g,t,0.001,vol,0.05); osc('sine',1500,t,0.07,g); }
function bass(f,t,dur,vol,bus){ const g=AC.createGain(), lp=AC.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=420; lp.Q.value=4; g.connect(lp); lp.connect(bus); aenv(g,t,0.01,vol,dur); osc('square',f,t,dur,g); osc('sine',f/2,t,dur,g); }
function pad(f,t,dur,vol,bus){ const g=AC.createGain(); g.connect(bus); const s=AC.createGain(); s.gain.value=0.6; g.connect(s); s.connect(revIn);
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+dur*0.35); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  [0.996,1.004].forEach(m=>osc('sine',f*m,t,dur,g)); }
function flute(f,t,dur,vol,bus){ const g=AC.createGain(), lp=AC.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=2600; g.connect(lp); lp.connect(bus); const s=AC.createGain(); s.gain.value=0.35; lp.connect(s); s.connect(revIn);
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+0.06); g.gain.setValueAtTime(vol,t+dur*0.7); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  const o=osc('triangle',f,t,dur,g), lfo=AC.createOscillator(), lg=AC.createGain(); lfo.frequency.value=5.5; lg.gain.value=f*0.012; lfo.connect(lg); lg.connect(o.frequency); lfo.start(t); lfo.stop(t+dur+0.05);
  const bg=AC.createGain(); bg.connect(g); aenv(bg,t,0.02,0.3,dur); nz(t,dur,bg,'bandpass',f*2,2); }
function gong(t,vol,bus){ const g=AC.createGain(); g.connect(bus); const s=AC.createGain(); s.gain.value=0.8; g.connect(s); s.connect(revIn); aenv(g,t,0.01,vol,2.6); [180,283,409,561,747].forEach((f,i)=>{ const gg=AC.createGain(); gg.gain.value=1/(i+1); gg.connect(g); osc('sine',f,t,2.8,gg); }); }

/* ---- scales ---- */
const YO=[0,2,5,7,9], IN=[0,1,5,7,8];
const ROOTS=[160,151,142.5,134.5,127,119.8,113.1,106.7,100.7,95.1,98.0,92.5,87.31,82.41,77.78,110.0,98.0,92.5,87.31,82.41,123.47,110.0,98.0,87.31,82.41,146.83,164.81,130.81,138.59,123.47,155.56,116.54,110.0,174.61,196.0,103.83,98.0,92.5,87.31,82.41,146.83,130.81,110.0,98.0,87.31,164.81,123.47,103.83,92.5,82.41];
function nf(root,scale,deg,oct){ const n=Math.floor(deg/5), i=((deg%5)+5)%5; return root*Math.pow(2,(scale[i]+12*(n+(oct||0)))/12); }

/* ---- adaptive music engine ---- */
const SOUNDS={"click": "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tQwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAFAAAE5ABVVVVVVVVVVVVVVVVVVVVVVVVVf39/f39/f39/f39/f39/f39/f3+qqqqqqqqqqqqqqqqqqqqqqqqqqtXV1dXV1dXV1dXV1dXV1dXV1dXV//////////////////////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAOFAAAAAAAABOTh0UcMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7UMQAAAegK2TUYQAByqGslx6wAABAADZO2IAgAIYeAAAEEI9nkwAAEBjD+JwcDCwffLg/BMH8uCAY6wfB+D4Pv//ygPh/ygY/85y4P//+UBAAdgEAALUJZzVEqyCdbYalvwwTxXXpCABH0sLnNMx1FJMQI6jHjoAegmk7t+jzkCeG4fipQ+aps75odpqOlJHMDyWy2TTosejUqJ5sZqH4uur//3xVQeSJz/ji////3WUpPqTphy4qn8sWHLDp0NL//5VSFZlAAxaS4k5QlhP/+1LEBYCLaHdBHPMAAWePpi2EmCh4ymogx0p1QvFydL1WvACNkjHOOWSSZhwUSpv/5NCZU1Ekki/OOaRIkQEFHNXqBoO3NMrDcVh3DpUmrBV4299Hcp6FqDuzThpr2qYepu7/e4KJpIkCK6aRlh4Usya/D4gD4pnXpMoWRBupKYFkexL58fPOkRvLEJ0bv/AlijekkGFWyUFXkyLJUkLCVLllTpd4sCqSGlEqeU+0ySUxjh4BmuVdVeK9Cj2v9FVQyAgxbKslrRuYni87PJ2igP/7UsQIgAsc5RqqmG3BZ60eWeSMCUWAVHPRJYKAQCEoz6dFtnK5qrRZ2/OSYK00jGPn2/VdgzfeGv/0qTMal/s0anDwwp5AiSuw0WeIjx4NFXHSPOq+VgrlXV8rPAgAZuDr6ALQDhGyecKgSxqXGKQCDGq6hVKMK4VJQokTKf61bWaHV1LY1DOJh/GClnPyYzbIvCoawqTL99aJYybNsrD4oDDWaw/1Um/zL/7SDUmn9Af/X74rmT8YgLowDMBKPKQHAQas9KKhDJOOpvJ6JJFk//tSxA0DyUBe2A/lIIG1kVrCvsAAbUCtEHbRhTELBR5fJQg5aJnyjrAwQBkFxi2rBVLFeqlRVH/W7+/Ko+3ro1ZFTyoBP4eGtTFgCGQxmALgMH6B5jAoAQ8wS0C9MCbAgTAGQDgwDIAAAgA0CgBESAB2HwC80HPoygG4Vj2JIFHSYLhFKQQMpi3CXmhLcO0ReudpEithmphy/mrrGztqKX3XaoR46f3P/9H//2/7f///8mpABAQwxwAAAAAbDIyYIIiwDW6/cPqrTH/TSxrz4/7/+1LEDwANgLUjObaAANyFU5uGMABcYlhLdNaYbAWkQL3QiZhdhrGzzybm6AckegwQnxH+yC3Tl0xNTJRt+yHzrmJgiDf3JhUAgkHTvuT1gsWaEgl/6LweJBIDAUkw9///2hIAgChHVXZm6wEKNQFdgEBUBA0JT3/8OrOxKdETxMHVhpX///w0oOrETxL//101A0VDSgVOiJ4LVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==", "buy": "data:audio/mpeg;base64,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", "rank": "data:audio/mpeg;base64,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o5HTNWWpdlUVXU612X1f//r////poOaEDEIAFyoHQzgcoqL4h5Pk4S5qz///////t+///q+uxdapAFq+//tSxFEDSm2jGEiWscEttGME8NE6S7dDcGPGZo9jwE0eiMQx+Va/6RZMVS0ZjCP2j//9j8VJP/kTu3/sd6ulr+gUTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LEX4PGAAkTQwxAAAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==", "open": "data:audio/mpeg;base64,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", "close": "data:audio/mpeg;base64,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", "coin": "data:audio/mpeg;base64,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+9DlVSVWdoiDAAAA8P/7UsQEgIokxz38NIABOpmlIDSOcRidER9rDlCgJNCnqf2qmsaRFkRM/GdQoRSSkset/KUrTIRCKg0RItmqhjvvI3///1pSlXU75JVs7mktFpEs0CqTx3N94WAhV4kFaAIZiQwq/xiunSoDWPEJF5UFmzyZbMJioGclxTN6rJweCwLkqEHwiRGj5XJfpocalL7sWYrTTJbk1pKmxAsrZCCLB0hzYVGlYfXPf+kBJyNwAAIGRgtQggnV1dbn5VDFCHZUqjKj7EwxspFrCPCwGIBC//tSxBKACJDRK6EEZEEvmmPkYI+AjwVvVrE6pvYg9jf0kNPghVM1JmNg4JM3dCHU///V4cAACgAAZSo+kCpi/5h9tv7MWqUaN5DyD6UUaRGnhKrRh7ZCWetG1aUDlMg8FeA2HRgJk2pS1wwdFIaqM18uhBlzFiN3+r/rS0v1//0qCc6PpFSRhe6qXZn+3tQg23UNRxLIgvOoWmGpNscIRVaID1VpKYC0pFBY9b6W4M09cFfamGMSEgqNJDQOkopt8sTkHufq/R6z9Y0NVho0RjL/+1LEKAIJQL8aJJhpwSyaI1STDPh1zS/M8TcvtZ7ZPMZCRK46Hs89nJtDUUpOLAFUs8dmPum4UMMhObPDbWdIiZ+lQTVJhDYYKYZu3zPUm7hX93f0149nIYpVIg2IR8uG2JL3f5WV0RYV1ChHZOjb64ulGFkAcv/0uCOBSNjgozmeZY+gJztLnv1KUi/zkjm+opoQGkGSRZLLH6HxX6fJP9pD+V/0gttKLGo4ceIXtUW6OqOBVIESYDBQa6gjDal1UOZCsjlNulGgpQNGjQNElv/7UsQ7AglkzRgEmGuBBI+jpGKM6OfEpUOqTPB0skrNfxKxD/+//6bP6msVEAGapARYYkWJqsao1JQTky6sCDwVGAUWNBXCoCJAySfX6AkBSP6yISHlRG6EgSJPi5Yk+LGmVpFgL/CpkJdDPj3ckFQElUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxFKDyLA4/kGYYkAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=", "deposit": "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tQwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAOAAAMPQAhISEhISEhMzMzMzMzM0RERERERERVVVVVVVVVZmZmZmZmZnd3d3d3d3eIiIiIiIiImZmZmZmZmZmqqqqqqqqqu7u7u7u7u8zMzMzMzMzd3d3d3d3d7u7u7u7u7v////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAJ9AAAAAAAADD1DrvijAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7UMQAAIj8txwAgQOBTJbl7DMlsGBUSndP/f3cQAWEi8JF+mhiJHLiQPAfOBoH48ODJsivkOz8XPIMvl4rIHCjoPlH8Bn/lwffl6w+ILiYYZLxOD9x/ggAC4H8Pltti1pIqqSWnSn/CdwLFGfTYmYy//9/JONXVuQ8a9OztddIRgg229b3mzv3blrhJ8KXutvZYTnFwIo4XYtm5Frlmt7Qy9pszn0L1HfHxc8bk1YhNWdgeIVs0CU045clXfzCcz+FhvofMZxc3inUa8kUcfT/+1LEEAAOJJk74b2NQX4hJ/qGUAGPQhVkoAUB2liGaP8XA2TmPo09hxx9YttbcZVD4C58idVkhDXHi+d5fZ0+Dx002kwJ2Grg+l0QVOeKjnQgWBNr1h5Sv0WhaoqH1jxHMOODz/Qzu8RE0x0CX6gRLRk1jyuTIthUBFEwk6qQ7ulhKPDowYLiUrO16GkehZCupSB66ItSmWb39lel5mu7MtslrPrTMjpIyMLICUq1nYf7votv/QxpI9+LYTXsN0yxvX9u/+obAYDAbbSuwyK0iv/7UsQFgAsxjWe4E4AZi5mtOwaAAoBALAkDwD8b9hWymj56BsHgMopxpx5p4jjc45XPqfV+NCB759J02w+e/Putqqp7Zhlrf9TH/PPPM////68zzDP////zCY3caDhAbjdoQXh3eAiIZVREIjqqaggoAhUIUeqXxIkCDgw9A/C2Lg8HILThoybNUoWFuthoolByKh7A9IWa47xUpijRF7cujZr4idRu0VKQ8M0qTfjhVHHhL/waPNFVnv/SMFi6RRQlrI//uVUJmQmZmYd1RTKM//tSxAUAC32HgfhTgBFlEe17noACNrQyMRpPMirTqICgkBZY1UITBwoEYFzXaPkzxx8445yBjGDhg3G9Vr9yDeVIm7Wz7mbUmopo67NfmM/zi55j6bqn//9bTjp3/P+Z//u3/mGSrBM1VVKmKgDR/M5SZVcsyThk5Qoby6MttX+B4sMuDolVVZmVY9gU2fnardcdov9t8fKqptKebNg0s6IhMFtqA6oEBTXU+AHVl2v5tEPiZAdLZM6fi6gw7//JKgeICKhDKAVa0qictuxPC4D/+1LECAAMNV9j1NKAEXmwLX8CcAF3GBHqXaCYoLPNshjGdQFFxi5St1kkWmhTGozZJxQejkfUpTVlZys1xFPKxS3QWNLm+Urf3R/q3dHMY11e9WzOYyZSqWZhIaKhIGj3ywdFn5ZIBYAABd3d3SqWsbEjQMQgPkD/7Q2hpdFHjJYHg4JWY7j5ZyAThAEhhiS7oXZBUIoTjcKUtmlGrUqJbnnq6LMvTecLzMxb//+QSYt2P9Gt/TrtbmK9vdv///zzSZB2GgCJl5llTBVZ8zhMjv/7UsQGAAu1X2ncVAARZCTq+ICLiC6RSEQ4rfYO4f2QN5QQcdCi0ioSmm/9bXcqq2Y8cxzATgBhlxMTSr3xMt/UJw1f/HNNds3+zXzU7fx/6/////rw1P3PNM0ccaakmrHBxt//8OxmXubuSQgACkHun0y9x0YsYqgdOHYq/Ht/GwdC49B4tXV3ccWTbWqxxaDQGg1p1kcszyCE4yRy2pgQEY5bsW3qybIkzyfXavYTUYpdixvizxAGHwAln1U8rXirvMulQEQLETmaIZJGwyAN//tSxAiADLFjUdQSgAFvmex3ApACFggH4lMrM4n1kVQYxi0IVzqzFQc9VOswoIAKKlMhzHLX1uZFulttWVXEspKvcrL2uiurMvp5aHZjMTESMVReQSM5WUhWzo13EgiIx0hOqZN2leDJICAAASSNJpxJBAIklFH5f/3dxIBuOLfE0aEV0QP8liSm0ZHUryf1HI5I2IAwJgAYIHL+5iuL/2ATJ5wr/bjmf+//W1Da+rLNZ1rtCiYnP0L9OVPzhMvs+0X/QH0qCHAIiIUjQiQiiLD/+1LEBYAL7Ul9+CQAEXGr7XuSUAIQEQiUA1t9EuwGFHwV67C4RnFIdZ6UHY4ri6kaeh45BUQyplahMdiwPg2MjiGn+X794T/2n+a6/touKSvv7m5///+KRKSrf+Y66uP/45eve8aflIIPEyFTKkMAOrPa+IJNfkCzzoIikEQCCI4UDxjhMFswtYsyK2PUrCQ4agmHSCQstSprIsIRXpdylKZUFbK2pUNtyuxIuOKpWZRFpeQggRdv//8lVZiLQ3/oynYTD55nmJiaUy1Gqc/w0f/7UsQFgAnRXWfEmE8ZTiuq+BGJeL8JRqpRUCpkQPPHQajFer9evD8oGCmZ5RCiQtNPytKJsnZSmDOzS0q0OYrd/vK3r76yGRJffm/9Sstisan/ythXMBDXC8vN5SOAG9HyjJQlXRMP5BZhiAw7hBBwu7E1E6DhXEEKE0kM1OrxBwpxqTO0qs10lUDq5PrupmS6fpTQtkKlJV9uWsyGdDICR2qhFbL+/Cw78qlWd3aIMRgBVWbvVG2ZrcnAAIjwBfDhZJ2Zqx4EsD5xV0/fPKnF//tSxBKACoCzX9RmABIBMSv3CrACW7HB5Sdo4yfvHB42v2/985PZMM06d3qZ0zt5ve27nrHn+LAgTKfv//3nEG/7Awsa7bjRshEopFIoptyNvMKsrmYjIFB7uVAf2aQCss6zBN9mJwiVSp63LmrFTpOzQ1OnrXH1JiptG5x5VI0m7Sk6o/maNt0MXQKTRil+7pyhOmPnzZfuZpSDNnbPurdX3w63vXtufW3Mtc53TeVWuf8jccv9vxd3VkCa/sj/v5VX5qoAAAcf1gFEAAAAACH/+1LEBgAL+N1buBeAAUuQqX+CYAAAD//F7NuU5lMPz0E0SgQpdn8wunDcSI9qqB4XypYkuYefHYWdkhZrNqf7lvTx3B5q2rUZrf7eQNUePKwldjUbe8fX1lnvvN96/u6CSlS3HtRUCSVaAqZuxAAAAqIakLjzPkZSSgf/nWBAZPhtj9pxD+kc3fSL99eqboPuzSQcCZ8GgOhRM6DITJWTxUyJWBxjp7PyRNA1PtfA0SoUAtDHJKgqds//fViJqquyBJFIuxcGhdpk90NlhhXD5P/7UsQKgAn80UvhhHoBOhWoOBSN6EE4BjBQGX8gbEzCti6Qgs6uibsJIqKwCT0vfjdlE6mX/xodcPYtvSNjDZ0CFLBeRBlgXaB2M9pOy9kaCs8PESYAqBuAj0AU6Z27CGUcaY04yA2v//+5FLVL+5dmWs6veNsdPiPFf5H1Jaxp4gUBYxkCzAfKlbl1PjgZNETPPMgudWwqVfysk3d9ChBqNugAIENVcIZO8btttaptPjpANIZNv0HEBiBmdjhxIDQR3pLmfkCfpqTOS8gNuM4k//tSxBkACZ0DOYEYawFKoGYwExXoYft5nqXv9EtyoX8htl5KRUY12+XZUxQ9PGLUCmxJQAABimwswzzpTaWv5KOknXgXW53k0aCqqkqqyMM8waUt/s41BY1KzbKrtEBAeImFlRHpvOQgeNatnRysnEld2CIuICzRE1b21asYnxqpHooBGaAEjsx4x9UOx8x7aSdG2BS8eIvHP6SCxpEnmugpyAcBa0iJzz+4MZUP8rxj94oCDEFrz/rLDDBj/ja+XfuqluTCwicBkqNas2R//QD/+1LEJwCJrQUlASRwwRSWYqQ0jhANAANYUSzqzbcP9V1VY9YiJiwJGiEU5UpRWAQr6vmomGamqwCO9ZvUTs37H+rarGBiQ4PU9dYSPdHzpYl56dOrv/lToapMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg==", "ingot": "data:audio/mpeg;base64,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", "build": "data:audio/mpeg;base64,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jFQAbC4AYgjS0k0jeTAoHHnSRMUdtlIjoCYWphpLL9InDSzbRpA5FM9MvvUUErOBiUFGFzMhynEorjRcPPE7syjwk////////6wJ//Gm/6EAChOsgCLDOQypkxAgC/BwDMgY6kXbBnMwDtISkXI5is7DXYM6S6vkl3VmQ//7UsQWA4n1Qu5PmEvBHQeeSf4MIEOyEbr5bb8ZJ2wpyOhWYbqn1cRhX4R//9P/////qg3/9RH/QeZwrgbuYDwGing26Y6GxhMIgYCJhs4Z27cIzGHQPXIEXDYd2II02LhIebMKaXWmLEWgwEioLH0GpdT5GW/q//+tH87/rd/WPk6F5TB+wqg8TJoxGDUBAUXhX09ktjsVmw0MLF6EynhLQeuLw+tmYuTLz4vjtyjqFdhj1dDdbRxaboaPhSjOcd/mYq29H//////+gkTx0BKs//tSxCiDiXCm6g/1AQE+qF2J8Yoww3sM0MBXAJh4ASXS0OSv1hHMof5Ke1ZRfxzm5pTchIhq6ZKx+tGOrdSKPHdCq1SMRZxnJ1UGDPzpgDqPsor//T/////6//8M3/RVAA8zh2gdUwo4EnA/ocM5kojMWiNQOGeODkDKLClYLZINF3bQgySPvUWiHUFi12UEyErZlIEJUty2U7opJX//p/////9f/+D/63f1hKo69IELMG3Ajh85YaP4xmnlUcmLUJeD5tyo6yWsqvTlMQUGPMf/+1LEOIOJZUDyT+RAwTOXnc38oCA0fSw+8U6WMNhyttxS65ePziBQSI3nKNofAqb4/9X//1/yw//W7+sAABKk68oCQMH2AGzGMIFEoe7GnfoCb5BM4CTYI2gY0rtlyFZEl+/G52vcLLTiJekIxJEvzSu+Fuc77D9tNZss7Xhfn9l/q/1/6/9f/ccZsFqmGRCQxhnQOEYJYB+GAoARZgUYC+YCCAbgUAUEgCgUAAE1W3o6SkxlFoUEYByMoMRB6VgOE85ekHMK4isiOZ7WhZD6pP/7UsRKg8msvO5v4MDBPRSeAr4wABCznnaOQKzaKIkFgtFg0GgsDgTAIAKJTxskXoW5RR/0HxYAMQEjDiH/AIaHB5QIGBh3+aSojrVM9v/4wGHWATzLnIVf/+GILUAYjyIyrDM9Vz///mwC8U13ZLvshUFZ4uV/P///4HUHkUsedwFhqBhz/sqeb////7FJY+ku22ky50YS6LivF//////vP8/5+HJTcl1aNTcqtyn/5UAjFDjwAI0bwhQhxLnNWzKY0nFiQ5mjf2sTMzahQEeC//tSxFoAExT9P7m8ABESBuGLnjAAsShsShqDXEQcER75U6VysFZY9wa/xLO/g11Hix6JeVOlXfLHi35U7xLVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=", "bow": "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tQwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAFAAAE5ABVVVVVVVVVVVVVVVVVVVVVVVVVf39/f39/f39/f39/f39/f39/f3+qqqqqqqqqqqqqqqqqqqqqqqqqqtXV1dXV1dXV1dXV1dXV1dXV1dXV//////////////////////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAMbAAAAAAAABOSmKMzvAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7UMQAAAixAW6UEQABrh/zNxiQAnEgACC5KY5DGMYxjHV6EIQjdTnO853//0O/8hPoQ5znOc7zn0IQjHOc5zn7//+QhCEapwAQCDv8ufWD74Y8o6CAY9H6wfttkckct0lkkkcklbbAXCuSDzJKURlKNq5xYeuK65M8rRABL1Yq8XFVDWxsrm0Cz3a/vSThdU+Pdb72D/72n172trpP3IeptJx3pp5DY+E8+xdUTuT/qNantePa+qsmGh0WBZ6xtSfnxdR+EnkBcDBAIQAELzr/+1LEBQALxP9l3PaAAV0dLPzzithih5Nw4oxOmSEZ50vVa9N0NwTQumB4KIrRRnRpNUVooBbS6k7mRm3Kj/SNzVHMSUS6kvOFJJ92rRMSMvUZH1dBLpG5qrV9T9aP0a7TJ/nd1TVFXJXni9jBOTuhMZ7B2Ry+Bz4P5CIzeh3SR9woW3gsJ1M7UXIgWN4ngoxB6zrA3p8lpwJaOUfx3439G8VC7x1ugz9/R/KIbp0Z7FsKtI1Ar9/ljbQkPY3dnlWKWgCwYFAQgA9eHlyhlc1VZf/7UsQIAAxFQU/sNLEBe5ondZaO4L29ag7XFHWgW9bW0VlbxWLb6gbjR7qEGNuYgTE8o3mZh3GopdRMP+EH7ivhIf9+op41m4SFugDBp2dhV9FlR0EnatStzOv9DK3+WZ0SxlFUfg0qHxBAwAApAHtyrwxKwImpXDDW4BtDKCZ78P/GFznOYhaySTwIKrNQntZylb7HO/uJGSNItlBzEOFs2CiHk+gFSV2Fihzpv41G3mXytLk0gtzJLsmJh8AnlT2eyrkf6wCEgBAEAAfL8qrp//tSxAWAC7jFK01lrwFtlGQhrLXgBZcNIpbPZQ6Fma4J6lfYRKQ9QrGJGuM4oV0KCIGs/dGB4d1vJuJwMvbcfulgp2ct4ScB+KT1HQUIydR8JMf5iMrxNvWdbqHEUUqjESlJ8nIV44QEESABs3blO6Bl3iDkXs2IGBLxWuXxCH0ND1NUSnLmJKIeCh2Ly2XQ0XgTjncqrYjnYeavGM44xa/+rYGpj+mF5KbVkiCSnugk3H5n6K/Hq+R+z////////73X1Tbc3FSntAzir+AXUrb/+1LEBoAMGMU1R7BpyS8LYoBkmhA9r+AkGC9JCDwMi0ZM1EIppqn68On46a2IvekOXikZwOH4oyeYEdzQUZHNT80eKTymjyAAcMJFhAYoQEBsIDglFkBZEYWkLTo5UciSdJUjgp6VqlTVEhJRMMFAoGglLbJxdoki2DQpEQyRnhUVQHyUiGS4wkbC0aLDwVAQSSEjQVAQqZCRoKGgqRBYiMJAUUArHbX9LXt0i6ceSft///6lTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVQ==", "slash": "data:audio/mpeg;base64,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", "crit": "data:audio/mpeg;base64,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t2dU1znhVqnkUIkTvbnvyuJacRBxFSOWhYvqLVcr//tSxOMADNVc/wHg7gGFs1/U1AqwpEuxqmWehpcxV/9po//qp/6aKv+qkS7+VLJaf/ZKv/7TV/8rp/tNR/8rpd/80sVo/+VU//aKTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+1LE3QCKqQz/BRxRwV2zn6SDifiqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7UsTkgAjU4vqhBOCA/4AcMBCNdaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tSxKGDwAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+1LEoYPAAAGkAAAAIAAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg==", "hit": "data:audio/mpeg;base64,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VVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxKGDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LEoYPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==", "die": "data:audio/mpeg;base64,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owII4EMUTgRnQR4QYpnBDPj6W7Ovtrp7Fq+zm3b57va/1YY0mGHJ4wUma1ohG6gy5GwEiVKOFIlDDWJvi5D49qSL3PnGhVCSSk3pMDAwtJ1dBg0QDWTflBR6OKuHuFg8yvMMQng0SI2CZwUSTpSG1hEUjkgLA4HeyJBqJR1Ejx6IlND+fYLSUj/+3yhT7xs8/Pzj65P+2RKUJdThw3T/Y8jeVrvl+Ry9vPyL3KFT+8C/63ZThZA7lnaeI6mSO1f5IKFr1O46lRRMLd0Egf/7UsS5ggnURRAOJGIBDIIimbSYAH9HcctGkWoha3W0hUK4fytetCI/Q91K89UJGYJBoDwZ7qlZYRe1be7guUsLM5Wwr0W1Dt7SxOJBq/6ZVGF0Y/lv9jmNEEoP81t+Wt/S/sEzQ3uTdzbTS2fLlTB045UNL5Lt0WEzo5NCA6hKTslU6leEqZdbLztxyTLMu3OxqD4jEQtsq+9ED9a7a+IUt+iTMwTEZ38vN6VjkyNrFQaEQZRLQX0m5gxyuOld4jr7vY9H/d/1r3stgXfpy0CF//tSxM6ABwQPFy0lAAEvAuIBtIRQplqHAxwygKoKMpw8awweDPOjijucKQITxy3Cu20qzu921pzMs2gmgo94L+1TSU6uRIsxN/i0SVzF+0q9y/2Ga/vHd/m5TfL9zr/w7/n97m5sfl6wTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqAAFgaJBtC1xrDlRp/naf1/YdAIBIkZl5kiRIkSJGqqt/eaJJHEiSVUpf7MGVVVS/6XX/+1LE6oNLZTsMDjxgSW4N4YmkjFlVVb/6VZmZmY/+N7Mqqq///1S//LvGZtmP/Zm2DLiCsgv////isQo4KG+6E0N+KbKaKxNit0xBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsTtAAwNGQoNmGLJVgQiWaYMEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxNUDzN0i/kwYa4gAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=", "hurt": "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tQwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAANAAALbAAkJCQkJCQkNjY2NjY2NjZJSUlJSUlJSVtbW1tbW1ttbW1tbW1tbX9/f39/f39/kpKSkpKSkqSkpKSkpKSktra2tra2trbJycnJycnJ29vb29vb29vt7e3t7e3t7f////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJALTAAAAAAAAC2xvLDMNAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7UMQAAApQW0R1kwABepsrqzagAgAQS4DLFWcADjagOSI3ljOGLQJEIpqDqnWOu9nbvw/LyBAgQIIY9kCEQYQIECAWTJkyZMmnYIAgCAIGQffg+D+j/Tg+HwQDH/0f5cPg+D4fBAEAL1qJPJBAIBQIAAD9S9Y5kMg/poyerSYsCphBw0/REBwEy5nXNY+BKAJU3ACiCBuX4IRGaRdPESPQXRBA3VN/iKKj1DR7/+KpEPh8VHpn/+aQiqMh8KxCSmf8qEgaEqoAyUgAY142x/H/+1LEBIJKsGEe3eMAAYUcYYH9nHjbjGeiYkZQY4hiPhAGA+AyYIAJZgZAMigB0tAwBSlUQRrV62sJtuSSI7ryWHIglglUx+oo+3N/QdIGnjhABSxOJRphn2mvb1yq4p/40yFwxvNKoexzEJAtAwQ0D5MgqDI0UwQiC46HDEJCgSAh0iF0rC1xg4U88vi813CgcKTxoIQfAFA6KgClmcbDUeLlCQ6D1h4wvoSohqUO+v9v6uub//8dElo6NlqNQz/xKGoAASIszTqRDMULYhjOL//7UsQHA4qcUv5v8MOA34Sfwf9sAAEQxBYDXP6ko6MRzZIUBUAMohUwaIxAGBoFwGqZmzDWXPrDcmnaoKq2ltyiT5JFsyiguYEdnrf1/LCVPX9EaZ+v/q//+7/UaD97OmpZKpRpgB7mKiFUcsfmmjxkwWBiZWhnzsw9DSl3aGU2RwNSR7jq3f/7f/////2f7P///7Y23bc5Po6YSTFrgCMwdUANE/ETHgywAzOeDAQiW8MYWhU4Ltk/RjT9Zjq04KlRCMDaEVjBowZc96IOreTc//tSxB6DxNgc/A/vAkEck94B/Yhojg0EvMoJjDhIDB7LIf+1lObOUhClYU7L1ZWVpFWjOPkV+1mtUJO9f0jfo///////0T8ltPQ5t5EpMdiDAzCLwXo/jROZfDYlEy0eCAlNIIBVrUWWWCUUBqDGsjFUzASUkDaIfhKtJ6mwxuzj5aMadL/2Hv7v///6///3f/+k/J5PwNpJPOTHORBYwo4HPO8yQ2wtzQZ0MnDcFCoEAEDApNULiYqRAWCJEodVEbyOkS1t2XJ7eNUxzWixWCn/+1LERYPJmJzsD+xjAVKTXUH+IFjuhuNyjxfg3/mvkjUc0f///7f//kv9qj9Mndc7o0d2MIfBjDBPgPU7WINmUTOSoxwREgJVVTJxaaf/YLnljYeTIIMeQABqi0tcqjDAiOBCYlmkkwXD6/6/+weI7v///6///3f1nw8I3Z1z5TGcfuCYdF0YLimIguEYOhYDC96g7VoXYnsNwIn8xqCQR7UfhzUFP6aKOlN13zRqaSHCh/P//wob4Pd///////uqP1GKkTHhW+ww84HTMFFA4v/7UsRSg8mkqOwP7GMBHJYdwf6MKDoIE1tGMyKzGwhiLMlAXGxpqf8ZbT0n/jyV9HhY3Oa/EeaMLDxaDT44R+iRVrC1Ha6//BEfEV3///9f//7j98B70xwFq7PmDImgwkcCYXCQQV+yhkkBxTBsIgwdutDjxFZiDiRNhWeLCtXsx1IJElKJExEbYcMcegszT9Af/2//////+IO9v//0VT+/hdAyYlj6M5yUqpQxIKTAYWAgNSKbm40VrCrkUKMKIMHjVxMIiyCjCxxccImdXiyW//tSxGYDybCg7A/sY8EuoV2B/hQgQsgo6R6GQbGCh2KJobQo+Iv//t//////8JDvt//+g/aRJ+NNWSAzDOAFUwL0AQPgXNuEDoJQTSAYY8MwQbFFFQRhJCXEoAEOhgExDus4oBuhnVCzGrPRzEOq3oGajn0X/t//////8432///QAABRpO3IMFjJ4xsQ4pJ4ymEcxBB4wgA0IBpJlZ71wFUm98dqLMHYFBKEDuELHar1dU0kOh1c5KuzryAwj4PBS8f0f7P//t/2/6D8sAykxGb/+1LEdwPKEQ7sD/ChATWh3YH9CFgKXPtRMkGEg7EFrvITCwhO3XyiJ716G1lVqEtv62NqJ1jU3JsRTQWCTMy5kqPkv6j/7i/0KL1zH9H///+3//6KP2CFhRECenMrBjhOYCIF4WRNlhyAHvsknGScNGrR+EOUwOdn3e65bEt8u9Rhs47xvb71Q/0vt+WyHYlBm/V+7///+v//9x+ogiyY8qArHhSgAgpuqR2YcdiiCR0JDcJRVaZAL0j3S/fTJ9FbpuVr3n/8u++uZV+a35uf7f/7UsSGA4k4ovBv9EFBFxRdgf0YEP5JSbw37v///6///3U/UIVJMTECUjWzMcgHEq3LRe6NS4aETCDcCKl9CfMzUi/7dpp5WRYZGgv1CD0etYXIII/Hr/JFZICVh/d////X//+4/goK9MC5B9TucNM1Fh54BiLsQizyCHsouxcPVExe64uP45UkkdInngm3HHqUUPeqVL/HLm6nDfkUFl4Co4tRE8jR////t//+hT9zgRQwBAFQMAXAAV9N6p9l8LEYdDURgSQScTjIawyKyV6u//tSxJwDyMSk7A/swQEKE52B/RgY9BZ/0J5OLgloCQMS8Y4OLJ3jGfRJH6AQYmUYLGl9H///+3//6DrbA4kw84VwMRCCRjBhgUowGwC3MDVAezAXQFMwAUAgDgDARAAhEAAqby+reu1MaYenmf60mnmYl509bsYtmjZPT90dPlfb5R068N+swSWTNVg/pSSLBaLRYNBaLBIEwSACkT42MgQtyij/mJBhCgyBAxx//AI0OHk0Ay6r/NJUR16me3/8YDBrAJ5lzkcv//DEFqAUB7H/+1LEtYPIWJjsD+UAwSMVXYH8oBgZWHM9Vz///oKQC68pYehNAwUPC3LEP///4HU3kUsedwF3UDDn/ZU83////zkOSz4pNz7SZc6MJdFxXq//////3n+f8/DkpuS6tGpuVW5T9HvKgEYoceEWbysAMAYRo1sR0JTrRkuPKPCIOrBUeGpU6JQ1BrljwiPfKnSuVgrLHuDX+JZ38GvPFj0S8qdKu+WPFvyp3iVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsTNg8kAouwPpGdBTxIeAr5gAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxN2AEzD9Q7msABD+A2KLmDAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=", "slam": "data:audio/mpeg;base64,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VzTZtmAQbexoqW5w2YysJ2fQC6VL0KpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqoBqFARJBgIVQwEagIkgwEsAgI1ARJKAiYBARhQFsKArAwE0AhRhQFYGUmAhRqArQolgP/7UsS6gweQPwhDBGwAoIBgzBEEAKxCooqEcFFQVgFyCsRcU2E+F4rh2Q2Kbi6X/////////G8OxNt//F83h3HxXBXhXRXTcjotTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxOYDCqDM9AMYa8FKiJ9IEYwpVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LE1QPM1IToIYxpWAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsShg8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxKGDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LEoYPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsShg8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxKGDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LEoYPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsShg8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV", "cannon": "data:audio/mpeg;base64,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", "zap": "data:audio/mpeg;base64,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", "magic": "data:audio/mpeg;base64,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9g2xVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LE5wGKSN0AoaRpUXsQ3qA0jShVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsShg8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxKGDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=", "fire": "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tQwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAvAAAnLgAKCg8PFRUaGh8fJSUqKi8vLzU1Ojo/P0VFSkpPT1VVWlpaX19lZWpqb291dXp6f3+FhYWKio+PlZWamp+fpaWqqq+vr7W1urq/v8XFysrPz9XV2tra39/l5erq7+/19fr6//8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAKKAAAAAAAAJy5j68/WAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7UMQAAAjsF1U0wYABpxMwNx5gAAACQAEC4yoCAAABBEiXr1iwEIPg45YPjgfHAg4SAgcwfPlDgkBA4XB8EHZQ5rDBcHw/xOoHwfy5/WCDi59Yf/lHLB+D5/+CCA+MSTWZqBIRCAICRsQL9cmIxIWqnNnYElpmeajay9yz7gIOKPDkAQ9FN3PrMw4CSJG/fD7nR5pxRcb/edmtj0LlRM8hJQIDTAlGhsNA55hAmYBkiwKKo5U88RkEHBReXOUu5d00uO12iyqWyWaogAElSCz/+1LEBIALcDOFvPGAAXSO8Dz2DHjnMLcWJLPWqLK10cFpmYWeGiVgUCIRQKEwAMOCQLHzjj4noCYowYw1BYgkHwuPHBuKGRwOCzzVsICBQOnlVAalTceg8hDhaH1JJE7O1CTDW/++pIdpVmMwAABKcGWBEAmB6gUKgfENUNz0UipBHwfQrM2mSsv6B2OLG7VK7HQio8M7JStQ7gmg3cAlVnHAA64WErjzoci4dMCJ7SF6TK6hK1ZivS9ghpQvbuqN1WX/TbttdkgQAAE4wESq4v/7UsQGAAuwmX+sMGPBexpwfPSMsKixuAoQwOicwiHYqlQBywsHGZi5/2WGjQQHYGODclJK25g4Yf9212E90HdShIptRDBoW2lh4bHGYQvXZqiR4Nj0kHxe99EICqG9QQXilqUW/tOYZ5VDMSgS27yfisJqJEf5MCgIAeICZQXEYUDR46mgKHKYSVS5MhlX0dw3ZGOOTVPlJfBVrNzfOFC7ykhq5v9bJeLxSIhhoSjO61Kv3QbaseKtigtqKm3ucuoxSRVj1Tb5pGSCAAW6HYxV//tSxAWAC6h3faYkaUF7E6+88w2QDHAKikAQfmAREYDCxISCUmeNEwLzV1FU0KzOrVCEpCYMGkJmcoZOGMR3BJ5qsUE5IlYuDAxl5k+DTDbUOlyAkRFHPSaJlTJJQcEQ//ngkhfzmgTVjhSIQAAJTuKF6ca4aSFoad50vDjJ8lkcuYYiFyks0njoxNNy4IJ3qQI5nKewT7sT7oxJ1TiFUx8kACIFbvHGjR40TIKKzU4JHJja+gsLFzryEIqCgjUOoc11pd3pM1tsgCBJScwgjmD/+1LEBYALkLF9phhsQXylL3TBiqDcyCncBkOQclAs+Pq4sGmCgSZVQXQxai6aMF3JBh3iA1hHp41UhAp1J2Rnu0H1syS2VhCxp0G5IAE7mTj3CYat4oUScF9cVFCcdu/sVMBFm9bVLZI2iQAS3c6O4/jAEAzHokD246ERLJRQxwRyrkaDK2HpZUUnoAgIC2e6qMJh+RNuarSh5l0mTWchZ79i07bM8p7DsiLmS82zNoirenT/7jISJHXBNL17ARQ1Fxyn7EIaSWUlgApObkKgHP/7UsQFgAusX32mGG6BbBGv9PYM4g6GJuWS2waDotcMUFEZllKEpxoNogYB6Na7mixOERCDwWMEQqbNmGgMMAqGZQ4sQg0TDyCxdphwFwzb3HiRObu2zJ4NMgQ4okGt8QqYWS3Z6l2MuNNoAElJNweSGr+UQkmIfScwTqi6IA02MER2qM0iMyAyaEu2rIatcrSYzKM9hKREavriTCPNAEIMckVBl7FgYMmzZInRqgUQiJamiNblilNB977k1ep73zlFNVZWAAAXAdBqBo9Bc8GZ//tSxAcAiniTbyYkxwFIjC50xJgwiGVD7gUOmQ+iINPlwugiTFuxcnsCQEBRBKTBAGfSRK6d9ItVpHYU5CyWb1oxLqlZ8wu2YqlBgpVciPTdFXI76qWlJNPfoBcjIABSlPQ6JzQAwJBOQmFwIIC5qQJrMoGAXIFnvKZ3InwQkhPsuZxto3AkG2AsfCBRplQLoCigmmwSqR59KDoTiBIK3nG16Lm23qCaVdTOzDpSVyMgAAkpSopqL4pDiKdaMhRv36FTsZf0MirZprooNJOKk+j/+1LEEgAKJF91p5huwVAOrnTEoYANtru1e5RsWoYOSCoDUJ3AuqgRgeMccMqQca1JCXiMffb0qOX9K60uHyH6e/cXJY0gCAQCpAXLQNCELy+VEpaXD4BofMEQuIRgIShh7u7McVJp6q62/Qtaqy1KzfWjFOmGAgtqBymvWoVQeF3Kk6ij+LoEo6m11RPGzqCEKkUKu8lVNJVUUzIAASSnR0LYwZGQQCYMkglTQhAjIV1Cc6sWIHI1cpZpRAoc2Aa10J4hnaU8aJJDgGkg4dJhx//7UsQdAApUc3nmJGWhTZHutPMNyAYcbelQyPn0M+ZbQOtQyhdjyF96KkLzTFu2zVskAlxy4txKQ6T/LeyGmoEMRC8rUYaSofI5haiZLQzFmjtVZTQ88+bsiMpr+XIc6c/INmiJJoiFgyKw1FIYLz58CKoNUIsetdD0urYW7v966C3JG0QACSVKBEdwQPC2VgPnZIFqcRgXRyCxCs02+FOCmGqnO5Rqdi1k5D5+4UXKlxRThgLk2NemweUG3JFDFBm975i6/P+pS1HEWNWXi6wg//tSxCgACnxzcaYkaoFJEK1qnmAA4Us/0/SSAAAAEodQ3jdWIpbjob504nGyy8aLM8gDiAmSYt0SmGNRab/Z7yaqINqd3vk/H3t+78vVFD4pNxDQmttyhTUSOcqLMDSC7RTr37eInI7enRUqDAMnQvd5GsvWDjMWkbiMHepESKuMzhL52SxKAQQGylFIPsrDIHC8O87V8nJzsiZexUe5jjep1HJo/mp62vJ4T5vfIzaVgUc48ZlfuLZDmU07K+o1RFHikRmhvqZoyuLbV6wx6br/+1LEMoATARlcGYeAAd6iLEMewACzv9ybrB1CtPfTk9taTEbDZE1uHPSmI1aapnWqYx9QhCJRpcWQwnKjwHTwmFLK8593/+0xlsXAsQQ2ppHYgEauEyfzKfxlJQ1lT56diMHaEYmjDZ608fqhpUnJwVXC4UCesMFtePS7CzUrutLEaxHEsR2SNnku1vePUcaOixhlCavBFa+2+rHOe7ry5nv6z/NtWvZqaf/x99OysvY/et75HriLgq46E1317FUMoCLbErjscIYEB5EOEQ0IlP/7UsQIgAwYxWi4xIABhBqsgxiQAH5w2+dnhwyRIA6JxSqG6USSkUVZbissv1oKLw1G0xdup2PlBeo5kcgzdq6+bbl5ZD1W7GdS2kkrrax4Ji8QMaFWmA0HqU99SzdLg4b7P/+0ODkBogk1VxoMzk7H0Qz0uCQdkMRmSZAIWUzyksoMvOjqEogRJspQqD3vKE2sKpq+KUYtaf6aO8m5DC2JMvfBdO5qzkn9yVXOOwUTk7ahvSWx4UFANFipog1xRZCpieZVqcAAEAJzxVgzn5io//tSxAWAC9y9aLjzAAFjF+1XEmAAVHVLanqxVhuZoKkahTAAHZKrgamYYaUiW2qMPu8q8xmbByDY2Huyj/dWfluk20R1rhVPuNsennmY8WcPMKdcwbHizQ3WljiIBIpZezvH3+9jHqRQPGSAB/YnJxk1xERBJUmV2IXQdnEDDtJMAEVoWu4zlpvRWa5az1/Imc3MePERl4+9I7vOTe/XqL7PfmLpXMOkzgEcHzJczMmwGREeck1EgA8UWt81ur9H/0JcGgN+8xvqJvorWFDUrVf/+1LEB4ALxMtmGPMAAYuPbScekAF1athISa9pAcg5JHUcIkhV4Ur8u0kkTkH6daYQur3h0jKIcjpZElSng5UIZhbxOb8c15K13NzliMHwEGixMODGvPMJk3oNZp0ZLNS+9l30jfi9TYCgA7NeGiuC9Io8y3VQ4dhTq0nze3vmeWaJpGRCRASFWa05azJN1CJe8bv+u1q0nVc/de07CzTbngNurAsHkdXx6hr2Gm9MEubuQOd//9t8UTObCmrH/r+NnG///q39DOciMtg3ilVB+P/7UsQFAAuYzV4Y9AABXhvsAxiAAHOSFSEqV8ZjT5cqCEguDUHzwiEEccotA5BFoPiC4F5Q81BFyRzUKjiVX+JJYktmmGgq0+EGuQ+Oe2adV+fnhDgKWEwlGqUenMewo4xPMai30JWsfQ8DMZD0qOjgmXEmBWUE/l8th+USHofhAHZtC7Oh5cw9g1ZGPIpDZPHExKDYc9jIvWSEFmuFine6QxxmeoyyjmWvf4rQgdKY94aRVR4NLVoYF4XgqEnkqj6fpdQCkKo8FOSRH4VyWbsK//tSxAiADKDZXhj0gAFmmmwDHmABVHwwohtYpNsmMm0TUnyUiqT5t1Ke6jUbZPFWZecK9pF5Ch6aZDO6jLz18IJn0myWkKK/dq5u/d+4k2XqNa8TAYOrccPvgoGgoLEgq4GmqJfmJ53rPNVlKilMVmJFYf0VQOaeZcw7QeFIAgDQFEy8eCyjKTMOcqz8g+XmNW9po9Eor7ebSNb7p5m1Hmac6VGtdGtG+9Tbexzsc5UMh9Ij0R7ElCRVRb+fq/eLX77dQ08BH08h461UtNTXfdX/+1LEBwAMTMNeGPSAAWoabKcYYADzkjpJ4mCaY45uZKTQ3WFaijOp1sdiuTzTi018jmGIzLo2XqUtWXleoo9xSFOp+JyrZfdtzbfSCILi4KDg2Fxe0Mgd5QMnGITv5coUABcavd/98P0AU/tXqjCirBYAJYKa08ZHUrjgJI/PvnTLxYQw9EUyZ5OhyRTjtNY5znx8pWVvRhb+t+ulERku5X3Zv/frM89vN//9nxt+70m3C0BHo2Fwvcw7Sa/F/PkhG5YsO5VFsURDTXfxIEcvVP/7UsQGgAws/VwY9AABah6sQxKAAEazK5sc3JRYVKHDDBw4i2UUHCHFBHcso5RivZEPVe7viIHEM4gORXXUjj3oRA4JFSozZa4iuzDzqLe4U8fKU9bL/9GEDnfoihMwaoc34fXCA2n//UJSUnLm1TRAUm4UtsPSUXLLVDbDlhYXepYO2iGPZ5aHH9RWjmitlA+UVDKSt3RtXEuywKRdw01BRDxFyWopY5i1VY/9Kezb6uSLcpwQ86tgSP2A0cKERr/+79OG7attUEAAEU9lJOnn//tSxAaAC7ShZzj0AAGEmiuDHpAAjgwr8J85Mayr6T7vsSjnGKNyjiyhgSqLjT5NgpiBdybe5u4GNFXIxZl5imKq9ZhbuYO7CIPrFQ+lhW+00pigI8yLrbeupTnqvkq/8a7Xz5FS6bkCQ3ChVbioIsZVyq3e3kShaMZMtDKC/9ZJ0nEy0K8ZqoKIpLtJSlH6MOsWqMXsLP9buybfiBuS5NR2cyX+t/lFHOm3+KcLQjwjZaKh+ULnTAsgKs+5QYOPgJX/5QdaTVVFh3YzEIklNYb/+1LEBQAKeC1p/JEAAU0PLDaYMADWDYHissMD4CDAwgFQVQnywpZh4dBVQNvjRCKuWYMkFAkB2rLC7TkTOmVD7hiIopCRQHheIr6hhRgaFh8+U7B9dH+vUNWca3TqqcjulTBIAALhNFIVj6UgreLQeNoESCZVMbn6DimJUY1MlJFOZ892STlciBs0NgQNHgnGiUOjkrLoFwmGhRL1FNBPMN0WWNxXgEk6Pa5ZR9e6OTLoYlloBAAAAAUpQvGIYGrwcH6Q7UPxc9d3wHEAAqoOWf/7UsQPgAqou2M4wYABaSZsVxJQAFE7Aby0XoZqSPAwwIIhHUaMbxNzIkhGS5NGr8Jd3KQUkJoDJxwWLsrKKmIVffvAEn/df9a0e5//QADucoEIGg1a5lqKWprRqDILDyo1jMUUAYcy3KhjOIjT0Q5znORxeNDruiMc5joQ5xggQRDg1yWOt92ZmFkcfZv+d2VSZxQ7Dzq6Il/9Vu5Pawyos//o+TVGyDJIDiEsyw1NmaJApFIdeKR5vRixJSGFA6XTz3OSiyVbVDF3I+XH4td2//tSxBWACfDhXhiUAAlPFWvjHjAA8DOubnV2J6N82XV6ZGVF467ruR8DhkNGsQ4NS3Ol17OGtV/XugSqoEAAAQqoR3srM4TOcS2p/Bg5eygQYxdZw3VAxMzAsULA2EBSpBsNHP34V1BE4QT7mIHALS1yC6rgwAooWSwTRMXPDgwET+DTJZVneTJp7ta7Vb7eSACVR8nFa4jEqplN2wa/WxmikCCkJWQYGbAjE1mjgNA6rMewbpCDFCFUYNGlE3JBVRg5Ugxj2z9mgh8YgLgwFUP/+1LEIYAKbMNeuJGAAVAJ7HeYMAArwkXFXvCr6/1NOBhDf/+tL0tv1SKIAKlEshLgQM3iwWy1GSUxqDYaDtEdDrQgNaV2dVUjr4gXCg4InWB0IjEvAa1IEpdiSq6nKZlDYTIOUKcXhxKBNfb1IFyq1OMTmjZYep/9ajVXV4ZjMgAAJ0ABUcg2Fp2gFUiu1FY5j2qJ+H6mIBGNiJJkpGKGE73HAbFngMWzopEh5zUnbB6Uizn9hTnlc1CW0eY9r9Isvp8RuRrZ/1R/b/1hJAEy0f/7UsQrgAnUPWHksMGBUIvsdpKAACBMiNCcGSEGXBjC4hEZIEJwFAcQiN77e7tv0I6jiLkaZaHxW5GTRQKOex4tCpWSWxl9zKVGzo4RIDZJCiwaWg6p4q9IEOMgEL3SFqZSSRqSNNAggAQQLAt3K56H5fpo+QegMu39bsDCBkmknMxAgRK3ap8v49VT/+iYXE6gZCaw1OFDglOqOqHBlQPjxE8sVcIuGMlXLP/6hFttaSSdsstjpdLgBAQCAhIANE6IeYDAWTYYA8wm9CsZFYJC//tSxDgAChBnZZjDAAFFDKx3EmAAaItM0WfbtGykECJfpMnJPTnyTRownAYEOPERYC7kOCC3vI3OS0wxmO3OwOSGKTaz06YCDIcaKFUUUL4Xqm5Kka2Cogj/8PL5THgm7Owq6m4Nyv29bOzy8wjW0/p4+Ls5Ej5/mGfO+Plxcf4+sXsX/j/J/xNjsB8oevYDQv+8VS5WqsT/yAAARgXQY6ICYhpZJKuxUQjYYnkmIgrARxSdgHS2m21GbrUVVnci5Wc+77+7qDjmwy9/iPEUklv/+1LERQAKCPVaGJMAAWWea1cMYACvOdJcw979u1TsZO3LdoMdIUHiShOGgqkxU8w4Mf//bXiIiIiGaFVVVpLLZLbtuAFJoETnRVkM8Iv3DbiBhg6CFgWtuJDsCsETTbmeHydDAHCIrNLdhTpkNlGXVBzd1bYqF0mqObcgv3Ze/wNXQo46Rs29Pd6vHTNIJyLm6W2+fMzk5bNaa19h9m0Vdy9rX+1Mk6Ky7qO5xi9fL0e/NhzIKP2nMnMHoy1pisxGMGRLabHNuFooICKWgDsGaf/7UsROABG1P3v5lgARhZCrcx6QAbrGbSs3FOwubixIQnlpRZiKgGYYSVaOInIyeurpZEu9hiMrV2T5pJbPcyWLTjFp80qnX/iJCLbsTD3/vJLliNqxLz5VxoWuZJ6sV6tpr7/+5Jn8hMLLSBLYAAACAvjgHk0Nszw4lbqFnDe8ZcQqUq63BZMBJhBrsUNhkpuP/0k7KisSLz//npmyRhWWdam///nTop3yiua////OcWGiVLAmCyfKsSxbGhIdae//0kQllQABwAkwV8EesuCu//tSxDSAC3jLVXjzAAFFESVnnpABLjAQ5CzeYEAgU0h7gxxRE7QaVEoPkTMhZEPRtgmq0KQZHNvmkE9QZGid94/7a+1KbdJ6A3ti5JLiOQrfzzbMquuf6RYKAAEAXBDAzlKEhL4jTlLEwn44CG+nrAaoLB81RGZNNFd8xJ5SG6JpKvqlcVxV8upE1UmxYTVeyO5kgT2jicNHK8cchUjD2uf6tZB1BDfyACsAkBPhAiiXZBierzWzIe8IglrT0nrC4JJ6+ZJMexakPhe759ZjTAf/+1LEPADJ5JMmx7DJyUKWZKD2DXnCnT6GNLQtXLrC9CedCZh9yZ3UTnHjrGX9IXHQY3rF77Jwjgay3u9tHwADAARzJJqyjhOw2WZ2fo4pEIoBcUELiIiIyAERSDqSECSFDYpaadRE2KnTjERAQMJeQ+Ykukg5ax72fcpFkmeWmPUO5iW3WV5itaohX+H/oMCC20IEJ6JOEgJ+O0yi2K1jVkAyy41Z9aA7QicKkKgJjwjIxMwiMBkqGIrMLOGwIR020pA6HuF1u0mA/pMkF7Jruv/7UsRKAIowlyTHpQnJShPkFPSZsfMtyr4rSjc3T9LLtvJVO+YCAAMhGiLuYISVPIakDFX1tMO1QXpeXK0l4qEuCGmieJ1kkyNJgqORExEuJkcyKieQVCxwkE5dx9ROFSgyoozPyWhF0b25Khw6GSIHSwN03Od1s/RIEAlxri4jlMcLw9RYlWpG4746dN1HnYzKFfn8Ufgq6yXSWnVa3AYK2SIsaWtI2i0ge0vT3UpuxQN2CcBwWqG6do9gPEDRw4kScIdR760/xUjPDJQw0TjJ//tSxFYCioSXHqw9I8E2lCPg9g4g2WCJUzNDIgkU5PnGzkgEktDGhRKYbNE9BOj4VrhJTlM8PkUa5MUSyyVEjV1kT6KzCh5YJsnB1PBKHmnVW7Cy2S51xp9wWwBVfQaDMgWokAvlK5/Hrm8LrD6hqkMlKoRB6MVxEcJ6pecIIpzTB0dURqTBoTXLiGmT8WLF5NRIrW6oHCqhBxImjmuY9rLBovubQgVgz3JHqPI47WoMMICu3IuJMmIhSFnGUFwNi1geiOfFk+Hc6MjJ84cLKrH/+1LEYwPKbKcaB7DLwUQW4wGGDXghQRSvwwSnrxTl0lnoQSDgdCSuhM5Too8wYhiOTuS27F65RYkEDJpapV61X/WF5OSTN7IzFhOtHKVIpJjYwRNW8+TKCrSUhSO+RABLAqRITxgTgGayDRhKVnGQBonC49ylQYEAkFwEWCgoLCW1L0At2bXf7v/6F/2f/6YFtGNxEJyK7vVQSACED422v8MGpBtHECB5VjrMPbJSkcKTULrVMhUdRFjDlxhS3erkZqnAzDyQUFy02Sa/u/+W///7UsRug4nEnxgHsQnBNo8jSPSZOE///0af0ygAheFWjlObsVYan64TL+VcWiXVTTlRrDIxlNCZJtsjXMi0xdIXQ6VOgnUdKHopZB1cjcs3jkPEqkELrN5Ysxnfs/x//Rs///6Ue2oAAbBAGhOBEwHdcTiMdFFISBbMArTHGEDEgZI6EzZogcBgwwjI0wbkYqjiIgEySQkIhyw25gXMkyhZY9JRbuLf/+//+z/sRo/WF58SAxB4LNLLHCiITkRtMChMgoLZyBphaag6edB/ZFGD//tSxH6ACPyXKaSYaUEpk2NI9I04aTZkWW+5O1znU1fnqzbOB4LAEMDRVq3I0W0av0f5D7P/QvtR+rXVARIbkA2KV5joYQEWHEfpmSuZynfhZDUReCiYeBg13iiwwwYnOUTaLxxMgYGQ6uTav/cPduMP26un/v0qU/Rf/3ZYBCvEwwJpz1XlzUMj55geHkcsHc50202kSLpUbo9EjhdeW0JdGzrNlTCKQcrPfb/f6dX/o936un9y9LiHSgEX9AFycG1SQvu0lQzLq7NCs+uRMTz/+1LEkwOJHGUYRjDBAR0RIwjEmFhFkYwjl7CyjjUEHMMYG8ijHlJBbAKkXHbyGt47K9Fa/5zue76NH3bGba9VWzXajBXikGhkQipNvKHS6sTQ7mUhB08pJ6eVNJ51ye3hszEtQvN7hs+T0g/13v0o+rbbdzFv/Uv9tX8Wb+zcpNVpD/KwfEUxPfOVnMh8ybuN53Z+XPmaRaFllrTPXq7aAuw4HBW1UvElhGTOkmq1rd90bhBefy9fFpvov5jQ7+q6RSlsV1gesNhsDeT0ytYla//7UsSogwg4dRxkmGkA85AjCMMNOHNFUkkiDXH4E6yaFONPQemxULtqqIEWIVO0OJtUKAo25IPRWrUWWROjQmRCzjpwgUHDXvfcoVELnqWOKE3tvetNU8p5Bqw+6Jn33OaNvFLCaHiVD3rbS6gVGrD9WE49l054TZ6DLubSQLmFJdbrXd8oRqK6B7JijmxM+VWcm7eFz68HF5lr4DD5d7xJsX7luqVt27gHyz/cUqXs77SXfv/Tmac7v67/b3pGfy1Kf6y+naf1+tAAVJXFgNQG//tSxMcDCHx5FkYYacD1D+MIkZjYj2pQIV7cmwbZkmVuieJUfjwRAKCZBNIOCgIFImG3F5ZIpDr7OmaYx4FOjSAuw4cYXNPYUtULGBkUKGGnXzokUFbCKhU6ZIPHJuUXTe9AScJVS6jT71Zy+a6VAc7DASjgYkRkYEqrByjU07g9ASnzE5kFwxZaoNfwg59EoQNJKoiVUxBdaxWa79i8AQUUWQZBFhakQocxEMi4u4B42KE5WKdIYUNCKlTNNZdi12RV1OwWMuqkuKBJJuSkIKP/+1LE5AMIlHkWRhhpwY2QYUT0mTjH1EGmMyNXOEWUVtjhwwgoM2DYhnQzg8VKTpkYbJaV8uDra/sW/6lkpVnDNnP/GvSj86/YvYkkmddq/ye9e3MoVs49agk1xU3wQjWeB1udxQCb8cwllyd62xGDyAGB84yUc3mqoUid7BOqdTgOdMiS0BlibF1m4PWSqETBx5a7QRi8eOxKxM1NbAIhSR1goGzFdJ8oaVC5v2o3fS4uKPcJw1DKlqZqjRqRDCf6Zb5yBBiD5Iodph0OY5GRsP/7UsTuAwuUgQ5GMMAJg45hSMMZKD0tRkxjUXSiSkLWPNYyaMQzLWrL2Cqt9o3MZsMlsCrK9dsAFWbMmBFNJp6GtkSihKktKlqSSDzSYNaJF/EIdKlx0R9V46Wu6Q/M1gaEzEVEKTE7bOZnN+zDqfKrCATQ7oVl+irninGPgMm//jffrP5hP87dySRqf1BQvt/YB1n8T6KKC8KglA6TReQVOlm67Ic07hAP1ZMWlaWM9EQhEqIwJCg1Z96G68/Hl0lMLIRKYNDo7PxeZo3T5Vnk//tSxO0DC3SJCCYkxIFXj+JMYIzx1SmMokI6zTlbVEvXq2+t0zAaiskgIBElCIZGs/gowcCBg2p0xkkFLVJncKWRn7AYU6UtVjhLqi5scmGxsoGMybJbmxnTXvqjQ1sW7aifWivkwfKKEyJyIUGqUpoI+Cg0ZBXZ1x06ozxlY4oUBo4yMCozEGMEBZt0VQmKQPFQ2UYDw/hEqYFSM8JCwmicXs0sbMtROmI1kWJSV5KzG7i0xOmzjRmbSe9MEwwMAMIQ+yYZ2DHAbPhqIOmMlJn/+1LE8gMRwaEAR6TFyYGYIEiTDTlxbOZ2qJzxMhsrsGuWla9LNjmeJqyUkFLDBxzuaz4vNNV5dnIUUlUAEJJpMLw/DXUShCeVFVScLXb7bXiZgIQzB5QVFcNCo0SpM8NG3IFJRqIlMNkbdKX6O+PKRQ+3QKQoSoh3TtaJlpMU3g7Y/cacmeaWjeLNjsVfShpz4ZzX3W+zvbKLVPip8lLOks2pa0dbXKOmfLcVaOkkqzifTTE/Cu5evfr4ppzAddjI7yoMIgSa0REx0AIlGQzhFP/7UsTYg9FJnPQHsG/KQ7XegPSOOZNnJdbUJKkKiaaJFt4ikIRSuSxSmhJSwDCUsCTSrCKYIoioZZRIpoWYxlYKicAiWUDBVkTZI66JuUSeSyMAyU5W1WzOVZHTUa02CSTUzN4UBMBEsYUgwqNf2OtrDUo7VUY12LZqqATgQ4USzBViqjCqsMMwUTts0Y/q7euGMUMVBEBgVBQNhwCgqNEA+OiohKI3NSvJXjSqSh8lFQyQE46GgsHxQPiUEhCMCsXEoWGSAnHSYhKkE0UjWvP2//tSxKiDkP2I9kYky8oxtV2Akw+ReNROLPQSIgwGQTGhIoDIBxpI0yFokjSrw2WVDI1WUjJrCMmv///3I1lI1kMmsMmlI1lI2scmCgnMSwNHGCYixWzv/6ZkpUShKiQYEVBFRwIGhkf/Z5k1s/zWSkZMstQ/NQwUGEdDJlk/a2ZGrKCBOGaxQWQaCosa////+L8VEgeNfs4vMgIJCNVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LEfAMREWTqBJh6iO8U2MgwD0BVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsR3g8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxKGDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LEoYPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==", "ice": "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tQwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAA3AAAttQAJDQ0SEhYWGxsfJCQpKS0tMjI2Ozs/P0RESUlNTVJWVltbX19kZGltbXJydnZ7e39/hImJjY2SkpaWm5+fpKSpqa2tsrK2u7vAwMTEycnN0tLW1tvb4ODk5Ont7fLy9vb7+/8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAQXAAAAAAAALbUbHzo5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7UMQAAAjAA26UEYABh5bw8xhgAGBQGgExQEEQ+mIHQfB8HxgIZQEAxKA/EEHAQBBxcEHfqB8/lAxicEAQBAMcHwfBAEAQOAN//kIIO/5cHwcDEHwfBAEAQBAtXa3K26IoaAAAEE4qGjh0iOGGtjxHH1/18JKJjktRRA00Unyi1tBqJyj80m+y3gt/uwtEivvlfdIvUPs7ra+Y823hMYZS8mfOoRXBQHVNOAZTq3CRTEiykOJXPZKnYtlf0mWezKlUOQAHsPYE6qSwzHAnoB//+1LECYAMnJt/3PMAAXMSsHj2IRqqFTJCZwXKollwlFikqyLfdM5tvONnqzd5WW328+l51Z8l6k5o9OpixdDDycQHAOJBEtahw+H0JHtaabChF95jY/OuJqHJYLmqrCJ1q3sIJfoWaRLuyqZMoo2h7FpkWlPH6oE8iQlRJAlJC2pISyt3mjJcdKKvbuS0sjwKRQ4LWnXUDHpbtom6Wr4xrlVwVCKHAYyXLlDSyQSIGwwEGP2CLZ4ifFU6ko6DBVtiHdVtVYl4ZVMm1FqKEiFQ5P/7UsQGgAuolYPHsGvRfJdvOPMt4ps5lAqFlXIeX5ITSypd04QlTGsrbVn97rzmbPzXN6i/04cOViWpDhK5UtScktpZAwwFQSSmSrsoLH1xwlDmRbDkmTxbLLHTMzSybaL8B1qmzSXdmYzFUAFyHyFa+ICfowUAn0C/L82D6PJHCbkJMEaBUfqexVWz15MLktojSN8BrMPtzaqG16JLuJ4vu0bv4t/N/fc1ZcHQoMHl0ubY16d29vNxpCRroODI9ChpW30qNZpmZEMqQAXjsHrd//tSxAYAC9iDd8elDNF1F2549iA4ibsh4IYsqtTLCuUhRkJxkZbICKSb8vkzomEkzFCrIhYupiqwJz2XU2kXcdiCc0LhwWShYIvCtCmk1VHwGkUS44Ct5Oq3q0PhIOki4wt1trU6N73bNy7dTOgAKsNEUHy4PDEE2BeWlBPVp0iprVrr9UWsLJQ2YUmVSIGzDpXJWghgLi72i/cqIA+OKr+Gp47q/jip2kdSYBtM7TNtNvQ2tO2hDjVDTrjiQCtl60ppt+l427y4ZkYBQKdfAkL/+1LEBgAL3IN15gzvAW4T7bjGjpDXRJGs3KRMQg9JRfL52cYhqCQWyOqMJIRk+h8tN3vGDCcAh5pvuoqx6RcMgJpZ8YigUTdNnBLkECxiWkzDRckRISDC98XGFl8cmE3ESxyQRffuGs2XlU7EYAAMXQIB+2qBQ5K7whQnqC048fIb50yzuZrr+bnayLKWJMbUaLDDEVBALIFedEVN4ZiVsOH4KcgMcKMBI6kO2kyoGG1JfawzJMJtZcnnQ466I/cmzbM1l6qqmGZbBI5JS6lCNv/7UsQGgAu8oYnnmU7RfRgvvPMp0qQvxonakCfIo2EqgJDyZXSolI8JVk342THu0MuqqANMn++abVDLWNKsW3a7IxpgigKIHgWFyK6nqVCLjAu9zUVpLJ943Iv+lbKdBeq9LR8W3w0VMw7KjQZTbjaOQMlhNFISkoVqsSiPzARzCqF3QoERSTEInpRTVpN8Lqj80zGQ2kSTLKy5/+9AySqtXzlRwJBqFRKCIHAQAJhspFDcbFTL3qeRPOFXdHfTKpoLT8V1Kpeaqpl2WsVuW5vE//tSxAWAC6kDh+eM7tF2mC18wq4YkHkxIBZN0sRupLRwOSw3PmVOhxICoamG0aVyU++D2/21aNkKWJIUMOP/21AWW//qA9tlqrN/od6zzGXJzrha0InAClb/rKp4HEIsWqSeYGa6ut1vaunhDQAIbkwaBcyOxQHYhnx8TYCSfGOPtYtpyPOxI7dlK3UAr5ciH4pHWkBIDbprr3/PfNTPLbZIamcdTHP/O8EV6gudSDSjamJFixtMN2IRKkbXOU9wcj9K2dHq79vcqF7FDl4GoVD/+1LEBgALCL915h3zQUiX8Ly2FHrpg7mQm1SGK5grpUFoulNuF9JeKrDXZUNRmPTiTrzQFDMZEii0Md5rt+cNCz4qTCJ/JG08VjyuMZwTI5/WrRcPSm2uWHMUOU40HH2lXaqqaqXXQUGXaQXEuGQiJAMLBkcFJUWSQcONiIfVJG81HLZUq4wWfgz/iGU8+qHOYUX/X14X4v+J13enm0j4md7rzAxImLA+tzW9shapRlIt/apmmpqYdlsEAFtuNYG7k8igwQCVUJUg5vH1kIytAv/7UsQOgAmwsX3mDPCRTJVvvYYc+quCFC7W4/Y7rWwFWNToONHjJazLqjqn454s6vyHOf/LChqJGHWseVaKJkaUf7RTrvmqu6qpddBAJcIZStIrJ1tTQzTpXYOUOj6+hCwWks7KT7i99tPaCs1pdJd7M0ho6vki0qty3nIuf+P9CfQvn8t70u+KtYYWAUMRJxWekRWYeE6gLczu+8uZbMQBXinC5wH6Gnn42+TTIthAwqRvCgYnkRtHJSUqq47McOdhZ+PjIMgsFU1jLvq5ifgs//tSxBwACnzBbewk6UFOFa+89BXa5UbaAYXFYPxuFnR7QrnP+s2YjX/xcQLkc+pWKO01czLu2ggE2Fh6RQVH8uD+Okvp1wUw5NKNcYaEEkkOeYDnZ1w0otSLltB1R/EWuWZsxW6v+fx3GYQFezFkyPdIuDAdBIGxgiaqWQaMUUB19yp16paqqpmGbQsG/hCx3LHuaavGATUXBAk7a3bxkQ+mY0NqRXJItzoQ9fb+DyvXJnQDFn//fo0OxpD9+qjSBONbyPWFXH3resZx8axmDPH/+1LEJgALzP+J54nx2TkZcDzxqiI1eHaMwsrgWIr4hgHbozauZnNzExEy7suhQClA61YQNPGgvHA2UOovBwGQrXeFWw2Ut+PFdSoIhYg0AQGwpbX/w8RlBiLOZbqaEgbV/cjfb2taM0zz9Q/QP//0a/9aeM99mZmLmHhtWyBbV2PQToiTJRLEYzMnTlRj4sSqR0Sa0KBCmlSr+eHWkSm9RiZjbOLg4JzDMuLxW/cDRJ/sVeV0ZiTk0f997er9X//9Z398PMREQ7NGCAJQkiXFYv/7UsQtgAm0l4fnjVKRPxlvfPYdYkSwCSok5ni7JqwDmWhUMIye8Ujp11lTh86669Q7OTm6eFDhWk0GfxHLf7qXyXWWNsgWfHC+VyX/T2st0St9151W8aq5uqmZh31BIO9FmFpIedRbSzMpC1Sdqydy5TT5pqpqaBj9zjWRhMqbpXNf4yR6L/CP/ZB+O+yXnfTq0V/82ErwuEnMf8XTNkmQEUQ1v//TM3VTMQy6AgCWw0wARMWetp2mkuG1tx3VdiKO5QwmzLZTKZbKYohk5bFg//tSxDyACdzNg+eYrpFDGW89gZ4SQJK1X+KiwqbD/40L/7lC+f5zLMilsoZqWkv/s//6/+uj7lVtnmC9qLzLmZh/AiDvmYhGku5U1eD4m1p12I07gBRNoiONwKqil8RYqs98LeUJLek36FiNKlP4ZJ/sLnzuiUrIPN5aPf+q5KwDF6rr6ie3UW2f9ftMEoirupmHf0ogb6gVITSWH2lVswicKpHsURcp9oVNhBgRG2kVJZJjyMwLIgbukdd09Q4aj6Qz9IvGP84TNkeiXpJPlW3/+1LESoAKQM197CVLEVAZrzzzHdoaPf8s5tdYyrjPJej7foT9KJq6qqqXfUEgb+oIwtbFiF+J8ZMoZaHapgIyI9DcsEIuFilr0cGD0kkaeqPWc7P4+WEyUX+If+aPFsv6O1Yn5V9Md/6alfpp7/3+q3qYYSpc5seKqpiHZrAQBRqeWgMJC1nL8z66bTQ4FjIBM0HBHzwWBYy2JRS8esps7VfDLc+B4wTKnQLP6xaM/50YzPMc6PRYRx0b5R4jf/tPOb2f//39JWWRy6VmmYmYdv/7UsRVgAowy3fsMOWRURmtvZQdckrAAEwsmTwXIrp3LlhbkiYqnQk9ZUEsoYwJKfWODj+7daBcTu06Z63rEKiMU8arQ/WLBL/Lp0jVGPWgfOy6oOx/MCWzItWNP/7ez7thj2teJqZmIZqwQBeH6kJizCao1cCqVx3Ks7Wc41qdCYy4W2JUd1EKdIFib3yinJbeBpMUEnhn6QfDH+cJ2yXWXMkoRnYmL6F4g/90cSV/ODzY06lZfSpWiJmJaFjAAFw9BgMJcDwSOR9MUEKRzF/A//tSxGCACojLZ+eZsJFMma188x4SuEqBZKywX1jdK2Z2/bm1XPQ4W/wVDxsNWQ/+B5H/HRDxjqeXPkVASMYWI54zA//oSKqihIUupgR4ZSIH/WzTMzEOzVgAC8bTAyZznJYX4yUapkubx1WuwGxhdhGc6a1sMHm6hl26Dc4x19Q8UlHjP8Uv/jxUvn+e7S6AYbnENXhB/55ce3+idJ8pZYmZimZogABeLoWEOZjnUJJzijlAhhPD4jMhlGFAwtdMxV+DR2JiFbCafmm/iICQ0G7/+1LEaoAKzM1l57Dn0TIZrPz0naJZU/hQv/lTRmo90Pc6QYShdisjlcF//H1o1p8pKlR4mNIciIXt77/6SEAAOjyCHkj+mCfKLTgJgaDdayMhIaMh3LrNY2qZHmb3RdXzJlPrOAoA9DDDwN1ja3WgmEyKH+MxgOtQwP2q873ajhg7YmrkZZd9crHFsf/vtX/pSgR2vcytZneIl3VKgQBMKgwGYWNVy1hNCFnE5j8LAjT8XmBSJ881hRKGv7BBSiMwFusx0eoMR8imyCjX6lCXjf/7UsR3AArMy2PnpO7RdZlq9Ma+2q/86VG2WvqW5lLkchRePpLayyJe7/VJ12/2HRoqm2h7lV3eIdmWIAASjZIi2II236njx2Q5zfBgLuIhpzRdAjQLPFmV4DBHjOyd6v9F6rwgigxNOqP/oCFX/kwftY9OpFzNRPUDeKeaDzaiWQ5n/LDRrFpWO+KZhWUVl2//tbYIAdErGPyj91piQ4/TKgMaEWqYikJNFCTcXLlase9c0tNjwAq8dQPQeB+GYnTJ251EXhIov+O8nHqiL5i5//tSxHsAC0jLXeelrtFkGas89LVy6PyIHclkVB8JbKiCoHe7/xa6n5SjFM+9dv9rOA8QZZUO5m97BinookA6QWk6wKVqTys3Vl5NaMTUjAEqYaQvHsEYkxnLtH9YqG3+SBwsrHk+sxcvRwphFRtqD8VNU0LD/qauyxvzbsVew561RpmYmXdagABAJEwM2z12rj723izFsZeuCSB5E8X4XJL3BhqSlVlHVqOh7YLKREcgc44i6D5xIXMNh1WqxZ6Q3sT41Z0xYhsWUZAlhRNmGOH/+1LEfwBLJMtTp6GvEVGZanDxtlIAcfj8GC3/dOrNpmaqmdWQABcPCIt2xtMHo2ScESeoLzE1amUWT68oUvlnUtdJpk/rTCDhpIuhpjMnDL6lBuyR70cQkOkJUKX51bFJQnE0DghPzLE9h9D7GRXTBFX/6qhNM21mt3YqF2d5qVlMADDwAcSA1XaTtGXAOJDq73yT60IJoZa9aZ5OcZ+5jo1LQBo8RqMuIAi3KHehapcRyPbVqpWELlkbCiyPhPRTNTsQ4mwIVGwzhMZdQkoMWP/7UsSGAAsozUnmGk7Bc5lo/PTEuAo45v+mtHiJm7h2hAAGAy+DBY2bPypFFgG0jjQRyIYVtEiKFTespPV2S/TAM45xwhUiMsll+tYdC3tRpCMFZYpQcPU5qeTDgUAlBgUlg8jjzMhLAKF/+aE24z32VQR3mZmIVoAAQD6KSSk+tP4DCsBx5MbC0WwcmmiBIXH8RMzO01Ec77HQvyHiG4JWVzMq6F0IhESH0sUGPk3ZxD16jItFhQncoALwxVpkFD3rokkoGwd/0NUqxvSLbPNa//tSxIiAC1DLQ8emZcFamWj88zS4oAADSADEBK9ndwSQj9V4fREHrh1O+M6FOpy57ep777VrK5ImnmRAve1D+Y81cpkd2973Wu1f9HyQyfChRor/9SgopTiphEQvC+0tlQwEi3O9bvTbMg87/pUty7a5QJkQDdVfMZxJ2isvaJAF5jZMlhyVucUdruFWJhlnUJEFHkPS/c3QWP1zv17wwOL5c/udb8Eu2kPdhBD05Y5x56pfUplV6cFNSB7cJYUWfKWKTRlkc+f1Ajs7xDMkAAD/+1LEjYALZMtD55oLgXGZZ3CzZTgQH4WmSP2Xg/MNORR9mmzrSiunkxWQPF54Iv3zWZKZtmkN7Uzh/9f+t7aRCua1re/zbRo1r7qzt83qYnu7fC4VYQ/lxYJpmfzcI2Fh4/91agVnZ2mXXIAAECdC9Q/e9qbWmbd9eSvhQ4mtZgoI7ATIWJD3wOMf94AMhKIUT5tbWa2P/icZTh9f/GboIzGjdRUa/xAd15u0CRlirk3ya/xFnAD07/SLs7O8yyRAACgTCEAMlH13/X/a/N+lWP/7UsSPgAtkyzlljxKBXRmn/JHiUIYgLPhSRlCJgzqGYrLBHZ/ah3EQZo7YEqEXt/vGDnWd//OfzhjJTchJ858sB3CyaTGAyn1qog6V34TjkGS7/FqjjqYGRnaJqGqAAFA8AolVetSlezmWXQEKbJKYmjhJPtwtDGrf61qUgukQwZVB+OmAmP01CCm6vVjBD+LWdH5fywJ2/RwyAjDLbIyUdrwNYDWPf6IrHXsEctv1eABhMgsy1mXZ5giqSxshQzSRUiFAoeGF2vSTOd+r6HMm//tSxJQACqTLP+YN8oFmmWf8wb5Qi6SmceqOfr9f93bsNn53eXN/muljcJxuJc859DPS6cyW9ULJNC71+VJ3vgLHYyl3+hJf0RVAVWWHFkAAQDIDwXn+5plq75FbGgOPUUPj7flrg1ahBG69RqDSQ5pExGhmZk8mzKqTEqU/dVYuIS9Fbh4l+1Zd21i1C6SJqWck3H639Jn5fTL/VhvevqCckkrWABhlAncSl6r1e7SiMLRjIaaW2uBm/V5i6NUmEpkPGZDljAmRgWPaljuJCk//+1LEmoAKiMs/5LX2wWKZZvDR4eBqMQqN0ruUxJEf1J+flObF8lBHlraKpoA58qtWS3d7n+AMVSoFBUZnmEyAAEooBQzqnJ1OUUyQYRgMQI0DZJ4zky0ZRymzKrob3NzisckKCbjlcHkPHxrNJVS4x9XxXHonn8bMKaJerVXbc3xJhbnB+8USExLxMr7Y5TXI2d//+i1StUZkjvdlr2Wqn1Vvvq9toEACTN4AEHI3//+Oneyhdg6WRq0PMWSHc2TphsDod8d99mhQuA19W6ha2//7UsSiAArwzTnkSxiBT5nmsInjEHXW7Qw+mr63b7/YdJbe2t7bBnRW9hjNdwlqM1kaY/Z65ZblhvcM/NV1A9AETDel+Zyi7SUtTFUsysuCmGEz7Zfvf3ViGEBAt7hc99Kd0sefzlb13PZrf8sZc9R5nkDdtsjt2OQ01FtoljAXC3DTaPhVO3Sp8AWeIrBP2jNAQWL+3ldGLG0e1jjXinJL3w5UVabtdyfoExFBTDEhG64sFitvX93NCpNDZq/zPLL2FvVLJ62Igt4fMrtaHqik//tSxKoADbDRO+Ol6clLmaXwjD8ANQvc0PtMgygPnc4KyuAgNp/eqgAAYgCP/t00dqiUcxrmq7NXPvAKGDS89U1HxnpXUTRjdKo0/C/vGmp7A8At+z3nd61cVQTTlmV0ZDneZyVyWpROdb6hHRZql9eEvte1Rv+AEjGyioJoAiP7bejU9s27Ulf2g+FU/fgJeburZipBALALBp00teGKWtjzPCJjrkAa5e/Gm/NNNNGRUUbdKB94sZcOUPbUaBQp0tBtcLARe6xuCln1QYXihVX/+1LEp4LKPMsmoo8LUU0ZZKBV5lEA0AQf/bo6JdqMdHRbptsT1DAc3p2sr8uIRBsRHQGiMGlDl0lnf5yq0nWkzaz5v7PcVNH3ee5tckh+tKFsteXdRLXtDiT/2rKjyUtfma/sxCZabfrDFf7S/Y7E05VbPutGPbAEUpf409pEYfRTCERL8wGPFXsrVNrOGiBWW9u83ut+kAb2EwXKqJ8tuaX1VvPzFGsSxGJGKhpIHDjIteeN77o4WSU2y2wAMAGv9F9TJ4ZnR9U1CXbFRa3dlv/7UsSygkqIzSMBPzYBT5mkJCNl4BYcEZaH1EZy2DlMzFoUu7Od6bspgJ546//3zBOhHRJuxVToo8sGjUsOsPnGHwWMdmMM022lUXaV1NEiKbKKv/P96OcRMMJjyn4WLsud/PZLyHOpAiTasLCC2urmWe7MRIVnal+8d/c+6gPHREg+yiF3+2JU6jmNBtM+f4AEMly4h1HAeZQYpGyKh2CpJQAwAACkvmf//hmqtSJrmYCVpG8u9eIqS4fFRSVq9m5ES+eq5VezEuRWVov2csrd//tSxLwCyojNHqEvNEFPGWOUJeaI38EKEPlrT9Vzrdnb0zkscqNMZjhgxCtfbayVGrVWo5uCEgc7YMWPi3V5E5c1lu46mCZuZdjhmM/j15hljIC3UnSEafyyr/SYLBpQc5+FNNY2y9ZKZKMNM1tWLrwx6Gndpk9nbEbLOp2eoiIeQZtUf3y79/LS/3duHqUiy3KhPW+40PN6vdwhsGIj548iQjsXsDUMJ+zzLVkkHYrcz1akv0HgXYPCvajSzJrJUEPMaYlMoASQ3TMYA0YdTsL/+1LExgLKPM0coK8USTqZo0AD5XP3YGBHVW1ytuNttgkCSKymWmjmufRepZFqWMUnj+CYFxuHjcJ0XnqEJ9edhomCGa2kuRkog5QTZxeN/+r1f+5b7FVsop7/sqTVAcmtZaK991pQhZKHSjEsisYgC5rvJxuQpEItRUbhUCy+mDRSLLuFLXjLkJ9Y3t41qu5siCSFIq3p977d6r1cibKI0BCSbCm8QsTbxKywivgmdFQEDO0WdsrTW5h21eyNXa9fPdDFNp1SVStfWEAgCUQu7v/7UsTTgkpsyxrAo1RJQhniwBRmwKm/I777Z6PrkGqBTLP38MhHaKxI0NjbuLxOylYN/iZPQ9fXpC9g0hsj9kVpZRdc9V0U4hrUDqehKC85tkH6t1SB5RwAsM03/6em72DWemqlNWnf1dJT8n+38lqzt/s4Wd4h7DgqA4ULyUReVDvRKgCwgCIbDBaUMJt0FexT6Jattf3h3Kr9wuiKzn6GkQxpc8WMysoEuZyRpjoBfSnMMZR9F65hBcX6aEAEJCNG3xbO6vaLsDpwjh7az/W5//tSxN+ACaDNFgDl9oEImWX0FZ7KvJD9EM0Oro7toEAf/IyTclJjO55JVwfP7Ufg8FgG8VcNb8wRC/+SFJfJdTzhS5OI75Uf5dgfu/39/byPaQ0b7IpZ++pF1SuypgAOrw+SlJcyj5X9MpyH5GXS8LmF3+VIj0UlCj0vojHTGlp75tgGQjNY1j5zU6VSKu9UZWvkN9VgoHIgmQWJ4wNDTbp+ZqWwBAFVP/PB1VA1thlvW4ip6r7vW4zizm9xtBrRLGYQ5WtimwiQcbYbdjKJtWj/+1LE9YDNlM8QIusYAW0ZYmAtPwBpnjEJcmkgCAEE4Mf1HCzhl2zJJOX/TN5O8w5UzqKmIQiA6ltKo38tNUa+2wBAv4jfEhRIzt/rS5RJFCMWltCoTJg7QhhvtLdzdV79mgCpuNBCcs3j/lXkkKUCrV6nqixyOXWypzV+pN7a0Q1rW8ZaMToEgw5Cx/7zpzVfu8O3CQen53/1v+MpYU81TNd3d6gyZeRXmanWCJSfVLUQ6JF0vqyznQhSeSvVXqrr2xRv9VHn7/tp7VVFiKAFMP/7UsTvgA1MywwB6xgBCBllfBUfAJ5yZzclnuHMf9Rdy1zECnRnwIPFSJpYgEW360RZA2mtdVQs4fR6worNyapZCwaw0m6ONll6oi8zy/qSuZoePYff9XDbEaR1xR6wKd1AYoiv2oTGNuS1Q400IzA6/0IRTv+RZswSZwHWXeU5UyTfChkh4TEWOUut/rCnITUmet/jnzJpMklmVZid/n15DLUec1TWgQJktqojNIbPthVprD4TSk2zDbUWK0KcYpWdYDABbbfcpBFlg8XZeNl1//tSxPcADGTLFSHh+AHEGaFAEerATJPuDwGoArNyKz3U1yykXz5Kz9liAoV4BcA4gkjAWFDZakhmxgvrVdQxyRITopi/x+9YYVpltIIROf3bto49+YajNCTmMkt8WTMOj2KkVzT2PXZLJ3vvYltr74ypxO1aJbXIJFz0c/LXpyQ13ZjgWSBXgayH/KpwYaSPN0AmaKVTu+M6WSWWYCFWfslysszwX9Qiq41ezTbYBrdZ5dhCSQcfSYgFVgXQTfG1pfntm9CkZGK1oWNc03oSd5b/+1LE6oCLDM0OAIs2AXoZoiQZ4xCgoBDnpWUWZCClsZEte4PZS1lIIeB1CNSKFc6RJNSdjpqOEYTPU3H4lTVnFGTV8za47FtimadLm9zVRZ3Z22CzkCjOtrrcHWWbN4spfKkjtc65LM1Fak2GXJSlSB1Sqro5ZcLzZXNLB5Sycut1HAQ2E5AmIPmIgdGgy0WSNXDOC86VS7Jj7JVc6J0RqUVlD2gJ/LAQsIuZrGdIO6JHFszAGLZmtVV7/+8FV6NY8hVffkX8mWmyGXbppTal0f/7UsTtAMzEywoAhwuBbhlhoBljEFllLT7VayrdgbgEiAK1RzOySRSL5KTV9Pd2W6ITgeBAcNWl9RdSrpqi5iETa1buQwsm7mA/q+SN1b0M0IehWuiBxa68m7AOx4y+rSK5X2IpYiON0AACBQoRIHUe2o4sbm2F4BTrCIAAyIE6t7no+z9EU/G/8yBDBGCah2OGBb+oHGPGvfRHuxs7jDP7VTsW0/KDNWfg2Dni4jtOQbM+CGx42nXS3Qt73bXEjtIfvFrbMtRedG1REx7GPAIe//tSxOoBS5jLCgDLGIF5GWFgGWMQdIXsTvpnEzjo8BdhlMmFznnN8HECUDYDjeyuVfnMDNRurf//zvqCE7tVAU+pKXX6ojAKBWxqkCOCfFVrQD6tWPvh/GyPNWmfeisn/cVOr+8aCk5z+Pc09/5Qder3axfueD3JBL76Z7UAYRAApEeipormZaOkdb8gzJP6XgkzFSli8RpXGnx7VyUDlW6/kuYJMcHu9bsowk9ALUNy5OJBpWlBPcUZpDW0LvjVbZ9ve0rcSGtZt+i95wwm95H/+1LE6oCM1a8IAMxZAW2ZYWAZPxBiYqFiSVMtUEZd7CRShuXJADJl7WqCFIaO04osTWNYzW2yZOG/rNs5y4NV63hf7liePKkoIUdvpdktzhtxsMa39//V5arSQ7krxy81z9a0um6GGaxCFt+cCtOvNV7DID4XtB6vmQ58lTAeedDod157ldyCS9LoOB9NRwDS6RujVakMcst1LlJJFOar+DjOqp3KMWfk91Bvw5sEZGHXqT2TTTNrc06B2mzVppjDir3y0c008YjEiabiaElh5//7UsTngMq8zwqgtfiBohogwDC9cYgGGE0QiAaJ6mT3sBzswmQQwdWDGMsSYPi7TmcWoSU+l6C1EZI9SL6/ln3aRRYKqfUpgs8D6pYjFvPj4kK93Es/+3r0rR+5qnFbcyfoRq2lZVFr7dzoc3PYbJLYNGmOFEaSXSAAAUyGinZjncHz4yMrINYubObEUZi8P+w1vNcVB1WXvL2OUoveaohYL51xVH7zi0J4CD49+Im9K4ak5NJyIKgVDSNr3AU2nWWbBC8qwlQaGXpGHnOnnDiH//tSxOYAyvDNCwC9uEGPGWDAEL1x+7TiOLh9+McdUmS4/1bzQJE0s16ZNVNyDxzZuh20ttZ8mreHdKNI7x0nDZxgCN1rUKF6DYjbf+tsqfbPSbn5qxVMk/7/dmJNtWyjy2GRVzTUx+n1D4ufnn04YKXd8yNdQifLeLNGRAMxwExfM8zNytNv1cGgZEItfjmuir3GZlzM99OqKtfdMc+ZWFU1AhE9kx4f2O+YQmOH3e5xvYr8k16yf8kp0BfvARzZaBOQyQ+4J/WUIva3vKSlCbn/+1LE5gPKiMsIALX4gYsbIIAWvxG1wcGSochTVsOTUWIe9jTMUsxDt8fuuCzy4pjftNYQt7tdl2MX5kvJu7jxY/RxRF3bXoc+0BwraxojiIY0UCp9S1DnpDlVhqvFBgdZUgyYPnVoQjgV5DvfCo1UrVzp5H9id5q9LoeeaF1mo9WfWP3XofMQh/cD/7L5iI2UUwGwaeWKEOx8g+bDrzNTVcrHa091/WtXxVc4+0vzeAOVOP1Tx9jTvsa8uDLBPotBbA/k0vOd48CQpnkYs8yP4//7UsTogcpkywagrVgBlrLgQDWPIfrbZtxc8iVa1H7mzmNvEQUX1yTzr4kdLiPnpSYyJhItly2Iq1DIq10NxA4hqmvneGiO0bnGXZip9NDadm649a2m/+MXJtWzdE67fdMmK3mHfPkxxFWO8ZJVCAABHOM29IKhTnWz2PqZFz48B6nqvyoSDWQ1dJS/Keqn5H7Z9Z7gv+cSrlnaFJTYnPTjYdHalp9nMuyN+ZBKS5qDL4KM88qV1pdKy5HMsqVl5lkfbl5w8NhBT/wqBvtRCAQw//tSxOoAC6jNAgCxdklFmWEgFJ8AAZAYlRg0By+HOlZlUuZlWhOHIrRgcjQOWxwwq/SsrM8ZnI5zcLnMA9psWzvXQd0Udws7Ap4S5RVm3DoD2mZLtbkqd/6/9/xS/vsr8aXun9GWui3jp/RiDlDRHNkr6GiOSxRtOOhLFc0Iwaay0nIwaYmNCdTBpilbGdcG5ilbGdSBPilmMjKCD0Usx0agnoprjo1BOQllgtAVByCWuOlgWQSzkNbhZBLTGt7oZSjUH3Nb2T3j1NBG81nJjHn/+1LE8ILMKST+Aa0YCX+kX5QzIwF51wjsiBSEqqpM3xjUqTN7MalVUT8Y1War8Y2bNRMZlQhZh4Uzera6kzfG1JSYvjaquq/G1P1X42zQwon6qM3hROCihu4UWLkdkVNNFeFRUSV2RU44F8JhNYm9JDfF3iwqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7UsTtgMwZfvyhmHjJY5sfFBGaMaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tSxO6ADS1S7gGEcAlwohyUMI9BqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+1DEogPAAAGkAAAAIAAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tSxKGDwAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+1LEoYPAAAGkAAAAIAAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7UsShg8AAAaQAAAAgAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tSxKGDwAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+1LEoYPAAAGkAAAAIAAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg==", "dash": "data:audio/mpeg;base64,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", "wave": "data:audio/mpeg;base64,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", "boss": "data:audio/mpeg;base64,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5SmHPpS3Fgcdho4RMLCBHfscsxh3eGFC4JEFAq8PkANNxiS0yWYKKFxqlsE6an6jaDH63dbNvv6WLf5OTEEAL4ACWdYkHAJmr8ceqDhWbxJsanozD4ULNxkuwkE/DLzITKwm8XVDMSTpBrAyISZOsRuHy2CF9QWjE6QzhWpWrkqEvRHzKZgkaCpECipFLRUiAmllCwFLKePWhCyJX/L/+1LE8QILeHsczeSpAaYT4oXNmLJq///3qRsQ25bLuDAZllWCggQdA8oWFSJmL9YtrFG/xemrrFG6/9TP4qLf1Cv/1in+L/1ilUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsTsA0r8iRZN5EdBh44ihb0JkFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxOwDDNxvFs3lhUC2AyAMYYxMVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=", "win": "data:audio/mpeg;base64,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", "lose": "data:audio/mpeg;base64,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jKKoe2iWlyEkEdp/QQum/tWT31KLqEFYs0aRRQMUkEtCo+R/BfEfGe/iXq3t1b39/X29POC1oGdW924r4q/N0Gs/fmHZEwQBAAqgAGsZ4yJ1RGWFxSeZcZaw6cMKRdqI1FpGdCQvC5GzEEJfS+lFGx9jwFXNvlWtZtAfDWtCoh3KK+cBE/Bd3ltJG/Kt//tSxFAACxFNU6w8q5FpIGf1p6oY7dW/7enp/xex2oo6lqmSO/9WShAwEAA6AiYBZ0+6lDBwGqRPUg7xc494hcbyxZHUprCe7jBr3IM/3FMMN3BUjhXcK5AOcpcZbmr7PGiV+gp4vAsbOAWexwtGaiyyLZ+reW//yH/+wx8XjXqS7N8t/1qANAAIAp9ULPBnc8SnrT5TVIMRSplM1HU7ASbGLv3TOwaHTei9rE1mEB9hbT6uT0tHKSaoWS9lcr8zJbmAXVDRBsnrsJivSHc9px//+1LEVIALtQU3rWFLgXSfJZ2XthitvPa7e/clvR/5gf51t3///6IEQBgAKgBgAVtVYaFGoc4IgCr3dCgc9QFTzZ3cYOZUFG8PmAKjlmfM1228/mwsDcuxnphDQaPVqSLitcnEW50sbMg9PnAsnqSHEl2EP/Kt0Fr6N1Ty3/+Pa9AkDBQCQZcngorE4qrFJL2KiYwCNuUzDSepNEg6/jRhRg/djO4g1a+9NDAgpq7oMqr7WEgU0WkZS+xB1FYwjaIoWXElRU0ehrzH1+o91fNdav/7UsRVAAs87yutNPhBVRnkWae2iDfd5LfJVRCAAAIr9iJp8m/ArmWmJAEgB5sojIY2sgEh9u3TyYcP4cz1QkoLNRyYAAUYkf8nx9susB9Fq91DMvKkX2B2nsnBO0qSQgTo1DDP1ffqb3/1nPf/mORrdJ//6yAft23fcMZQcFrXemMjLzbpiks5IzKCpMWmVmHUHzluVug69iMTgoEMP3SGbLY6A8UX7vmehc9WFAb4+Fj7MEJtoi6fu/K7vIrb6sBACR5IBMlEIAmxqCM5RSAS//tSxFsDS0DtGm29soEikmOJhh6KKVM2dL1ktNaL6g4rGlNnelzhMSnY8uZpwKYlQKl/ziVVrVVUS3vQCHT9EhJWayRqIwKHuRiX+Mev+VdVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LEZ4PJxIsMDGDFwAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==", "waveclear": "data:audio/mpeg;base64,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KnGcLOUpvOjEr8rqRX06PmvpZR4YjU0uW1yy0VTQGipFiWuSLaijFJfSl9g2Ljq//67IMI0l0kkkAgJw//tSxAUACoTjY7z2gBFBGCq09JaCh3KkhT5HMJUwnLrtK1Q1lcdEcKLKGoLIxUMYIYcw4iEXjYvJE7WTSxdE9+sxbSN+k36k+aPrf+h026P9Tc2lfddZ00/ut+bq/TVEMEKC4CAAADibWIFyDpmAzAD4fDK+lPVZ53vI/+FNv4Jk2NT5FhpDzJpDJq7agrUB/0GtxnEf8W4t7/z8a1vVW+e5Kmv87b077+2zb33fTXVBBhkKA14ZIBBj0yehZ4flAL5yRp3nq4+GunL/r826q4b/+1LEEIAKbL9N55i0AUUgqD2FnUhjhGLM8ADjErJQtuC7gIXrUaK8C8Qf9R3DvR/7cRrfydtHW6FY3oq/OyNPK1Pv5OTlveJAgOEAAYkAEAc7ZcIMVPxRuaCXjqxcFZ0avhR6iEMpHQyLHN0cRXqJiK0E69cqRZUGXzv83irjx397Pfkv5XlWTP/25GW9tsj01O+yRo989OooQVxGZElIoa9homJqOYBhaHVUISa81/n/ofr9IjNhYOwOlTPfutMNjv9ed2oBP+o2pOF/oPwfEv/7UsQcAApw7UOniLiRRyCmNPKKkNPipWIFD2RH/ozqIiqqoz0SNfvhFxGyiPDIuNDDFMRuBCAQGu3k8COwI7KMNmZVc2oL2//2eF/s7Ue9elkQ8aU3hLiQbWBW/UbgPBP9VDbgBnMjfzcN0b+C6jcv7RnSGeBH4qEEPs6a93JU1frqQSA+EEA/uMBC0qO9TrdnXoC+31DyMLmopFZqTgln/OIaBqqCUd/LaCUmS/qR5JOW/kecWqjf3flqzv9uRlvOztnKyoeu+mV9899NAACB//tSxCcACW0FJyw06UFAJSOg9pWoIB7yGyGA98ABed7wdwzt/WJauofgzHZPHz9ZNIzzMnPgD/QqVAvGt/FtQi3L/GPoKm3/qLUn43/O+Je383MPr6UXWdQkBWp/OqRV1uLVAQAChYXiiLqJijYTeN1CpZlMop19AJLWBgrKNI5//+ajmmkck4GSf/+WrZYlUFeVcVOqPcjEVf535WIn/ng1/WGp3rd+JfKoM4FhkFA2LExEUWWUWzlFlFllXDl9sqGTWSxWUEDBAgYIWFhYVIn/+1LENwEI7H0WZ4jMQPmMF1STDKifWKtqFhcVFRUVFiRrxYWFcVFBZuK/rFVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==", "ult": "data:audio/mpeg;base64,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E2Ky//CsTgVgbG//FYmhWJoL/8NhNgsE0b3/+LkMhNit//tQxOIDiXAC8gAMYAl2kp1EMY0p//jYxwLkNhf/i4rAVicC///CbFRWBuP/4LkaFNioKriws3//1ioqLCwsLC7P/4qKiooLCwsLCoqKioo3/rFRUWFhYWFxUVFRUWFv9YqKigmFhYWFRUVFRQWFhYWFVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsTqgpLtoujDGM3BPgAdlBGMAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxNUBiiwA7QCMYAj7gFDIAIwAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LEoYPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsShg8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxKGDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LEoYPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsShg8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxKGDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LEoYPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsShg8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV"};
const Music=(()=>{
  let running=false, timer=null, nextT=0, step=0, bar=0, bpm=88, targetBpm=88, level=0, pendingLevel=0, root=ROOTS[0], motif=[], heartT=0, chk=0;
  const PROG=[0,2,3,1], PROG_BOSS=[0,1,3,2];
  function newMotif(){ motif=[]; let d=5+Math.floor(Math.random()*3); const rest=level>=2?0.25:0.45; for(let i=0;i<8;i++){ d+=Math.floor(Math.random()*5)-2; d=clamp(d,2,11); motif.push(Math.random()<rest&&i%2?null:d); } }
  function sched(s,t){
    return;
    const boss=level>=3, sc=boss?IN:YO, prog=boss?PROG_BOSS:PROG, chord=prog[Math.floor(bar/1)%4], spb=60/bpm/4, B=musBus;
    // --- percussion
    if(level===0){ if(s===0) shime(t,0.05,B); }
    if(level>=1){ if(s===4||s===12) shime(t,0.09,B); if(s===0) taiko(t,0.22,B,false); }
    if(level>=2){ if(s%2===0) shime(t,s%4===0?0.08:0.045,B); if(s===0||s===10) taiko(t,0.34,B,false); if(s===6||s===14) woodblock(t,0.05,B); }
    if(level>=3){ if([0,3,6,8,11,14].includes(s)) taiko(t,0.38,B,false); if(s===0&&bar%2===0) taiko(t,0.5,B,true); if(s===4||s===12) woodblock(t,0.09,B); }
    if(level>=4){ shime(t,s%4===0?0.1:0.05,B); if(s===15) taiko(t,0.3,B,false); }
    // --- bass
    const bf=nf(root/2,sc,chord,0);
    if(level>=1){ const pat=level>=3?[0,2,4,6,8,10,12,14]:level>=2?[0,3,6,8,11,14]:[0,8]; if(pat.includes(s)) bass(s%8===0?bf:bf*(level>=3&&s%4===2?2:1),t,spb*(level>=2?1.6:6),level>=3?0.16:0.12,B); }
    // --- pad (calm) / koto arpeggio
    if(level<=1&&s===0) { pad(nf(root,sc,chord,0),t,spb*16,0.05,B); pad(nf(root,sc,chord+2,0),t,spb*16,0.035,B); }
    if(level>=1){ const arp=[0,2,4,2,5,4,2,4]; const every=level>=2?1:2; if(s%every===0&&(level>=2||s%4!==2)){ const k=arp[(s/every)%8]; pluck(nf(root,sc,chord+k,1),t,level>=3?0.06:0.05,spb*3,B,0.15); } }
    // --- lead melody: koto (calm/battle) or shakuhachi flute (boss)
    if(s%2===0){ const n=motif[(s/2)%8]; const call=(bar%2===1)&&s>=12; if(n!=null){ const deg=call?n+(s===14?2:-1):n;
      if(boss) { if(s%4===0) flute(nf(root,sc,deg,1),t,spb*3.6,0.08,B); }
      else pluck(nf(root,sc,deg,1),t,level===0?0.07:0.09,spb*(level===0?5:2.5),B,0.35); } }
  }
  function tick(){
    if(!AC) return; const now=AC.currentTime; if(nextT<now-0.25) nextT=now+0.05;
    while(nextT<now+0.12){ sched(step,nextT); nextT+=60/bpm/4; step=(step+1)%16;
      if(step===0){ bar++; if(pendingLevel!==level){ level=pendingLevel; newMotif(); } else if(bar%2===0) newMotif(); bpm+=(targetBpm-bpm)*0.6; } }
  }
  return {
    dbg(){ return {running,level,bpm:Math.round(bpm),targetBpm:Math.round(targetBpm),bar}; },
    start(){ if(!AC||running) return; running=true; nextT=AC.currentTime+0.1; newMotif(); timer=setInterval(tick,25); },
    setStage(si){ root=ROOTS[si%ROOTS.length]; bar=0; step=0; newMotif(); },
    update(G,dt){
      chk-=dt; if(chk>0) return; chk=0.5;
      { let tier='heroic';
        if(G&&G.state==='play'){
          const lastWaves=G.waves&&G.waveIdx>=G.waves.length-2, danger=G.keepHp<G.keepMax*0.35, bossOn=G.enemies.some(e=>e.cls==='boss'&&!e.mini);
          if(bossOn||danger||(lastWaves&&G.enemies.length>0)) tier='boss';
          else if(G.enemies.length>0) tier='battle'; }
        SND.playMusic(tier); }
      if(!G||G.state!=='play'){ pendingLevel=0; targetBpm=84; return; }
      const n=G.enemies.length, boss=!!G.boss; let lv=n===0?0:n<8?1:2; if(G.waveIdx>=G.waves.length-3&&n>0) lv=Math.max(lv,2);
      if(boss) lv=3; if((boss&&G.boss.hp<G.boss.max*0.4)||G.keepHp<G.keepMax*0.3) lv=Math.max(lv,boss?4:2);
      pendingLevel=lv; targetBpm=Math.min(152,86+G.waveIdx*2.8+lv*9+G.si*2);
      if(G.keepHp<G.keepMax*0.3&&G.keepHp>0){ heartT-=0.5; if(heartT<=0){ heartT=0.9; sfx('heart'); } }
    },
    stinger(kind){ if(AUDIO_MODE<1) return; { const m={wave:'wave',boss:'boss',win:'win',lose:'lose',clear:'waveclear'}[kind]; if(m) SND.play(m,0.9); return; } { const a=GS(), m=GS_STINGER[kind]; if(a&&m){ try{ a.sfx(m); }catch(e){} return; } } if(!AC) return; const t=AC.currentTime+0.03, B=sfxBus, r=root;
      if(kind==='wave'){ for(let i=0;i<7;i++) taiko(t+i*(0.16-i*0.012),0.25+i*0.04,B,i===6); pluck(nf(r,YO,7,1),t+0.9,0.12,1.2,B,0.5); }
      else if(kind==='clear'){ for(let i=0;i<8;i++) pluck(nf(r,YO,5+i,1),t+i*0.055,0.12,0.8,B,0.4); gong(t+0.45,0.08,B); }
      else if(kind==='boss'){ taiko(t,0.7,B,true); taiko(t+0.45,0.7,B,true); taiko(t+0.9,0.8,B,true); gong(t+0.9,0.2,B); pluck(nf(r/2,IN,1,1),t+0.9,0.15,2,B,0.6); }
      else if(kind==='win'){ [5,7,9,10,12].forEach((d,i)=>pluck(nf(r,YO,d,1),t+i*0.14,0.14,1.1,B,0.5)); gong(t+0.7,0.2,B); taiko(t+0.7,0.5,B,true); }
      else if(kind==='lose'){ [9,7,6,5,2].forEach((d,i)=>pluck(nf(r,IN,d,0),t+i*0.32,0.13,1.6,B,0.6)); gong(t+1.5,0.18,B); }
    }
  };
})();

/* ---- sound effects ---- */
const GAP={coin:0.028,bow:0.05,hit:0.045,build:0.2,slam:0.2,die:0.04,deposit:0.03,hurt:0.15,ingot:0.05,warn:0.5,slash:0.06,magic:0.1,zap:0.08,fire:0.1,ice:0.1,buy:0.15,rank:0.2,dash:0.2,boss:1,horn:0.8,waveclear:1,crit:0.08,click:0.05,heart:0.4};
let coinStreak=0, coinLast=0;
/* ================================================================ recorded sound
   All audio is real recordings (Kenney CC0 effects, OpenGameArt CC0 music), decoded once and played back at
   their natural speed. Nothing is synthesized, so pitch is always correct. */
const SND=(()=>{
  const MUSIC={heroic:'./mus_heroic.mp3',
               battle:'./mus_battle.mp3',
               boss:'./mus_boss.mp3'};
  const buf={}; let master=null, sfxG=null, musG=null, decoding=false, ready=false;
  const cur={name:null,src:null,g:null};
  function b64(u){ const s=atob(u.split(',')[1]); const a=new Uint8Array(s.length); for(let i=0;i<s.length;i++) a[i]=s.charCodeAt(i); return a.buffer; }
  function init(){ if(!AC||decoding) return; decoding=true;
    master=AC.createGain(); master.gain.value=1; master.connect(AC.destination);
    sfxG=AC.createGain(); sfxG.gain.value=0.8; sfxG.connect(master);
    musG=AC.createGain(); musG.gain.value=0.55; musG.connect(master);
    applyMode();
    const keys=Object.keys(SOUNDS); let left=keys.length;
    keys.forEach(k=>{ try{ AC.decodeAudioData(b64(SOUNDS[k]),b=>{ buf[k]=b; if(--left===0){ ready=true; if(want) playMusic(want,true); } },()=>{ --left; }); }catch(e){ --left; } });
    /* stream the orchestral score: the heroic theme first, then battle and boss */
    /* v112: battle and boss tracks wait until the loading screen has gone, so they don't slow the first start */
    const afterBoot=fn=>{ if(!document.getElementById('boot')) fn(); else setTimeout(()=>afterBoot(fn),500); };
    ['heroic','battle','boss'].forEach((k,i)=>setTimeout(()=>afterBoot(()=>{ fetch(MUSIC[k]).then(r=>r.arrayBuffer()).then(ab=>new Promise((res,rej)=>AC.decodeAudioData(ab,res,rej)))
      .then(b=>{ buf['mus_'+k]=b; if(want===k) playMusic(k,true); }).catch(()=>{}); }), i*1500)); }
  function applyMode(){ if(!master) return; sfxG.gain.value=AUDIO_MODE>=1?0.8:0; musG.gain.value=AUDIO_MODE>=2?0.55:0; }
  const VARY={hit:0.07,slash:0.06,fire:0.05,zap:0.06,ice:0.05,crit:0.04,slam:0.03};   /* small pitch variety so repeated hits never sound identical */
  const last={}, GAPS={hit:0.06,coin:0.05,deposit:0.05,bow:0.07,slash:0.06,die:0.05,zap:0.08,magic:0.08,ingot:0.06,click:0.04,fire:0.08,ice:0.08,crit:0.07,ult:0.5};
  function play(name,vol){ if(!AC||AUDIO_MODE<1) return; if(!master) init(); const b=buf[name]; if(!b) return;
    const now=AC.currentTime; if(last[name]&&now-last[name]<(GAPS[name]||0.03)) return; last[name]=now;
    const src=AC.createBufferSource(); src.buffer=b; src.playbackRate.value=VARY[name]?(1+(Math.random()*2-1)*VARY[name]):1;
    const g=AC.createGain(); g.gain.value=vol==null?1:vol; src.connect(g); g.connect(sfxG); src.start(); }
  let want=null;
  function playMusic(name,force){ want=name; if(!AC) return; if(!master) init();
    if(cur.name===name&&!force) return; if(!buf['mus_'+name]) return;
    const t=AC.currentTime;
    if(cur.src){ const og=cur.g, os=cur.src; og.gain.cancelScheduledValues(t); og.gain.setValueAtTime(og.gain.value,t); og.gain.linearRampToValueAtTime(0,t+0.9); try{ os.stop(t+1.0); }catch(e){} }
    const b=buf['mus_'+name]; if(!b){ cur.name=null; cur.src=null; return; }
    const src=AC.createBufferSource(); src.buffer=b; src.loop=true; src.playbackRate.value=1;
    const g=AC.createGain(); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(1,t+0.9); src.connect(g); g.connect(musG); src.start(t);
    cur.name=name; cur.src=src; cur.g=g; }
  return {init,play,playMusic,applyMode,dbg:()=>({ready,decoded:Object.keys(buf).length,music:cur.name,rate:AC&&AC.sampleRate})};
})();
window.SND=SND;
function sfx(name,p=1){
  { const M={deposit:'deposit',coin:'coin',ingot:'ingot',build:'build',buy:'buy',rank:'rank',click:'click',bow:'bow',slash:'slash',crit:'crit',hit:'hit',die:'die',hurt:'hurt',
      slam:'slam',zap:'zap',magic:'magic',fire:'fire',ice:'ice',ult:'ult',dash:'dash',warn:'wave',horn:'wave',boss:'boss',waveclear:'waveclear',win:'win',lose:'lose'}[name];
    if(M) SND.play(M, name==='hit'?0.6:name==='coin'||name==='deposit'?0.6:name==='fire'||name==='zap'||name==='ice'?0.75:1); return; }
  if(AUDIO_MODE<1) return;
  { const a=GS(), m=GS_SFX[name]; if(a&&m){ const now=performance.now()/1000; if(lastSfx['gs_'+name]&&now-lastSfx['gs_'+name]<(GAP[name]||0.05)) return; lastSfx['gs_'+name]=now;
      try{ const o={}; if(name==='deposit'||name==='coin') o.step=Math.min(12,Math.floor((G&&G.stack||0)/8)); if(name==='deposit'||name==='coin'||name==='ingot') o.pitch=0; a.sfx(m,o); }catch(e){} return; } }
  if(!AC||AC.state!=='running') return; const now=AC.currentTime; if(lastSfx[name]&&now-lastSfx[name]<(GAP[name]||0.05)) return; lastSfx[name]=now;
  const t=now+0.005, B=sfxBus, g=AC.createGain(); g.connect(B);
  switch(name){
    case 'coin': { if(now-coinLast<0.45) coinStreak=Math.min(coinStreak+1,14); else coinStreak=0; coinLast=now;
      const f=nf(880,YO,coinStreak,0); aenv(g,t,0.002,0.13,0.18); osc('sine',f,t,0.2,g); const g2=AC.createGain(); g2.connect(B); aenv(g2,t,0.002,0.05,0.09); osc('square',f*2,t,0.1,g2); break; }
    case 'deposit': { const f=440*p*1.2; aenv(g,t,0.002,0.08,0.06); osc('triangle',f,t,0.08,g).frequency.exponentialRampToValueAtTime(f*1.5,t+0.05); break; }
    case 'ingot': aenv(g,t,0.002,0.09,0.25); osc('sine',1320*p,t,0.3,g); osc('sine',1980*p,t,0.2,g); break;
    case 'bow': { aenv(g,t,0.002,0.07,0.12); nz(t,0.14,g,'bandpass',2600,1.5).frequency.exponentialRampToValueAtTime(700,t+0.12); const g2=AC.createGain(); g2.connect(B); aenv(g2,t,0.001,0.05,0.07); osc('triangle',320,t,0.08,g2).frequency.exponentialRampToValueAtTime(150,t+0.07); break; }
    case 'hit': aenv(g,t,0.001,0.08,0.06); nz(t,0.07,g,'lowpass',1400); osc('sine',180,t,0.06,g).frequency.exponentialRampToValueAtTime(90,t+0.05); break;
    case 'slash': aenv(g,t,0.001,0.14,0.12); nz(t,0.14,g,'highpass',2800).frequency.exponentialRampToValueAtTime(6000,t+0.1); break;
    case 'crit': aenv(g,t,0.001,0.12,0.3); osc('sine',1760,t,0.32,g); osc('sine',2637,t,0.25,g); taiko(t,0.25,B,false); break;
    case 'magic': aenv(g,t,0.01,0.08,0.35); osc('sine',660,t,0.4,g).frequency.exponentialRampToValueAtTime(1320,t+0.3); osc('triangle',990,t,0.3,g).frequency.exponentialRampToValueAtTime(1980,t+0.25); break;
    case 'zap': aenv(g,t,0.001,0.1,0.12); nz(t,0.12,g,'bandpass',3500,2); osc('sawtooth',1600,t,0.1,g).frequency.exponentialRampToValueAtTime(220,t+0.1); break;
    case 'fire': aenv(g,t,0.02,0.14,0.35); nz(t,0.4,g,'lowpass',900).frequency.exponentialRampToValueAtTime(200,t+0.35); break;
    case 'ice': aenv(g,t,0.001,0.08,0.25); [2093,2637,3136].forEach((f,i)=>osc('sine',f,t+i*0.03,0.2,g)); break;
    case 'die': aenv(g,t,0.001,0.12,0.14); nz(t,0.15,g,'bandpass',1200,1); osc('square',520,t,0.12,g).frequency.exponentialRampToValueAtTime(130,t+0.12); break;
    case 'hurt': aenv(g,t,0.001,0.12,0.2); osc('sawtooth',300,t,0.2,g).frequency.exponentialRampToValueAtTime(110,t+0.18); taiko(t,0.2,B,false); break;
    case 'slam': taiko(t,0.9,B,true); aenv(g,t,0.005,0.3,0.6); nz(t,0.6,g,'lowpass',260); break;
    case 'dash': aenv(g,t,0.05,0.2,0.45); nz(t,0.5,g,'bandpass',500,0.8).frequency.exponentialRampToValueAtTime(2200,t+0.4); break;
    case 'warn': aenv(g,t,0.02,0.09,0.5); osc('sawtooth',220,t,0.55,g).frequency.linearRampToValueAtTime(440,t+0.5); break;
    case 'build': [0,2,4,5].forEach((d,i)=>pluck(nf(523.25,YO,d,0),t+i*0.07,0.14,0.6,B,0.3)); taiko(t+0.28,0.35,B,false); break;
    case 'buy': [4,7].forEach((d,i)=>pluck(nf(523.25,YO,d,0),t+i*0.08,0.14,0.5,B,0.3)); aenv(g,t,0.002,0.06,0.2); osc('sine',2093,t+0.16,0.2,g); break;
    case 'rank': [0,2,4,5,7].forEach((d,i)=>pluck(nf(659.25,YO,d,0),t+i*0.05,0.1,0.5,B,0.4)); break;
    case 'horn': { const lp=AC.createBiquadFilter(); lp.type='lowpass'; lp.frequency.setValueAtTime(300,t); lp.frequency.exponentialRampToValueAtTime(1800,t+0.5); g.disconnect(); g.connect(lp); lp.connect(B);
      aenv(g,t,0.08,0.22,1.1); osc('sawtooth',110,t,1.2,g).frequency.linearRampToValueAtTime(147,t+0.4); osc('sawtooth',165,t,1.2,g).frequency.linearRampToValueAtTime(220,t+0.4); taiko(t+0.1,0.5,B,true); break; }
    case 'waveclear': Music.stinger('clear'); break;
    case 'boss': Music.stinger('boss'); break;
    case 'click': aenv(g,t,0.001,0.05,0.04); osc('triangle',1200,t,0.05,g); break;
    case 'heart': taiko(t,0.3,B,false); taiko(t+0.18,0.2,B,false); break;
  }
}
document.addEventListener('click',e=>{ if(e.target.closest&&e.target.closest('button')) sfx('click'); },true);
function wakeAudio(){ silenceOldScore(); audioInit(); if(AC) SND.init(); { const a=GS(); if(a){ try{ if(a.unlock) a.unlock(); if(a.ctx&&a.ctx.state!=='running'&&a.ctx.resume) a.ctx.resume(); }catch(e){} } } if(AC&&AC.state!=='running'&&AC.resume) AC.resume().catch(()=>{}); if(AC) Music.start(); }
['pointerdown','touchstart','keydown'].forEach(ev=>document.addEventListener(ev,wakeAudio,{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{ if(!document.hidden) wakeAudio(); });

/* ================================================================ input */
const inp={x:0,y:0,active:false,id:null,ox:0,oy:0,keys:{}};
const joy=$('joy'), knob=$('knob'), touch=$('touch');
const ptrs=new Map(); let pinch=null;
const pdist=()=>{ const [a,b]=[...ptrs.values()]; return Math.hypot(a.x-b.x,a.y-b.y); };
touch.addEventListener('pointerdown',e=>{ audioInit(); Music.start(); ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(ptrs.size>=2){ inp.active=false; inp.id=null; inp.x=inp.y=0; joy.style.display='none'; if(!pinch) pinch={d:Math.max(20,pdist()),z:userZoom}; return; }
  if(inp.active||pinch) return; inp.active=true; inp.id=e.pointerId; inp.ox=e.clientX; inp.oy=e.clientY;
  joy.style.left=e.clientX+'px'; joy.style.top=e.clientY+'px'; joy.style.display='block'; knob.style.transform='translate(0,0)'; try{ touch.setPointerCapture(e.pointerId); }catch(_){} });
touch.addEventListener('pointermove',e=>{ if(ptrs.has(e.pointerId)) ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pinch&&ptrs.size>=2){ setZoom(pinch.z*pinch.d/Math.max(20,pdist())); return; }
  if(!inp.active||e.pointerId!==inp.id) return; const dx=e.clientX-inp.ox, dy=e.clientY-inp.oy, len=Math.hypot(dx,dy), R=56;
  const m=Math.min(len,R)/R, mag=m<0.1?0:Math.pow((m-0.1)/0.9,1.4); inp.x=len?dx/len*mag:0; inp.y=len?dy/len*mag:0; const k=Math.min(len,R)/(len||1); knob.style.transform=`translate(${dx*k}px,${dy*k}px)`; });
const endTouch=e=>{ ptrs.delete(e.pointerId); if(pinch&&ptrs.size<2&&ptrs.size===0) pinch=null; if(e.pointerId!==inp.id) return; inp.active=false; inp.id=null; inp.x=inp.y=0; joy.style.display='none'; };
touch.addEventListener('pointerup',endTouch); touch.addEventListener('pointercancel',endTouch);
addEventListener('keydown',e=>{ inp.keys[e.key.toLowerCase()]=true; audioInit(); });
addEventListener('keyup',e=>{ inp.keys[e.key.toLowerCase()]=false; });
addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&AC&&AC.state==='suspended') AC.resume(); });
function readInput(){ if(inp.active) return {x:inp.x,y:inp.y}; const k=inp.keys;
  let x=(k['d']||k['arrowright']?1:0)-(k['a']||k['arrowleft']?1:0), y=(k['s']||k['arrowdown']?1:0)-(k['w']||k['arrowup']?1:0); const l=Math.hypot(x,y); return l?{x:x/l,y:y/l}:{x:0,y:0}; }

/* ================================================================ DOM pools */
const numPool=[]; for(let i=0;i<48;i++){ const el=document.createElement('div'); el.className='num'; $('nums').appendChild(el); numPool.push({el,active:false,x:0,y:0,z:0,t:0}); }
function popText(x,y,z,txt,cls){ if(cls==='crit'&&txt==='CRIT') EFX('hit',x,Math.max(0.7,y*0.45),z,0.55); const n=numPool.find(p=>!p.active); if(!n) return; n.active=true; n.x=x+rand(-0.3,0.3); n.y=y; n.z=z; n.t=0; n.el.textContent=txt; n.el.className='num'+(cls?' '+cls:''); n.el.style.display='block'; }
let toastTimer=0, introTimer=0;
function toast(msg,dur=1.8){ const el=$('toast'); el.textContent=msg; el.classList.add('show'); toastTimer=dur; }
function bossIntro(name,kind){ if(G) G.camPunch=-0.22; 
 $('introImg').src=ART[kind]||ART.oni; $('bossImg').src=ART[kind]||ART.oni; $('introName').textContent=name; $('intro').classList.add('show'); introTimer=2.6; sfx('boss'); }

/* ================================================================ game state */
let G=null;
function startStage(si){ if(window.GK_EFX) window.GK_EFX.clear(); if(PILOT){ kayReset(); kayPreload(si); } document.body.classList.remove('cinema'); restoreFused(); if(G){ G.cleanupT=0; G.bossesDown=0; G.cine=null; G.seenBoss={}; G.lastBoss=null; } { const c=document.getElementById('cine'); if(c){ c.innerHTML=''; c.className=''; } } if(G&&G.etowers){ for(const t of G.etowers) scene.remove(t.g); }

  disposeGroup(dyn); $('labels').innerHTML='';
  numPool.forEach(n=>{ n.active=false; n.el.style.display='none'; });
  const HD=Object.assign({id:SAVE.hero},HEROES[SAVE.hero]||HEROES.ronin);
  LAYOUT=genLayout(si);
  buildEnvironment(si); fxInit(); vfx2Init(); for(const k in FX) FX[k].items.length=0;
  const st=STAGES[si];
  G={ si, st, state:'play', time:0, clock:0, waves:genWaves(si), waveIdx:0, spawners:[], kills:0, built:0,
    hero:{x:0,z:6,vx:0,vz:0,rot:Math.PI,hp:HD.hp*(1+0.08*PK('herohp')),max:HD.hp*(1+0.08*PK('herohp')),cd:0,alive:true,respawn:0,target:null,rt:0,flash:0,ax:0,moving:false,isHero:true,vel:heroVel(HD)},
    units:[], enemies:[], eshots:[], arrows:[], orbs:[], coins:[], parts:[], tgs:[], towerArchers:[], barracks:[], towers:{}, fences:{}, pads:[], builtIds:new Set(), up:new Set(),
    mine:null, forge:null, armory:null, heroDef:HD, ultCd:Math.min(8,ultMax()*0.3), ultFx:0, lvls:{}, armRemote:false, stack:6+PK('chest')*10, bonusTotal:0, diff:0, diffMul:1, sky2Cd:0, skyFall:null, bossScale:0, bossBounty:0, breaks:{}, breakT:0, ingots:0, keepMax:Math.round((HD.id==='shachi'?1.8:HD.id==='gasha'?1.3:HD.id==='orochi'?1.4:HD.id==='daidara'?1.5:HD.id==='enma'?1.6:HD.id==='brute'?1.15:(HD.pass&&HD.pass.castle)||1)*CFG.keepHp*(1+0.15*si)*(1+0.10*PK('bless'))), lean:{x:0,v:0}, wob:{x:0,v:0}, tweens:[],
    cards:[], mods:{}, cardOpen:false, cardPick:null, cardWaves:{}, shake:0, hitStop:0, focus:new T.Vector3(0,0,6), lastStack:-1, lastIng:-1, pillT:0, cpCap:CFG.cpBase+2*PK('cap'), gear:{archer:0,samurai:0,onmyoji:0,ninja:0,oniw:0,yari:0,teppo:0,sohei:0,miko:0,tanuki:0,sumo:0,kabuki:0,falcon:0,kusari:0,komainu:0,shugen:0,kunoichi:0,taiko:0,naginata:0,tate:0,foxmage:0,duelist:0,tidecaller:0,berserker:0,bowmaster:0,cannoneer:0},
    pending:[], boss:null, armOpen:false, armDismissed:false, ambT:0, zoom:1 };
  G.keepHp=G.keepMax;
  for(const k in LAYOUT.fences){
    const pts=LAYOUT.fences[k], planks=[], segs=[];
    for(let i=0;i<pts.length-1;i++){ const [ax,az]=pts[i],[bx,bz]=pts[i+1]; segs.push([ax,az,bx,bz]);
      const len=Math.hypot(bx-ax,bz-az), n=Math.max(1,Math.floor(len/0.42)), rot=Math.atan2(-(bz-az),bx-ax);
      for(let j=0;j<n;j++){ const t=(j+0.5)/n; planks.push({x:lerp(ax,bx,t),z:lerp(az,bz,t),rot,h:0,delay:0,tall:rand(0.9,1.1),w:len/n/0.42,wr:rand(-0.13,0.13)}); } }
    G.fences[k]={key:k,segs,planks,built:false,hp:0,max:Math.round(CFG.fenceHp*(1+0.12*si)*(1+0.1*PK('fence'))),shake:0,mid:pts[2]};
  }
  for(const d of LAYOUT.pads){
    const g=new T.Group(); g.position.set(d.x,0,d.z); const ing=d.cur==='ingot';
    const fupP=d.kind==='fup';
    if(BS.tp.pad){ const tileC=fupP?0xFFD34D:ing?0x62AEEF:0x6FDB4F; g.add(baseModel('pad'));
      g.add(mk(new T.BoxGeometry(2.36,0.06,2.36),new T.MeshLambertMaterial({color:tileC,emissive:tileC,emissiveIntensity:0.12}),0,0.12,0,false));
      const ring=new T.Mesh(new T.RingGeometry(0.72,0.82,40),new T.MeshBasicMaterial({color:0xFFFFFF,transparent:true,opacity:0.5,depthWrite:false})); ring.rotation.x=-Math.PI/2; ring.position.y=0.17; g.add(ring); }
    else if(W3()){ const tileC=fupP?0xFFD34D:ing?0x62AEEF:0x6FDB4F, rimC=fupP?0x9A7208:ing?0x1F4C78:0x2F6A22;
      const slab=new T.CylinderGeometry(2.0,2.12,0.16,4,1); slab.rotateY(Math.PI/4); g.add(mk(slab,toon(0xA8A296),0,0.08,0,false));
      const slab2=new T.CylinderGeometry(1.86,1.94,0.06,4,1); slab2.rotateY(Math.PI/4); g.add(mk(slab2,toon(rimC),0,0.18,0,false));
      g.add(mk(new T.BoxGeometry(2.45,0.06,2.45),new T.MeshLambertMaterial({color:tileC,emissive:tileC,emissiveIntensity:0.18}),0,0.2,0,false));
      const ring=new T.Mesh(new T.RingGeometry(0.72,0.82,40),new T.MeshBasicMaterial({color:0xFFFFFF,transparent:true,opacity:0.45,depthWrite:false})); ring.rotation.x=-Math.PI/2; ring.position.y=0.24; g.add(ring);
      for(const [cx,cz] of [[1.25,1.25],[-1.25,1.25],[1.25,-1.25],[-1.25,-1.25]]){ g.add(mk(new T.CylinderGeometry(0.12,0.15,0.3,6),toon(0x8E8A84),cx,0.22,cz,false)); g.add(mk(new T.SphereGeometry(0.09,8,6),toon(0xF5C542),cx,0.42,cz,false)); } }
    else { g.add(mk(new T.BoxGeometry(2.8,0.12,2.8),new T.MeshLambertMaterial({color:fupP?0x9A7208:ing?0x1F4C78:0x2F6A22}),0,0.06,0,false));
    g.add(mk(new T.BoxGeometry(2.45,0.14,2.45),new T.MeshLambertMaterial({color:fupP?0xFFD34D:ing?0x62AEEF:0x6FDB4F}),0,0.1,0,false)); }
    const fill=mk(new T.BoxGeometry(BS.tp.pad?2.36:2.45,BS.tp.pad?0.1:0.15,BS.tp.pad?2.36:2.45),new T.MeshLambertMaterial({color:0xF4FFE8,transparent:true,opacity:.75}),0,BS.tp.pad?0.13:W3()?0.2:0.11,0,false); fill.scale.set(0.001,1,0.001); g.add(fill);
    g.visible=false; dyn.add(g);
    const el=document.createElement('div'); el.className='pad'+(fupP?' fup':ing?' ing':''); el.innerHTML=(ICONS[d.kind]?`<span class="ic">${ICONS[d.kind]}</span>`:'')+'<b></b>'+(d.kind==='aup'?'<i class="lv">Lv 2</i>':''); el.style.display='none'; $('labels').appendChild(el);
    G.pads.push(Object.assign({},d,{paid:0,carry:0,standT:0,active:false,done:false,doneT:-1,g,fill,el,numEl:el.querySelector('b'),shown:-1}));
  }
  refreshPads();
  for(let i=0;i<14;i++){ const a=rand(0,Math.PI*2), r=rand(3,7); G.coins.push({kind:'gold',st:0,x:Math.cos(a)*r,y:0.15,z:-2+Math.sin(a)*r*0.8,vx:0,vy:0,vz:0,t:1,bounces:2,spin:rand(0,6)}); }
  for(let i=0;i<PK('vet');i++) spawnUnit('archer',rand(-1,1),5);
  hero.g.visible=true; hero.bow2.visible=false; hero.bow.material.color.setHex(0x3A1F1A);
  { const GRADE={sakura:'linear-gradient(180deg,#FFD9E8,#FFF3D0)',bamboo:'linear-gradient(180deg,#D8F5C0,#EAFFE0)',autumn:'linear-gradient(180deg,#FFD9A8,#FFE9C8)',
      snow:'linear-gradient(180deg,#CFE6FF,#EAF4FF)',volcano:'linear-gradient(180deg,#FFB08A,#FFD8B0)',swamp:'linear-gradient(180deg,#CFE8B0,#E8F5D0)',
      grave:'linear-gradient(180deg,#C9BFE0,#E4DCF0)',storm:'linear-gradient(180deg,#BFD4F0,#DCE8FA)',mist:'linear-gradient(180deg,#CFE6D0,#E6F2E4)',
      coast:'linear-gradient(180deg,#BFE8F5,#FFF4D8)',cave:'linear-gradient(180deg,#B8AEDC,#D8D0EA)',eclipse:'linear-gradient(180deg,#E0A0B8,#C8A0C0)',
      forest:'linear-gradient(180deg,#BCE8B0,#DCF2CC)',ember:'linear-gradient(180deg,#FFA878,#FFD0A8)',temple:'linear-gradient(180deg,#F0E6D0,#FAF4E4)',
      moon:'linear-gradient(180deg,#B8C8F0,#DCE4FA)'}[st.theme]||'linear-gradient(180deg,#FFE8D0,#FFF6E4)';
    const MD=window.__mood||{}; $('grade').style.background=MD.grad||GRADE; $('grade').style.opacity=String(MD.op||0.5); $('vig').style.opacity='1'; }
  $('avatar').src=ART[HD.sprite]||ART.hero;
  $('ingPill').style.display='none'; $('bossbar').style.display='none'; $('breakCard').classList.remove('show'); closeArmory(); G.rosterKey=null; G.cbKey=null;
  showScreen(null);
  updateHud(true);
  { const d=DIFFS[window.__pendDiff||0]||DIFFS[0]; G.diff=d.id; G.diffMul=d.mul; G.diffReward=d.reward; window.__pendDiff=0;
    if(d.id) setTimeout(()=>toast(d.name+' difficulty: enemies x'+d.mul+', rewards x'+d.reward,2.6),1200); }
  if(si>=39){ const t2=si>=49; let n=0;   /* late stages start with a ready-made palisade so the opening is fair */
    for(const p of G.pads){ if(p.kind!=='fence'||p.done) continue; const f=G.fences[p.fence]; if(!f) continue;
      p.done=true; p.active=false; p.g.visible=false; p.el.style.display='none'; G.builtIds.add(p.id);
      f.built=true; f.hp=f.max; f.planks.forEach((pl,i)=>{ pl.h=0; pl.delay=i*0.02; }); n++;
      if(t2){ f.tier=2; f.max=Math.round(f.max*1.5); f.hp=f.max;
        const up=G.pads.find(q=>q.kind==='fup'&&q.target===p.fence); if(up){ up.level=2; up.cost=Math.round(up.cost*1.5); } } }
    if(n){ refreshPads(); setTimeout(()=>toast(t2?'Iron palisades stand ready · upgrade them on the yellow pads':'Palisades stand ready · upgrade them on the yellow pads',2.6),2700); } }
  stageStartV65(si); tutStart(si);
  { const bw=st.baseWaves||st.waves; G.paceEco=si>=5&&st.waves<bw?Math.pow(bw/st.waves,PACE_ECO):1;   /* v101: shorter stage, richer economy */
    if(G.paceEco>1){ G.mods.kill=(G.mods.kill||1)*G.paceEco; G.mods.waveBonus=(G.mods.waveBonus||1)*G.paceEco; } }
  if(CH3()){ CH3().clear(); const ks=[HD.sprite,st.boss,st.boss2,'brute'];
    for(const w of (G.waves||[])) for(const g of w.g) if(/^(boss|mini|div):/.test(g[0])) ks.push(g[0].slice(g[0].indexOf(':')+1));
    const sid=summonId&&summonId(); if(sid&&HEROES[sid]) ks.push(HEROES[sid].sprite);
    try{ CH3().prebuild([...new Set(ks.filter(k=>k&&CH3().has(k)))]); }catch(err){ console.warn('3D prebuild',err&&err.message); } }
  /* perf: compile every shader for this stage now, not in the middle of the first fight */
  G.ally=null; G.sumLeft=summonId()?1:0; G.combos=0;
  _perfGrace=3; renderer.shadowMap.needsUpdate=true; try{ renderer.compile(scene,camera); }catch(err){}
  toast(`Stage ${si+1}: ${st.name}${window.__mood&&window.__mood.n!=='Midday'?' · '+window.__mood.n:''}`,2.4); wakeAudio(); if(AUDIO_MODE===0) setTimeout(()=>toast('Sound is off: tap 🎵 to turn it on',2.6),2600); if(AC){ Music.setStage(si); Music.start(); }
}
function refreshPads(){ for(const p of G.pads){ if(p.active||p.done) continue; if(p.req.every(r=>G.builtIds.has(r))) activatePad(p); } }
function activatePad(p){ p.active=true; p.done=false; p.paid=0; p.g.visible=true; p.g.scale.setScalar(0.01); G.tweens.push({obj:p.g,t:0,dur:0.35,delay:0.15,to:1}); }
const U=id=>G.up.has(id);
const cpUsed=()=>G.units.reduce((s,u)=>s+CLS[u.cls].cp,0);

/* ================================================================ spawning */
function spawnUnit(cls,x,z){
  const D=CLS[cls], hpMul=MOD('squadHp')*((cls==='samurai'||cls==='oniw')?1+0.4*(G.gear[cls]||0):1)*(1+0.1*LV('m_vital'))*(1+0.08*PK('squadhp'))*(PASS('samurai')?1.15:1)*(PASS('namazu')?1.25:1)*(PASS('shuten')?1.3:1)*(PASS('benkei')?1.45:1)*PG('squadHp')*troopHpMul(cls);
  G.units.push({cls,hpK:troopHpMul(cls),x,z,rot:Math.PI,hp:D.hp*hpMul,max:D.hp*hpMul,cd:rand(0,D.cd),alive:true,target:null,rt:rand(0,0.3),flash:0,moving:false,seed:rand(0,10),xp:0,rank:0,st:'idle',slot:G.units.length});
}
const MUTS=[   /* v80: elites appear from stage 2, more kinds, double loot */
  {id:'iron',   name:'Ironclad',     col:0xB8C4D0, from:1, w:3},
  {id:'shield', name:'Warded',       col:0x7FC8FF, from:2, w:3},
  {id:'swift',  name:'Swift',        col:0xFFE27A, from:2, w:3},
  {id:'rage',   name:'Enraged',      col:0xFF6A4A, from:3, w:3},
  {id:'warlord',name:'Warlord',      col:0xFF9A3A, from:4, w:2},
  {id:'regen',  name:'Regenerating', col:0x6CFF8C, from:5, w:2},
  {id:'split',  name:'Splitting',    col:0xC8FF7A, from:6, w:2},
  {id:'phase',  name:'Phasing',      col:0xB49CFF, from:7, w:2},
  {id:'healer', name:'Chanting',     col:0x8CFFB4, from:8, w:2}];
function rollMutation(e){
  if(!e||e.cls==='boss'||e.noMut||G.si<1) return;
  const chance=Math.min(0.3,0.06+0.01*G.si);
  if(Math.random()>chance) return;
  const pool=MUTS.filter(m=>G.si>=m.from); if(!pool.length) return;
  let tot=pool.reduce((a,m)=>a+m.w,0), r=Math.random()*tot, pick=pool[0];
  for(const m of pool){ r-=m.w; if(r<=0){ pick=m; break; } }
  applyMut(e,pick); }
function applyMut(e,pick){ const ED=EN[e.cls]; if(!pick||(ED&&(ED.treasure||ED.sapper))) return;
  e.mut=pick.id; e.mutCol=pick.col; e.max=Math.round(e.max*(1.6+0.02*G.si)); e.hp=e.max;
  if(pick.id==='shield') e.ward=e.max*0.6;
  if(pick.id==='swift') e.speed*=1.45;
  if(pick.id==='rage') e.rage=true;
  if(pick.id==='split') e.split=2;
  if(pick.id==='healer') e.healer=true;
  popText(e.x,2.2,e.z,'ELITE · '+pick.name,'crit');
}
function splitEnemy(e){
  if(!e.split) return; const n=e.split; e.split=0;
  for(let i=0;i<n;i++){ const c=spawnEnemy(e.cls,e.lane);
    if(c){ c.noMut=true; c.x=e.x+rand(-1.2,1.2); c.z=e.z+rand(-1.2,1.2); c.wp=e.wp;
      c.max=Math.round(e.max*0.4); c.hp=c.max; c.speed=e.speed*1.15; c.dmg=e.dmg*0.6; } }
  spawnParticles(e.x,1,e.z,14,0xC8FF7A,5,0.5,1.3,0);
}
function spawnEnemy(type,laneIdx,near){
  const lane=LAYOUT.lanes[laneIdx]; let [x,z]=lane[0]; let wp=1;
  if(near){ x=near.x+rand(-2,2); z=near.z+rand(-2,2); wp=near.wp||1; }
  const hs=STAGES[0].hp*(1+Math.max(0,G.clock)/300);  /* normal enemies no longer scale with stage number */
  const e={lane:laneIdx,wp,x:x+rand(-1.2,1.2),z:z+rand(-1.2,1.2),rot:0,cd:rand(0.2,1),rt:0,target:null,flash:0,dead:false,moving:true,seed:rand(0,10),atk:0,
    slowT:0,slowF:0,freezeT:0,burnT:0,burnDps:0,stunT:0,burnFx:0};
  if(type.startsWith('boss:')||type.startsWith('mini:')||type.startsWith('div:')){
    const guest=type.startsWith('div:'), mini=type.startsWith('mini:'), kind=type.slice(guest?4:5), D=BOSSES[kind]; e.mini=mini||kind==='brute'; e.guest=guest;
    { const base=BOSSES[G.st.boss].hp+(G.st.boss2?BOSSES[G.st.boss2].hp:0);
      if(!G.bossScale) G.bossScale=Math.min(1,((BOSSES[G.st.boss].super?9000:2600)*Math.pow(G.si+1,1.25))/base); }
    Object.assign(e,{cls:'boss',kind,hp:(e.mini?BOSSES.brute.hp*(1+0.35*G.si)*(kind!=='brute'?1.3:1):guest?Math.min(D.hp,9000*Math.pow(G.si+1,1.25))*0.6:D.hp*G.bossScale)*(G.diffMul||1),speed:D.speed,rad:D.rad,st:'move',atkT:1.5,pi:0,timer:0,dmg:30*(1+0.25*G.si)*(G.diffMul||1)*(D.super?1.95:1)});
    e.max=e.hp; bossInit(e);
    const m={g:new T.Group()};
    Object.assign(e,m); e.mats=bossMats(e.g);
    if(guest){ sfx('warn'); sfx('slam'); G.shake=Math.max(G.shake,0.6); try{ flashRing(0xFFD15A); }catch(_){}
      fx('fx_seal',e.x,0.2,e.z,11,0.9,0xFFD15A,{flat:true,spin:2,grow:1.3}); spawnParticles(e.x,(D.h||5)*0.5,e.z,36,0xFFE27A,7,0.8,1.5,-6);
      toast(`⚡ A Divine guardian descends: ${D.name.split(',')[0]} marches on the keep!`,3.4); }
    else if(e.mini){ sfx('warn'); toast(kind==='brute'?'An aooni brute approaches!':`Mini-boss: a shade of ${D.name} approaches!`,2.2); }
    else { G.boss=e; setTimeout(()=>bossCine(e),40); $('bossName').textContent=D.name; $('bossbar').style.display='block'; bossUiInit(e); }
  } else {
    const D=EN[type], dm=G.diffMul||1;
    const grow=1+0.16*G.si, hurt=1+0.08*G.si;
    Object.assign(e,{cls:type,hp:(D.hp*hs*grow+120*Math.floor(G.si/10))*dm,speed:D.speed*rand(0.9,1.1),rad:D.rad,dmg:D.dmg*hurt*dm}); e.max=e.hp; if(G.rule==='swarm'){ e.hp*=0.5; e.max=e.hp; }
  }
  if(e.cls!=='boss') rollMutation(e);
  G.enemies.push(e); return e;
}
const PART_POOL=[]; let _partRing=0;
function partCap(){ return QL>=0.9?880:QL>=0.6?600:QL>=0.45?420:300; }
function newPart(){ const P=G.parts, cap=partCap(); let o;
  if(P.length>=cap){ _partRing=(_partRing+1)%P.length; o=P[_partRing]; }   /* full: recycle an old particle in place */
  else { o=PART_POOL.pop()||{}; P.push(o); } return o; }
function spawnParticles(x,y,z,n,color,spd=4,life=0.5,size=1,grav=-9){ if(QL<1&&!(G&&G._vfx)){ n=Math.max(1,Math.round(n*QL)); if(QL<0.5&&Math.random()>0.6) return; }
  for(let i=0;i<n;i++){ const a=rand(0,Math.PI*2), s=rand(0.4,1)*spd, o=newPart();
    o.x=x; o.y=y; o.z=z; o.vx=Math.cos(a)*s; o.vy=rand(0.5,1.4)*spd*0.8; o.vz=Math.sin(a)*s; o.life=life; o.max=life; o.size=size*rand(0.7,1.3); o.col=color; o.grav=grav; o.rx=rand(0,3); o.ry=rand(0,3); }
}
function pushPart(q){ const o=newPart(); Object.assign(o,q); }
function spawnLoot(x,z,n,kind='gold'){ for(let i=0;i<n;i++){ const a=rand(0,Math.PI*2), s=rand(1.5,3.2); G.coins.push({kind,st:0,x,y:0.9,z,vx:Math.cos(a)*s,vy:rand(4.5,6.5),vz:Math.sin(a)*s,t:0,bounces:0,spin:rand(0,6)}); } }
function stackTop(kind){ const h=G.hero; if(kind==='ingot') return {x:h.x+RIGHT.x*0.62,y:1.55+G.ingots*CFG.ingotStep,z:h.z+RIGHT.z*0.62}; return {x:h.x,y:heroTop()+0.2+Math.min(G.stack,CFG.stackCap)*CFG.coinStep,z:h.z}; }
function payFx(n,tx,tz,kind){ for(let i=0;i<Math.min(n,18);i++){ const top=stackTop(kind); G.coins.push({kind,st:2,x:top.x,y:top.y,z:top.z,sx:top.x,sy:top.y+i*0.05,sz:top.z,tx:tx+rand(-0.5,0.5),tz:tz+rand(-0.5,0.5),t:-i*0.03,dur:0.32,spin:0}); } }

/* ================================================================ combat */
const EGRID={cell:6, map:new Map(), stamp:-1};
function egKey(cx,cz){ return cx*4096+cz; }
function egBuild(){
  const f=(G&&G.frame)||0; if(EGRID.stamp===f) return; EGRID.stamp=f;
  const m=EGRID.map; m.clear(); const c=EGRID.cell;
  for(const e of G.enemies){ if(e.dead) continue;
    const k=egKey(Math.floor(e.x/c),Math.floor(e.z/c));
    let a=m.get(k); if(!a){ a=[]; m.set(k,a); } a.push(e); } }
function eachEnemyNear(x,z,r,cb){
  egBuild(); const c=EGRID.cell, x0=Math.floor((x-r)/c), x1=Math.floor((x+r)/c), z0=Math.floor((z-r)/c), z1=Math.floor((z+r)/c);
  for(let cx=x0;cx<=x1;cx++) for(let cz=z0;cz<=z1;cz++){ const a=EGRID.map.get(egKey(cx,cz)); if(!a) continue;
    for(let i=0;i<a.length;i++){ const e=a[i]; if(!e.dead&&!e.burrow) cb(e); } } }
function nearestEnemy(x,z,range,exclude){
  let best=null, bd=range*range;
  eachEnemyNear(x,z,range+2,e=>{ if(e===exclude) return; const dx=e.x-x, dz=e.z-z, d=dx*dx+dz*dz-e.rad*e.rad*0.5; if(d<bd){ bd=d; best=e; } });
  return best; }
function nearestPlayer(x,z,range){ let best=null, bd=range*range; const h=G.hero;
  if(h.alive){ const d=(h.x-x)**2+(h.z-z)**2; if(d<bd){ bd=d; best=h; } }
  for(const u of G.units){ if(!u.alive) continue; const d2=(u.x-x)**2+(u.z-z)**2, tt=CLS[u.cls].taunt;
    if(tt&&d2<tt*tt){ const dd=d2*0.05; if(dd<bd){ bd=dd; best=u; } continue; }   /* shield guard draws foes onto himself */
    const d=d2*(u.cls==='samurai'?0.7:1); if(d<bd){ bd=d; best=u; } } return best; }
const ELCOL={fire:0xFF7A2A, frost:0x7FE3FF, ice:0x9FEFFF, bolt:0xFFE45C};
/* v96: six more hero elements. Each has its own colour, impact bloom, aura and a light combat touch (see elemStatus). */
Object.assign(ELCOL,{wind:0xBFF7D0, water:0x4FB7FF, earth:0xD2A25A, venom:0x9BE04A, holy:0xFFF2B0, shadow:0xB06CFF});
const EL_NEW=new Set(['wind','water','earth','venom','holy','shadow']);
const EL_NAME={fire:'Fire',ice:'Frost',frost:'Frost',bolt:'Thunder',wind:'Wind',water:'Tide',earth:'Earth',venom:'Venom',holy:'Radiance',shadow:'Shadow'};
const EL_HX={fire:'hx_fire',bolt:'hx_bolt',ice:'hx_ice',frost:'hx_ice',wind:'v2_petal',water:'fx_splash',earth:'v2_shard',venom:'fx_splash',holy:'v2_rays',shadow:'fx_seal'};
const ATK_FAM={comet:'fox',lance:'ice',bloom:'orb',sweep:'melee',thrust:'blade'};   /* hero upgrades filter by the family an attack belongs to */
const ATK_NAT={orb:'shadow',bolt:'bolt',comet:'fire',lance:'ice',wind:'wind',bloom:'venom'};
const ATKN={arrow:'Arrow',wind:'Wind Volley',orb:'Arcane Orb',fox:'Foxfire',melee:'Cleave',blade:'Dash Slash',ice:'Frost',bolt:'Thunder Chain',flame:'Flame',comet:'Fire Comet',lance:'Frost Lance',bloom:'Venom Bloom',sweep:'Crescent Sweep',thrust:'Piercing Thrust'};
const FUSE_LONG=[
  {k:'orb',n:'Arcane Orb',d:'A big slow orb that bursts on the crowd'},
  {k:'bolt',n:'Thunder Chain',d:'Lightning that jumps from foe to foe'},
  {k:'comet',n:'Fire Comet',d:'A blazing comet that leaves foes burning'},
  {k:'lance',n:'Frost Lance',d:'A spear of ice through a whole line, slows them'},
  {k:'wind',n:'Wind Volley',d:'Three razor gusts at three foes'},
  {k:'bloom',n:'Venom Bloom',d:'A poison flower; foes keep taking damage'}];
const FUSE_SHORT=[
  {k:'blade',n:'Dash Slash',d:'A lunging cut with big critical hits'},
  {k:'melee',n:'Cleave',d:'A wide arc that hits everyone close'},
  {k:'sweep',n:'Crescent Sweep',d:'A huge sweeping swing with a glowing blade trail'},
  {k:'thrust',n:'Piercing Thrust',d:'A lunging stab with a shockwave down the line'}];
const FUSE_RANGE={orb:12.5,bolt:12.5,comet:12.5,lance:13,wind:12.5,bloom:12.5,blade:3.8,melee:3.8,sweep:4.6,thrust:4.8};
(function(){ try{ const st=document.createElement('style'); st.textContent='.gk-sub2{margin:12px 2px 6px;font-weight:800;font-size:12px;letter-spacing:.08em;text-transform:uppercase;opacity:.8}.gk-opts{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.gk-opt{text-align:left;padding:9px 11px;border-radius:12px;border:2px solid rgba(255,255,255,.16);background:rgba(24,18,56,.72);color:#fff;font:inherit;cursor:pointer}.gk-opt b{display:block;font-size:13px}.gk-opt small{display:block;opacity:.78;font-size:11px;line-height:1.25;margin-top:2px}.gk-opt.on{border-color:var(--c,#FFD34D);background:linear-gradient(160deg,rgba(255,211,77,.22),rgba(24,18,56,.8));box-shadow:0 0 12px -2px var(--c,#FFD34D)}.gk-opt i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px;background:var(--c,#fff);vertical-align:-1px}'; document.head.appendChild(st); }catch(e){} })();
function arrowEl(){ return U('fire1')?'fire':U('frost1')?'frost':U('bolt1')?'bolt':null; }
const LV=id=>(G&&G.lvls&&G.lvls[id])||0;
function arrowMul(){ return armyPass()*steelMul()*(1+0.08*PK('arrows'))*(1+0.06*LV('m_arrow')); }
const BRANCHES={
  fire:   {name:'Fire Archers', col:0xFF7A2A, desc:'Arrows set foes ablaze',            dmg:1.0, cd:1.0},
  ballista:{name:'Ballista',    col:0xD9C49A, desc:'Huge bolts that pierce a whole line', dmg:2.1, cd:1.7},
  frost:  {name:'Frost Archers',col:0x9FE6FF, desc:'Arrows slow and can freeze foes',    dmg:0.9, cd:0.95}};
function fireArrow(sx,sy,sz,target,dmg,src,branch){ const d=Math.hypot(target.x-sx,target.z-sz);
  const B=branch&&BRANCHES[branch];
  G.arrows.push({sx,sy,sz,t:0,dur:Math.max(0.07,d/CFG.arrowSpeed/(branch==='ballista'?0.8:1)),target,dmg:dmg*(src&&src.cls&&TTYPE[src.cls]?troopMul(src.cls):arrowMul())*(B?B.dmg:1),src,
    el:branch==='fire'?'fire':branch==='frost'?'ice':arrowEl(),branch}); sfx('bow'); }
function offerBranch(tw){
  G.cardOpen=true; G.branchFor=tw;
  $('cardPick').classList.add('show');
  $('cardPick').querySelector('h3').textContent='Tower level 3: choose a path';
  $('cardPick').querySelector('p').textContent='This choice is permanent for this tower';
  $('cardRow').innerHTML=Object.entries(BRANCHES).map(([k,B])=>`<button class="battlecard" data-branch="${k}"><b style="color:#${B.col.toString(16).padStart(6,'0')};text-shadow:0 1px 0 #2A2433">${B.name}</b><span class="good">${B.desc}</span><span class="bad">${k==='ballista'?'Fires 40% slower':k==='frost'?'10% less damage':'Burn stacks on bosses'}</span></button>`).join('');
}
const TFLAME={};   /* 8-frame looping brazier flame (warm for fire archers, cold for frost archers) */
function towerFlameTex(k){ if(TFLAME[k]) return TFLAME[k]; const src=SPR['tflame_'+k]; if(!src) return texBlank();
  const t=texLoader.load(src); t.wrapS=T.ClampToEdgeWrapping; t.repeat.set(1/8,1); t.offset.set(0,0); return (TFLAME[k]=t); }
function chooseBranch(k){ const tw=G.branchFor; $('cardPick').classList.remove('show'); G.cardOpen=false; G.branchFor=null; if(!tw) return;
  tw.branch=k; const B=BRANCHES[k];
  if(tw.deco){ tw.deco.children.forEach(m=>{ if(m.material&&m.material.color&&m.geometry&&m.geometry.type==='RingGeometry') m.material.color.setHex(B.col); }); }
  if(k==='fire'||k==='frost'){ const fl=new T.Mesh(new T.PlaneGeometry(1.35,1.9),new T.MeshBasicMaterial({map:towerFlameTex(k),transparent:true,depthWrite:false,alphaTest:0.03,side:T.DoubleSide}));
    fl.quaternion.copy(camBill); fl.position.set(0,4.85,0); fl.renderOrder=4; tw.obj.add(fl); tw.flame=fl; }
  else { const crest=new T.Mesh(new T.CircleGeometry(0.26,16),new T.MeshBasicMaterial({color:0xF5C542,side:T.DoubleSide})); crest.quaternion.copy(camBill); crest.position.set(0,4.15,0); crest.renderOrder=3; tw.obj.add(crest); }
  spawnParticles(tw.x,2.8,tw.z,30,B.col,6,0.8,1.3,-4); fx('fx_glow',tw.x,2.4,tw.z,5,0.6,B.col,{grow:1.3}); sfx('rank');
  toast(B.name+'!',1.8); }
function heroImpact(e,el){ const k=EL_HX[el]; if(!k||!G) return;
  if(G._hxF!==G.frame){ G._hxF=G.frame; G._hxN=0; } if(G._hxN++>6) return;
  const nw=EL_NEW.has(el); if(nw) vfx2Init();
  const H=e.cls==='boss'?((BOSSES[e.kind]||{}).h||5):(SPR_H[e.cls]||2.2), sz=Math.max(0.55,Math.min(e.cls==='boss'?1.5:0.95,H*0.24))*(nw?1.5:1);
  fx(k,e.x+rand(-0.3,0.3)*H*0.3,H*rand(0.3,0.65),e.z,sz,nw?0.3:0.2,nw?ELCOL[el]:0xD8D8D8,nw?{grow:1.3,spin:el==='wind'||el==='holy'?3:0,rot:rand(0,6)}:{grow:1.15});
  if(!nw){ const tv=el==='fire'?'vF':el==='bolt'?'vB':'vI'; e[tv]=Math.max(e[tv]||0,0.9); e.stFx=0; }
  else spawnParticles(e.x,H*0.45,e.z,5,ELCOL[el],3.5,0.45,1.2,el==='venom'||el==='holy'?1.5:0);
  if(G._hxN<=2) sfx(el==='fire'?'fire':el==='bolt'?'zap':(el==='ice'||el==='frost'||el==='water')?'ice':el==='earth'?'slam':el==='wind'?'dash':'magic'); }
/* v96: the light combat touch of each new element (damage rules of the old three are untouched) */
function elemStatus(e,el,dmg,src){ if(e.dead||!G) return; const boss=e.cls==='boss';
  if(el==='water'){ e.slowT=Math.max(e.slowT||0,1.6); e.slowF=Math.max(e.slowF||0,boss?0.12:0.3); }
  else if(el==='wind'){ if(!boss&&e.cls!=='etreasure'&&src&&src.x!==undefined){ const dx=e.x-src.x,dz=e.z-src.z,d=Math.hypot(dx,dz)||1; e.kx=clamp((e.kx||0)+dx/d*0.9,-1.2,1.2); e.kz=clamp((e.kz||0)+dz/d*0.9,-1.2,1.2); } }
  else if(el==='earth'){ if(!boss&&Math.random()<0.15){ e.stunT=Math.max(e.stunT||0,0.5); spawnParticles(e.x,0.4,e.z,6,0xA08050,3,0.5,1.2,-4); } }
  else if(el==='venom'){ if(!(e._psn>0)){ e._psn=1; for(const t of [0.45,0.9,1.35]) v2Later(t,()=>{ if(G&&!e.dead){ hitEnemy(e,dmg*0.2,src,null,1); spawnParticles(e.x,1.0,e.z,3,0x9BE04A,1.4,0.45,1,1.2); } }); v2Later(1.5,()=>{ e._psn=0; }); } }
  else if(el==='holy'){ if(src&&src.isHero&&src.alive!==false) src.hp=Math.min(src.max,src.hp+dmg*0.03); }
  else if(el==='shadow'){ if(!(e._shd>0)){ e._shd=1; v2Later(0.28,()=>{ if(G&&!e.dead){ hitEnemy(e,dmg*0.3,src,null,1); spawnParticles(e.x,1.1,e.z,5,0xB06CFF,3,0.4,1.2,0); } e._shd=0; }); } } }
/* hero aura for the new elements */
function auraNew(el,h,Hv){ vfx2Init(); const c=ELCOL[el], x=h.x, z=h.z;
  if(el==='wind'){ const a=TIME*5+Math.random()*6.283, r=Hv*0.3; fx('v2_petal',x+Math.cos(a)*r,Hv*rand(0.15,0.85),z+Math.sin(a)*r,Hv*0.2,0.45,c,{rot:a,spin:8,vy:0.3,grow:0.3}); spawnParticles(x+Math.cos(a+2)*r,Hv*rand(0.1,0.8),z+Math.sin(a+2)*r,1,0xE8FFF0,0.6,0.35,0.9,0.4); }
  else if(el==='water'){ fx('fx_glow',x,Hv*0.45,z,Hv*0.9,0.3,0x2F8FE0,{grow:0.1}); const a=Math.random()*6.283, r=Hv*0.26; spawnParticles(x+Math.cos(a)*r,Hv*rand(0.05,0.3),z+Math.sin(a)*r,1,0x7FD0FF,0.5,0.55,0.9,1.6); if(Math.random()<0.4) fx('v2_ring',x,0.14,z,Hv*0.9,0.5,0x4FB7FF,{flat:true,grow:0.8}); }
  else if(el==='earth'){ if(Math.random()<0.5){ const a=Math.random()*6.283, r=Hv*0.28; fx('v2_shard',x+Math.cos(a)*r,Hv*0.1,z+Math.sin(a)*r,Hv*0.14,0.5,c,{rot:rand(-0.4,0.4),sy:1.8,grow:0.2,vy:0.6}); } spawnParticles(x+rand(-0.3,0.3)*Hv,0.2,z+rand(-0.2,0.2)*Hv,1,0xA08050,0.7,0.5,0.8,0.6); }
  else if(el==='venom'){ fx('fx_glow',x,0.12,z,Hv*0.9,0.45,0x7FC83A,{flat:true,grow:0.15}); const a=Math.random()*6.283, r=Hv*0.24; spawnParticles(x+Math.cos(a)*r,Hv*rand(0.05,0.2),z+Math.sin(a)*r,1,0x9BE04A,0.5,0.7,0.8,1.8); }
  else if(el==='holy'){ fx('fx_glow',x,Hv*0.5,z,Hv*1.0,0.3,0xFFE9A0,{grow:0.1}); if(Math.random()<0.3) fx('v2_rays',x,Hv*0.6,z,Hv*0.9,0.4,c,{spin:1.5,grow:0.2}); spawnParticles(x+rand(-0.3,0.3)*Hv,Hv*rand(0.1,0.9),z,1,0xFFF6C8,0.4,0.6,0.7,1.0); }
  else { fx('fx_glow',x,Hv*0.45,z,Hv*0.95,0.3,0x6A38B8,{grow:0.1}); const a=TIME*2+Math.random()*6.283, r=Hv*0.27; spawnParticles(x+Math.cos(a)*r,Hv*rand(0.1,0.9),z+Math.sin(a)*r,1,0xB06CFF,0.7,0.6,0.9,0.9); if(Math.random()<0.2) fx('fx_seal',x,0.14,z,Hv*1.1,0.5,0x8C4CE0,{flat:true,spin:-2,grow:0.1}); } }
/* signature burst on the target for the new elements, so every attack reads as its element */
function elemBurst(h,HD){ const el=h.vel, tg=h.target; if(!tg||!EL_NEW.has(el)||!h.alive||QL<0.3) return; vfx2Init();
  const c=ELCOL[el], tx=tg.x, tz=tg.z, H=tg.cls==='boss'?((BOSSES[tg.kind]||{}).h||5)*0.4:1.2;
  if(el==='wind'){ fx('v2_ring',tx,0.2,tz,3.2,0.35,c,{flat:true,grow:1.3}); for(let k=0;k<6;k++){ const a=k/6*6.283; fx('v2_petal',tx+Math.sin(a)*0.6,H,tz+Math.cos(a)*0.6,0.9,0.5,c,{rot:a,spin:9,grow:0.5,vy:0.8}); } }
  else if(el==='water'){ fx('fx_splash',tx,0.5,tz,3.0,0.4,c,{grow:1.1}); fx('v2_ring',tx,0.15,tz,3.4,0.4,c,{flat:true,grow:1.2}); spawnParticles(tx,0.8,tz,12,c,4,0.5,1.2,-6); }
  else if(el==='earth'){ for(let k=0;k<5;k++){ const a=k/5*6.283+rand(-0.3,0.3), r=rand(0.5,1.3); fx('v2_shard',tx+Math.sin(a)*r,0.7,tz+Math.cos(a)*r,0.9,0.45,c,{rot:rand(-0.4,0.4),sy:1.8,grow:0.3}); } spawnParticles(tx,0.3,tz,12,0xA08050,5,0.55,1.4,-8); G.shake=Math.max(G.shake,0.1); }
  else if(el==='venom'){ fx('fx_splash',tx,0.5,tz,2.6,0.5,c,{grow:1.0}); fx('fx_glow',tx,0.2,tz,3.0,0.7,c,{flat:true,grow:0.4}); for(let k=0;k<8;k++) spawnParticles(tx+rand(-1,1),0.4,tz+rand(-1,1),1,c,0.8,0.7,0.9,2); }
  else if(el==='holy'){ fx('v2_rays',tx,1.4,tz,3.2,0.35,c,{spin:2,grow:0.6}); fx('v2_ring',tx,0.15,tz,3.0,0.4,c,{flat:true,grow:1.2}); fx('v2_beam',tx,3.5,tz,1.6,0.25,c,{rot:0,grow:0.2,sy:3}); }
  else { fx('fx_seal',tx,0.15,tz,3.4,0.5,c,{flat:true,spin:-2,grow:0.5}); for(let k=0;k<6;k++) spawnParticles(tx+rand(-1,1),0.5,tz+rand(-1,1),1,c,1.6,0.6,1.1,2.5); } }
/* v96 Painted: the hero is 30% bigger, so the swing and the shot get a matching, clearly visible trail */
function paintAtkFx(h,HD){ if(!PAINT_ALL||!h.target||!h.alive) return; vfx2Init();
  const k=Math.min(2,Math.max(1.2,(G._heroK||1)*0.62)), c=ELCOL[h.vel]||HCOL[HD.attack]||0xFFE9A8, a=h.rot, tg=h.target, dx=tg.x-h.x, dz=tg.z-h.z, L=Math.max(1,Math.hypot(dx,dz));
  fx('fx_glow',h.x+Math.sin(a)*1.3*k,1.7*k,h.z+Math.cos(a)*1.3*k,2.8*k,0.22,c,{grow:1.2});
  if(HD.range<6) fx('fx_slash',h.x+Math.sin(a)*2.0*k,1.8*k,h.z+Math.cos(a)*2.0*k,Math.max(3.2,HD.range*0.95)*k*0.85,0.3,c,{rot:-a+Math.PI/2,grow:0.8});
  else fx('v2_beam',(h.x+tg.x)/2,1.7*k,(h.z+tg.z)/2,1.1*k,0.16,c,{rot:scrRot(dx,dz),grow:0,sy:L/(1.1*k)});
  fx('v2_spark',tg.x,1.4,tg.z,1.8*k,0.22,c,{grow:0.7,spin:4}); }
/* Element combos: two different elements on the same foe within a few seconds set off a reaction.
   ice + lightning = SHATTER (huge single hit) · fire + ice = STEAM BURST (area hit, blinds and slows)
   lightning + fire = OVERLOAD (explosion that throws foes back). The reaction uses up both elements. */
const COMBOS={'bolt+ice':{n:'SHATTER',tip:'Ice + Lightning = Shatter'},'fire+ice':{n:'STEAM BURST',tip:'Fire + Ice = Steam Burst'},'bolt+fire':{n:'OVERLOAD',tip:'Lightning + Fire = Overload'}};
function elementCombo(e,el,dmg,src){
  const E=el==='frost'?'ice':el; if(E!=='fire'&&E!=='ice'&&E!=='bolt'||!G) return;
  const now=G.time; e.mk=e.mk||{};
  const has={fire:(e.mk.fire&&now-e.mk.fire<3.5)||e.burnT>0, ice:(e.mk.ice&&now-e.mk.ice<3.5)||e.freezeT>0, bolt:(e.mk.bolt&&now-e.mk.bolt<3.5)||e.shockT>0};
  let other=null; for(const k of ['ice','fire','bolt']) if(k!==E&&has[k]){ other=k; break; }
  if(!other||(e.comboCd||0)>now){ e.mk[E]=now; return; }
  if(G._cbF!==G.frame){ G._cbF=G.frame; G._cbN=0; } if(G._cbN++>5){ e.mk[E]=now; return; }
  const key=[E,other].sort().join('+'), C=COMBOS[key]; if(!C) return;
  e.mk={}; e.comboCd=now+1.4; G.combos=(G.combos||0)+1;
  const boss=e.cls==='boss', H=boss?((BOSSES[e.kind]||{}).h||5):(SPR_H[e.cls]||2.2);
  const base=Math.max(dmg,40*(1+0.35*G.si)), capB=x=>boss?Math.min(x,e.max*0.04):x;
  if(key==='bolt+ice'){ e.freezeT=0; e.chill=0; e.shockT=0;
    hitEnemy(e,capB(base*2.5+(boss?0:e.max*0.12)),src,null,1);
    fx('hx_ice',e.x,H*0.5,e.z,Math.min(3,H*0.8),0.4,0xFFFFFF,{grow:1.4}); fx('hx_bolt',e.x,H*0.55,e.z,Math.min(2.5,H*0.6),0.28,0xFFFFFF,{grow:1.3}); e.vI=1.4; e.vB=1;
    spawnParticles(e.x,H*0.5,e.z,22,0xDFF8FF,7,0.55,1.4,-9); sfx('ice'); sfx('crit'); G.hitStop=Math.max(G.hitStop,0.04); }
  else if(key==='fire+ice'){ e.burnT=0; e.freezeT=0; e.chill=0;
    eachEnemyNear(e.x,e.z,4.5,o=>{ if(o.dead||Math.hypot(o.x-e.x,o.z-e.z)>3.6+o.rad*0.5) return; hitEnemy(o,capB(base*1.2),src,null,1);
      o.slowT=Math.max(o.slowT||0,2.6); o.slowF=Math.max(o.slowF||0,0.5); if(o.cls!=='boss') o.stunT=Math.max(o.stunT||0,1.1); });
    fx('fx_dust',e.x,1.2,e.z,3.2,0.7,0x8C9298,{grow:1.3}); fx('hx_fire',e.x,1,e.z,1.6,0.28,0xFFFFFF,{grow:1.3}); e.vF=1.2;
    for(let k=0;k<26;k++){ const a=k/26*6.283; spawnParticles(e.x+Math.sin(a)*1.2,0.6,e.z+Math.cos(a)*1.2,1,0xF2F6FA,2.4,1.1,2.2,1.6); } sfx('fire'); }
  else { e.burnT=0; e.shockT=0;
    eachEnemyNear(e.x,e.z,5,o=>{ if(o.dead) return; const dx=o.x-e.x, dz=o.z-e.z, d=Math.hypot(dx,dz); if(d>4+o.rad*0.5) return;
      hitEnemy(o,capB(base*1.6),src,null,1); if(o.cls!=='boss'&&o!==e){ const k=2.4/(d||1); o.x+=dx*k*0.6; o.z+=dz*k*0.6; o.stunT=Math.max(o.stunT||0,0.5); } });
    fx('hx_fire',e.x,1.2,e.z,3.5,0.4,0xFFFFFF,{grow:1.3}); fx('hx_bolt',e.x,1.4,e.z,2.75,0.28,0xFFFFFF,{grow:1.3}); e.vF=1.2; e.vB=1.2;
    spawnParticles(e.x,1,e.z,30,0xFFB13B,8,0.5,1.5,-6); G.shake=Math.max(G.shake,0.3); sfx('slam'); sfx('zap'); }
  popText(e.x,H+0.7,e.z,C.n,'crit');
  SAVE.combos=SAVE.combos||{}; if(!SAVE.combos[key]){ SAVE.combos[key]=1; persist(); toast('Element combo! '+C.tip,2.6); } }
/* ================================================================ v80: troop types, boss phases / guard / traits, elites */
const TTYPE={archer:'arrow',teppo:'arrow',falcon:'arrow',tanuki:'arrow',bowmaster:'arrow',cannoneer:'arrow',
  samurai:'sword',yari:'sword',ninja:'sword',kusari:'sword',naginata:'sword',kunoichi:'sword',duelist:'sword',
  onmyoji:'magic',miko:'magic',kabuki:'magic',foxmage:'magic',shugen:'magic',tidecaller:'magic',
  oniw:'oni',sohei:'oni',sumo:'oni',komainu:'oni',tate:'oni',taiko:'oni',berserker:'oni'};
const TTN={arrow:['Arrow','🏹'],sword:['Sword','⚔️'],magic:['Magic','🔮'],oni:['Oni','👹']};
const armyPass=()=>(PASS('shogun')?1.15:1)*(PASS('mao')?1.25:1)*(PASS('mikaboshi')?1.3:1)*(PASS('akaoni')?1.1:1)*(PASS('susanoo')?1.4:1)*(PASS('ushioni')?1.15:1)*(PASS('tsukuyomi')?1.55:1)*(PASS('karura')?1.35:1)*(PASS('amaterasu')?1.7:1)*(PASS('onryo')?1.45:1)*(PASS('kagutsuchi')?1.6:1)*(PASS('izanagi')?1.8:1)*PG('dmg');
const steelMul=()=>1+(U('steel1')?0.15:0)+(U('steel2')?0.15:0)+(U('steel3')?0.25:0);
/* one damage multiplier for every soldier: shared upgrades + the drills and perks of its type */
function troopMul(cls){ const t=TTYPE[cls]||'sword';
  return MOD('squadDmg')*armyPass()*steelMul()*(1+0.06*LV('m_arrow'))*(1+0.12*LV('d_'+t))*(1+0.08*PK('c_'+t))
    *(t==='arrow'?1+0.08*PK('arrows'):1)*(t==='sword'&&U('blade1')?1.25:1); }
function troopHpMul(cls){ const t=TTYPE[cls]||'sword'; return (1+0.06*LV('d_'+t))*(1+0.05*PK('c_'+t))*(t==='oni'&&U('oni1')?1.4:1); }
const spiritRad=cls=>TTYPE[cls]==='magic'?(U('spirit1')?1.35:1)*(1+0.03*LV('d_magic')):1;
const healMul=()=>(U('spirit1')?1.35:1)*(1+0.06*LV('d_magic'))*(1+0.08*PK('c_magic'));
const critOf=cls=>(CLS[cls].crit||0)+(TTYPE[cls]==='sword'&&U('blade3')?0.15:0);
const critX=cls=>(TTYPE[cls]==='sword'&&U('blade3'))?3.5:2.2;
function rescaleHp(){ for(const u of G.units){ const k=troopHpMul(u.cls), r=k/(u.hpK||1); if(Math.abs(r-1)>1e-4){ u.max*=r; u.hp=Math.min(u.max,u.hp*r); u.hpK=k; } } }
function oniQuake(t,dm,u){ let n=0; eachEnemyNear(t.x,t.z,3,o=>{ if(n>=4||o===t||o.dead||Math.hypot(o.x-t.x,o.z-t.z)>2.2) return; hitEnemy(o,dm*0.6,u,null,1); if(o.cls!=='boss') o.stunT=Math.max(o.stunT,0.35); n++; });
  if(t.cls!=='boss') t.stunT=Math.max(t.stunT,0.35); if(Math.random()<0.3) fx('fx_dust',t.x,0.5,t.z,3.2,0.35,0xC8BBA6,{grow:1.2}); }

/* ---------------- boss traits: each boss demands a different answer */
const TRAITS={
  fireproof:{n:'Fireproof',ic:'🔥',tip:'Immune to burns; fire hits deal 60% less. Bring frost or thunder.'},
  arrowward:{n:'Arrow Ward',ic:'🛡️',tip:'Arrows deal half damage. Lean on Sword, Magic and Oni troops.'},
  spellward:{n:'Spell Ward',ic:'🪬',tip:'Magic deals half damage. Lean on arrows and blades.'},
  frostborn:{n:'Frostborn',ic:'❄️',tip:'Cannot be slowed or frozen.'},
  undying:{n:'Undying',ic:'💀',tip:'Regenerates while its guard holds. Break the guard fast.'},
  hydra:{n:'Hydra',ic:'🐍',tip:'Splits off a shade at every new phase.'},
  tempest:{n:'Tempest',ic:'⚡',tip:'Calls lightning on your hero from phase 2. Keep moving.'},
  colossus:{n:'Colossus',ic:'⛰️',tip:'Guard is twice as thick. Oni troops and specials crack it.'},
  warlord:{n:'Warlord',ic:'👺',tip:'Summons 50% more minions, some of them elites.'},
  swift:{n:'Swift',ic:'💨',tip:'Moves 30% faster and closes gaps quickly.'}};
const BTRAIT={brute:'colossus',akaoni:'colossus',tengu:'swift',kitsune:'spellward',yuki:'frostborn',shogun:'arrowward',kappa:'undying',gasha:'undying',raijin:'tempest',nue:'hydra',
  ryujin:'frostborn',tsuchi:'warlord',nurari:'warlord',orochi:'hydra',namazu:'colossus',mao:'warlord',umibozu:'spellward',kamaitachi:'swift',daidara:'colossus',hannya:'spellward',
  mikaboshi:'tempest',ushioni:'arrowward',shuten:'warlord',kirin:'swift',enma:'undying',susanoo:'tempest',jorogumo:'warlord',karura:'fireproof',kuzuryu:'hydra',izanami:'undying',
  tsukuyomi:'spellward',raiju:'tempest',baku:'undying',onryo:'spellward',shachi:'arrowward',amaterasu:'fireproof',fujin:'swift',yukionna:'frostborn',benkei:'arrowward',kagutsuchi:'fireproof',
  izanagi:'hydra',takemika:'tempest',hachiman:'arrowward',bishamon:'colossus',inari:'spellward',saruta:'colossus',minaka:'undying',kunitoko:'colossus',yatono:'hydra',marishi:'fireproof',
  mioya:'tempest',wata:'frostborn',oyama:'colossus',kurao:'frostborn',magatsu:'fireproof',ryugu:'hydra',chochin:'fireproof',kane:'colossus',karakasa:'warlord',ungai:'spellward',
  orizuru:'swift',daruma:'colossus',biwa:'spellward',okina:'undying',kotoryu:'hydra',tsukumo:'warlord',gokaryu:'fireproof',mizuchi:'colossus',genbu:'colossus',yamata:'swift',otori:'tempest',hitotsume:'warlord',odokuro:'undying',mekaryu:'colossus',shishi:'colossus',oshiro:'warlord'};
const TRAIT_CYCLE=Object.keys(TRAITS);
const traitOf=k=>BTRAIT[k]||TRAIT_CYCLE[[...String(k)].reduce((a,c)=>a+c.charCodeAt(0),0)%TRAIT_CYCLE.length];
const PHASE_AT=[0.66,0.33];
function bossInit(e){ e.phase=0; e.trait=e.mini?null:traitOf(e.kind);
  e.guardMax=e.max*(e.mini?0.15:0.2)*(e.trait==='colossus'?2:1); e.guard=e.guardMax; e.brokeT=0; e.invT=0; e.tempT=4;
  if(e.trait==='swift') e.speed*=1.3; }
const isMagicSrc=s=>!!s&&((s.cls&&TTYPE[s.cls]==='magic')||(s.isHero&&G.heroDef&&['orb','fox','comet','bloom','lance'].includes(G.heroDef.attack)));
function bossIntake(e,dmg,src,el,isArrow){
  if(e.invT>0){ if(Math.random()<0.12) popText(e.x,(BOSSES[e.kind]||{}).h||5,e.z,'IMMUNE','crit'); return 0; }
  const tr=e.trait;
  if(tr==='fireproof'&&el==='fire') dmg*=0.4;
  if(tr==='arrowward'&&isArrow) dmg*=0.5;
  if(tr==='spellward'&&isMagicSrc(src)) dmg*=0.5;
  const oni=src&&src.cls&&TTYPE[src.cls]==='oni';
  dmg*=MOD('bossDmg')*(1+0.05*PK('slayer'))*(oni&&U('oni3')?1.4:1);
  if(e.brokeT>0) return dmg*1.3;
  if(e.guard>0){ const gm=(G._gb||1)*(oni?(U('oni3')?6:2):1)*(1+0.15*PK('guard'));
    e.guard-=dmg*gm; if(e.guard<=0) guardBreak(e); return dmg*0.5; }
  return dmg; }
function bossBurn(e,d){ if(e.invT>0||e.trait==='fireproof'){ if(e.trait==='fireproof') e.burnT=0; return 0; } return d*(e.brokeT>0?1.3:e.guard>0?0.5:1); }
function guardBreak(e){ e.guard=0; e.brokeT=4.5; e.gbStun=true; e.stunOn=false; e.stunImm=0; e.stunT=Math.max(e.stunT,e.trait==='colossus'?1.4:2.2);
  G.tgs=G.tgs.filter(t=>t.owner!==e); if(e.st==='cast'||e.st==='dash'){ e.st='recover'; e.timer=0.2; }
  const H=(BOSSES[e.kind]||{}).h||5; popText(e.x,H+0.6,e.z,'GUARD BROKEN','gold'); EFX('hit',e.x,H*0.5,e.z,0.6,true); sfx('crit'); sfx('slam'); G.shake=Math.max(G.shake,0.5); G.hitStop=Math.max(G.hitStop,0.08);
  fx('fx_glow',e.x,H*0.6,e.z,H*1.4,0.5,0xFFD15A,{grow:1.6}); spawnParticles(e.x,H*0.6,e.z,30,0xFFD15A,7,0.6,1.3,-6);
  if(!e.mini) toast('Guard broken! Stunned and taking +30% damage',2.2); }
function bossGate(e){ if(e.mini||e.dead||(e.phase||0)>=2) return; const th=PHASE_AT[e.phase];
  if(e.hp<=e.max*th){ e.hp=e.max*th; phaseUp(e); } }
function phaseUp(e){ e.phase++; e.invT=1.8; e.guard=e.guardMax; e.brokeT=0; e.stunT=0; e.burnT=0; e.speed*=1.12;
  G.tgs=G.tgs.filter(t=>t.owner!==e); e.st='recover'; e.timer=1.8; e.atkT=Math.min(e.atkT,0.6);
  const D=BOSSES[e.kind], H=D.h||5, short=(D.name||'').split(',')[0];
  sfx('warn'); sfx('slam'); G.shake=Math.max(G.shake,0.8); G.camPunch=-0.18; try{ flashRing(e.phase===2?0xFF3A3A:0xFF9A3A); }catch(_){}
  fx('fx_seal',e.x,0.2,e.z,13,0.8,e.phase===2?0xFF3A3A:0xFF9A3A,{flat:true,spin:3,grow:1.4}); spawnParticles(e.x,H*0.5,e.z,40,0xFF5A3A,8,0.7,1.5,-6);
  for(const u of [G.hero,...G.units]){ if(!u||u.alive===false) continue; const dx=u.x-e.x, dz=u.z-e.z, d=Math.hypot(dx,dz)||1;   /* roar shockwave */
    if(d<6.5){ u.x+=dx/d*(6.5-d)*0.6; u.z+=dz/d*(6.5-d)*0.6; damagePlayer(u,e.dmg*0.5); } }
  toast(e.phase===2?`${short} — FINAL PHASE: relentless and furious!`:`${short} — PHASE 2: guard restored, attacks faster!`,2.8);
  if(D.summon){ const [type,n]=D.summon; for(let k=0;k<Math.ceil(n*0.6);k++){ const m=spawnEnemy(type,e.lane,e); if(m&&k===0) forceMut(m); } }
  if(e.trait==='hydra'){ const s=spawnEnemy('mini:'+e.kind,e.lane,e); if(s){ s.x=e.x+rand(-2.5,2.5); s.z=e.z+rand(-2.5,2.5); s.hp=s.max=e.max*0.12; s.guardMax=s.max*0.1; s.guard=s.guardMax; } toast(`${short} splits — a shade breaks away!`,2.2); } }
const bossCadence=(e,enr)=>e.mini?(enr?1.5:2.5):[2.4,1.85,1.35][e.phase||0];
function furyBarrage(e){ const h=G.hero; if(!h.alive) return;
  for(let k=0;k<3;k++){ const a=rand(0,6.283), r=k?rand(1.6,3.4):0; addTg({shape:'circle',x:h.x+Math.cos(a)*r,z:h.z+Math.sin(a)*r,r:1.5,dur:1.15+k*0.15,dmg:e.dmg*0.7,owner:e,shake:0.12,sound:'fire',col:0xFF4A3A,keepDmg:6,fenceDmg:30}); } }
function bossTick(e,dt){
  if(e.invT>0){ e.invT-=dt; e.stunT=0; e.slowT=0; e.freezeT=0; }
  e.freezeT=0;
  if(e.stunT>0){ if(!e.stunOn){ if((e.stunImm||0)>0&&!e.gbStun) e.stunT=0; else { e.stunOn=true; e.stunLeft=e.gbStun?e.stunT:Math.min(e.stunT,1.0); } }
    else { e.stunLeft-=dt; e.stunT=Math.max(0,e.stunLeft); } }
  if(e.stunOn&&e.stunT<=0){ e.stunOn=false; e.stunImm=e.gbStun?2.5:5; e.gbStun=false; }
  if(e.stunImm>0) e.stunImm-=dt;
  if(!e.mini){ const cap=e.max*[1,PHASE_AT[0],PHASE_AT[1]][e.phase||0]; if(e.hp>cap) e.hp=cap; }   /* healers can't lift a boss back past a phase it has lost */
  if(e.trait==='frostborn'){ e.slowT=0; e.freezeT=0; }
  if(e.brokeT>0){ e.brokeT-=dt; if(e.brokeT<=0){ e.brokeT=0; e.guardRegen=2.5; } }
  if(e.guardRegen>0){ e.guardRegen-=dt; e.guard=Math.min(e.guardMax,e.guard+e.guardMax/2.5*dt); }
  if(e.trait==='undying'&&e.guard>0&&!e.brokeT&&!e.dead){ const cap=e.max*[1,PHASE_AT[0],PHASE_AT[1]][e.phase||0];
    if(e.hp<cap){ e.hp=Math.min(cap,e.hp+e.max*0.006*dt); if((e.regFx=(e.regFx||0)-dt)<=0){ e.regFx=0.3; spawnParticles(e.x,2,e.z,2,0x8CFFB4,1.5,0.5,1.1,2); } } }
  if(e.trait==='tempest'&&(e.phase||0)>=1&&!e.dead&&G.hero.alive&&(e.tempT-=dt)<=0){ e.tempT=e.phase>=2?2.8:4.2;
    addTg({shape:'circle',x:G.hero.x+rand(-0.8,0.8),z:G.hero.z+rand(-0.8,0.8),r:2.1,dur:1.1,dmg:e.dmg*0.9,owner:e,shake:0.2,sound:'zap',col:0xFFF27A}); } }

/* ---------------- elite enemies */
function forceMut(e,id){ if(!e||e.cls==='boss'||e.mut) return; const pool=MUTS.filter(m=>!id||m.id===id); applyMut(e,pool[Math.floor(Math.random()*pool.length)]); }
function eliteIntake(e,dmg){ if(e.mut==='iron') dmg*=0.55; return dmg; }
function eliteTick(e,dt){
  if(e.mut==='warlord'&&(e.wT=(e.wT||0)-dt)<=0){ e.wT=0.4; eachEnemyNear(e.x,e.z,6,o=>{ if(o!==e&&!o.dead&&o.cls!=='boss') o.wbuff=0.6; }); }
  if(e.mut==='regen'&&e.hp<e.max){ e.hp=Math.min(e.max,e.hp+e.max*0.03*dt); }
  if(e.mut==='phase'&&(e.phT=(e.phT==null?rand(3,5):e.phT)-dt)<=0){ e.phT=5;
    const {mx,mz}=laneDir(e); if(!fenceBlocking(e.x,e.z,e.x+mx*4,e.z+mz*4)&&Math.hypot(e.x+mx*4-KEEP.x,e.z+mz*4-KEEP.z)>4){
      spawnParticles(e.x,1,e.z,10,0xB49CFF,4,0.4,1.1,0); e.x+=mx*4; e.z+=mz*4; spawnParticles(e.x,1,e.z,10,0xB49CFF,4,0.4,1.1,0); sfx('magic'); } } }

/* ---------------- boss bar: phase pips, guard bar, trait chip */
(function(){ const st=document.createElement('style'); st.textContent=`
#bossbar .bar{ position:relative; overflow:visible; }
#bossbar .ptick{ position:absolute; top:-3px; bottom:-3px; width:3px; margin-left:-1px; background:#fff; border-radius:2px; box-shadow:0 0 0 1px rgba(0,0,0,.45); }
#bossbar .ptick.past{ background:#5A2020; }
#bossbar .gbar{ height:7px; margin:4px auto 0; width:86%; border-radius:5px; background:rgba(20,24,40,.55); overflow:hidden; box-shadow:inset 0 0 0 1px rgba(255,255,255,.35); }
#bossbar .gbar i{ display:block; height:100%; width:100%; transform-origin:left; background:linear-gradient(#E9F2FF,#8FB2E0); }
#bossbar.broke .gbar i{ background:linear-gradient(#FFE07A,#FF8A2A); animation:gbk .35s infinite alternate; }
@keyframes gbk{ from{opacity:1} to{opacity:.45} }
#bossbar .bmeta{ display:block; font-size:12px; margin-top:3px; letter-spacing:.3px; }
#bossbar .bmeta b{ background:rgba(0,0,0,.42); border-radius:9px; padding:1px 7px; margin:0 2px; font-weight:700; }
#bossbar .bmeta .gl{ color:#CFE0FF; } #bossbar.broke .bmeta .gl{ color:#FFD15A; }
#bossbar.inv .fill{ filter:grayscale(.6) brightness(1.3); }
.card .ttc{ float:right; margin:-2px -2px 0 4px; font-style:normal; }
.card .ttc i{ font-style:normal; font-size:12px; opacity:.35; margin-left:1px; } .card .ttc i.on{ opacity:1; }
.card.nofit{ opacity:.62; }
`; document.head.appendChild(st); })();
function bossUiInit(e){ const bb=$('bossbar'); if(!bb) return; const bar=bb.querySelector('.bar');
  bb.querySelectorAll('.ptick,.gbar,.bmeta').forEach(x=>x.remove());
  for(const p of PHASE_AT){ const t=document.createElement('span'); t.className='ptick'; t.style.left=(p*100)+'%'; bar.appendChild(t); }
  const g=document.createElement('div'); g.className='gbar'; g.innerHTML='<i id="bossGuard"></i>'; bar.after(g);
  const m=document.createElement('span'); m.className='bmeta'; const T0=TRAITS[e.trait];
  m.innerHTML=`<b id="bossPh">Phase 1/3</b>${T0?`<b title="${T0.tip}">${T0.ic} ${T0.n}</b>`:''}<b class="gl" id="bossGl">🛡️ Guard</b>`; g.after(m);
  if(T0) setTimeout(()=>{ if(G&&G.boss===e&&G.state==='play') toast(`${T0.ic} ${T0.n}: ${T0.tip}`,3.6); },4200); }
function bossUi(e){ const gi=$('bossGuard'); if(!gi) return; const bb=$('bossbar');
  gi.style.transform=`scaleX(${e.brokeT>0?e.brokeT/4.5:clamp(e.guard/Math.max(1,e.guardMax),0,1)})`;
  bb.classList.toggle('broke',e.brokeT>0); bb.classList.toggle('inv',e.invT>0);
  const ph=(e.phase||0)+1; if(bb._ph!==ph){ bb._ph=ph; $('bossPh').textContent=ph===3?'FINAL PHASE':`Phase ${ph}/3`; bb.querySelectorAll('.ptick').forEach((t,i)=>t.classList.toggle('past',i<ph-1)); }
  const gl=e.brokeT>0?'💥 BROKEN +30%':'🛡️ Guard'; if(bb._gl!==gl){ bb._gl=gl; $('bossGl').textContent=gl; } }

function hitEnemy(e,dmg,src,el,depth=0,isArrow=false){
  if(e.dead) return;
  if(isArrow&&e.cls==='boss'&&U('steel3')) dmg*=1.25;
  { const ED=EN[e.cls]; if(ED&&ED.armor) dmg*=(1-ED.armor); }
  if(e.cls==='boss'){ dmg=bossIntake(e,dmg,src,el,isArrow); if(dmg<=0){ e.flash=Math.max(e.flash,0.4); return; } }
  else { dmg*=MOD('normDmg'); if(e.mut) dmg=eliteIntake(e,dmg); if(e.wbuff>0) dmg*=0.75; }
  if(e.ward>0){ const soak=Math.min(e.ward,dmg*0.6); e.ward-=soak; dmg-=soak;
    if(e.ward<=0){ e.ward=0; spawnParticles(e.x,1.3,e.z,10,0x7FC8FF,5,0.4,1.3,0); popText(e.x,2.3,e.z,'WARD BROKEN','crit'); }
    else spawnParticles(e.x,1.3,e.z,2,0x7FC8FF,2,0.25,1,0); }
  e.hp-=dmg; e.flash=1; if(e.cls==='boss') bossGate(e);
  if(e.cls==='etreasure'&&Math.random()<0.5){ const a=Math.random()*6.283; G.coins.push({kind:'gold',st:0,x:e.x,y:0.9,z:e.z,vx:Math.cos(a)*2.5,vy:5,vz:Math.sin(a)*2.5,t:0,bounces:0,spin:rand(0,6)}); }
  if(e.cls==='boss'||Math.random()<0.3) popText(e.x,(e.cls==='boss'?BOSSES[e.kind].h:1.9),e.z,'-'+Math.round(dmg));
  const vel=el||(src&&src.vel)||null;
  if(depth===0&&src&&src.isHero){ spawnParticles(e.x,e.cls==='boss'?2:1.1,e.z,6,vel?ELCOL[vel]:0xFFE9A8,4,0.28,1.5,0); fx('fx_glow',e.x,1.3,e.z,1.0,0.16,vel?ELCOL[vel]:0xFFE9A8,{grow:1.3}); }
  /* v86 game feel: troops' blows get a spark too, ordinary foes are shoved back a step (drawn only, so lanes and hit boxes stay put),
     and a heavy hero blow lands with a 35 ms freeze */
  if(depth===0&&src&&!src.isHero&&QL>=0.6) spawnParticles(e.x,e.cls==='boss'?2:1.0,e.z,3,vel?ELCOL[vel]:0xFFF2C8,3.2,0.2,1.1,0);
  if(depth===0&&src&&src.x!==undefined&&e.cls!=='boss'&&e.cls!=='etreasure'){ const dx=e.x-src.x, dz=e.z-src.z, d=Math.hypot(dx,dz)||1, k=(src.isHero?0.6:0.3)*(EN[e.cls]&&EN[e.cls].armor?0.5:1); e.kx=clamp((e.kx||0)+dx/d*k,-0.9,0.9); e.kz=clamp((e.kz||0)+dz/d*k,-0.9,0.9); }
  if(depth===0&&src&&src.isHero&&e.cls!=='boss'&&dmg>=e.max*0.3&&G.hitStop<0.035) G.hitStop=0.035;
  if(depth===0) spawnParticles(e.x,e.cls==='boss'?2:0.9,e.z,3,el?(ELCOL[el]||0xBFEFFF):0xBFEFFF,3.5,0.28,0.8,-4);
  if(vel&&src&&(src.isHero||src.isAlly)) heroImpact(e,vel);
  if(vel&&EL_NEW.has(vel)&&src&&(src.isHero||src.isAlly)&&(depth===0||el)) elemStatus(e,vel,dmg,src);
  sfx('hit');
  if(el==='fire'){ e.burnT=3; e.burnDps=4*(U('fire3')?2:1)*(1+0.35*G.si); e.burnSrc=src; }
  else if(el==='frost'){ const f=U('frost3')?0.55:0.35; e.slowT=1.6; e.slowF=e.cls==='boss'?f*0.5:f;
    const ch=U('frost3')?0.15:U('frost2')?0.08:0; if(e.cls!=='boss'&&Math.random()<ch){ e.freezeT=1.2; sfx('ice'); spawnParticles(e.x,1,e.z,6,0xDFF8FF,3,0.5,1,-6); } }
  else if(el==='bolt'&&depth===0){ const n=U('bolt3')?3:U('bolt2')?2:1; const hit=[e]; let from=e;
    for(let i=0;i<n;i++){ let best=null,bd=20; for(const o of G.enemies){ if(o.dead||hit.includes(o)) continue; const d=(o.x-from.x)**2+(o.z-from.z)**2; if(d<bd){bd=d;best=o;} }
      if(!best) break; for(let k=0;k<6;k++){ const t=k/5; spawnParticles(lerp(from.x,best.x,t),1.1+rand(-0.2,0.2),lerp(from.z,best.z,t),1,0xFFF27A,0.8,0.18,0.9,0); }
      hit.push(best); hitEnemy(best,dmg*0.6,src,null,1); from=best; }
    if(U('bolt3')&&e.cls==='boss') e.stunT=0.35; sfx('zap'); }
  if(isArrow&&depth===0&&PASS('raijin')&&el!=='bolt'){ let best=null,bd=16; for(const o of G.enemies){ if(o.dead||o===e) continue; const d=(o.x-e.x)**2+(o.z-e.z)**2; if(d<bd){bd=d;best=o;} } if(best){ spawnParticles(lerp(e.x,best.x,0.5),1.2,lerp(e.z,best.z,0.5),2,0xFFF27A,1,0.2,0.9,0); hitEnemy(best,dmg*0.5,src,null,1); } }
  if(el==='fire'){ e.burnT=Math.max(e.burnT||0,3); e.burnDps=Math.max(e.burnDps||0,dmg*0.12); }
  if(el==='ice'){ e.slowT=Math.max(e.slowT||0,2.4); e.slowF=Math.max(e.slowF||0,0.4); e.chill=(e.chill||0)+1; if(e.cls!=='boss'&&e.chill>=4){ e.chill=0; e.freezeT=Math.max(e.freezeT||0,1.3); } }
  if(el==='bolt'){ e.shockT=Math.max(e.shockT||0,0.7); if(e.cls!=='boss') e.stunT=Math.max(e.stunT||0,0.2); }
  if(el&&!e.dead) elementCombo(e,el,dmg,src);
  if(e.hp<=0){ killEnemy(e,src); if(G&&G.ultCd>0) G.ultCd=Math.max(0,G.ultCd-0.35); if(G&&G.sky2Cd>0) G.sky2Cd=Math.max(0,G.sky2Cd-0.3); }
}
function killEnemy(e,src){
  if(e.split) splitEnemy(e);
  if(e.cls==='boss'&&!e.mini&&G&&G.st&&(e.kind===G.st.boss||e.kind===G.st.boss2)&&!e.countedBoss){ e.countedBoss=true; G.bossesDown=(G.bossesDown||0)+1; G.lastBoss={x:e.x,z:e.z}; }
  if(e.dead) return; e.dead=true; G.kills++;
  if(e.cls!=='boss'&&EN[e.cls]&&EN[e.cls].erupt){ const B=EN[e.cls].erupt*(1+0.08*G.si)*(G.diffMul||1);   /* magma golem: bursts when it falls */
    fx('fx_fire',e.x,0.9,e.z,7.5,0.6,0xFF6A1F,{grow:1.2}); spawnParticles(e.x,0.8,e.z,26,0xFF8A2A,7,0.6,1.5,-6); G.shake=Math.max(G.shake,0.25); sfx('slam');
    for(const t of [G.hero,...G.units]){ if(t&&t.alive!==false&&Math.hypot(t.x-e.x,t.z-e.z)<3.4) damagePlayer(t,B*0.5); }
    { const f=fenceNear(e.x,e.z,2.6); if(f) damageFence(f,B); } }
  if(src&&src.xp!==undefined&&src.alive){ src.xp+=e.cls==='boss'?5:e.cls==='oni'?2:1; const nr=src.xp>=8?2:src.xp>=3?1:0;
    if(nr>src.rank){ src.rank=nr; const add=CLS[src.cls].hp*0.2; src.max+=add; src.hp=src.max; popText(src.x,1.9,src.z,nr===2?'GOLD RANK':'RANK UP','gold'); EFX('light',src.x,0.1,src.z,0.4); spawnParticles(src.x,1,src.z,14,0xFFE27A,4,0.6,1,-6); sfx('rank'); } }
  if(e.burnT>0&&U('fire2')){ spawnParticles(e.x,0.8,e.z,18,0xFF7A2A,6,0.5,1.3,-6); sfx('fire');
    for(const o of G.enemies){ if(o.dead||o===e) continue; if(Math.hypot(o.x-e.x,o.z-e.z)<1.9) hitEnemy(o,20*(1+0.3*G.si),null,null,1); } }
  if(e.cls==='boss'){
    const big=!e.mini;
    spawnLoot(e.x,e.z,big?irand(45,60):irand(28,36)); spawnLoot(e.x,e.z,big?4:2,'ingot');
    spawnParticles(e.x,1.5,e.z,50,0xFFFFFF,7,0.9,1.6,-10); spawnParticles(e.x,1.5,e.z,24,0xFF7A2A,6,0.8,1.4,-10);
    EFX('blow',e.x,0.3,e.z,big?0.9:0.6,true); EFX('hit',e.x,1.6,e.z,big?1.2:0.8,true);
    G.shake=0.7; G.hitStop=0.12; sfx('slam'); toast(big?`${BOSSES[e.kind].name} defeated!`:(e.kind==='brute'?'Brute defeated':'Mini-boss defeated'));
    if(CH3()&&CH3().has(e.kind)&&!paintedBoss(e.kind)){ (G.ghosts=G.ghosts||[]).push({e,t:0,y:0}); }   /* v85: the 3D boss burns away over 0.9 s instead of vanishing */
    dyn.remove(e.g); G.tgs=G.tgs.filter(t=>t.owner!==e);
    if(G.boss===e){ G.boss=null; $('bossbar').style.display='none'; G.bossBounty=50*(G.si+1); }
  } else { { let n=irand(...EN[e.cls].loot); n=Math.round(n*MOD('kill')); if(e.mut) n*=2; if(LV('r_loot')) n=Math.round(n*(1+0.15*LV('r_loot'))); if(PASS('kitsune')) n=Math.floor(n*1.25+Math.random()); if(PASS('hannya')) n=Math.floor(n*1.4+Math.random()); if(PASS('izanami')) n=Math.floor(n*1.6+Math.random()); if(MOD('ingot')>1) n=Math.floor(n*MOD('ingot')+Math.random()); if(PASS('nurari')) n=Math.floor(n*1.35+Math.random()); if(PG('gold',0)) n=Math.floor(n*PG('gold')+Math.random()); if(G.tod&&todState(G.tod.t).n>0.5) n=Math.floor(n*1.2+Math.random()); spawnLoot(e.x,e.z,n); if(e.mut) spawnLoot(e.x,e.z,1,'ingot'); if(e.cls==='oni'&&G.si>=2&&Math.random()<0.25+0.03*G.si) spawnLoot(e.x,e.z,1,'ingot'); } spawnParticles(e.x,0.8,e.z,10,0xF2F2F2,4,0.45,1,-8); spawnParticles(e.x,0.8,e.z,5,e.cls==='oni'?0x7C6BD6:0xD7393A,3.5,0.4,1,-8); }
  sfx('die');
}
function damagePlayer(t,dmg){
  if(!t.alive) return; if(t.cls&&CLS[t.cls]&&CLS[t.cls].guard) dmg*=1-CLS[t.cls].guard; if(t.cls&&TTYPE[t.cls]==='oni'&&U('oni1')) dmg*=0.8; t.hp-=dmg; t.flash=1;
  if(t.isHero){ popText(t.x,2.4,t.z,'-'+Math.round(dmg),'hurt'); G.shake=Math.max(G.shake,0.12); sfx('hurt'); }
  if(t.hp<=0){ t.alive=false; spawnParticles(t.x,0.8,t.z,12,0x2E3A57,4,0.5,1,-8);
    if(t.isHero){ t.respawn=3.5; const lost=Math.floor(G.stack/2); G.stack-=lost; spawnLoot(t.x,t.z,Math.min(lost,60)); toast('Hero down. Back in 3'); closeArmory(); } }
}
function fenceBlocking(x0,z0,x1,z1){ for(const k in G.fences){ const f=G.fences[k]; if(!f.built||f.hp<=0) continue; for(const s of f.segs) if(segIntersect(x0,z0,x1,z1,s[0],s[1],s[2],s[3])) return f; } return null; }
function damageFence(f,dmg){
  if(!f.built) return; f.hp-=dmg; f.shake=0.25;
  if(f.hp<=0){ f.built=false; f.hp=0; f.planks.forEach(p=>spawnParticles(p.x,0.8,p.z,1,0x94643F,4,0.6,1.2,-10));
    const pad=G.pads.find(p=>p.kind==='fence'&&String(p.fence)===String(f.key));
    if(pad){ pad.cost=Math.max(5,Math.ceil(pad.cost/2)); pad.done=false; pad.active=false; G.builtIds.delete(pad.id); activatePad(pad); }
    toast('A fence broke'); sfx('slam'); }
}

/* ================================================================ telegraphs */
const TG_POOL=[]; for(let i=0;i<18;i++){
  const mat=()=>new T.MeshBasicMaterial({color:0xFF3B30,transparent:true,opacity:.25,depthWrite:false,side:T.DoubleSide});
  const disc=new T.Mesh(new T.CircleGeometry(1,40),mat()); disc.rotation.x=-Math.PI/2;
  const ring=new T.Mesh(new T.RingGeometry(0.9,1,40),mat()); ring.rotation.x=-Math.PI/2; ring.material.opacity=.7;
  const donut=new T.Mesh(new T.RingGeometry(0.43,1,48),mat()); donut.rotation.x=-Math.PI/2;
  const rg=new T.PlaneGeometry(1,1); rg.rotateX(-Math.PI/2); rg.translate(0,0,0.5);
  const rect=new T.Mesh(rg,mat()); const rectE=new T.Mesh(rg,mat()); rectE.material.opacity=.18;
  [disc,ring,donut,rect,rectE].forEach(m=>{ m.visible=false; m.renderOrder=3; scene.add(m); });
  TG_POOL.push({disc,ring,donut,rect,rectE});
}
/* v96: Kaiju Gods hit 2.5x as hard: every telegraphed strike they make (players, soldiers, fences and the keep) is scaled once, here */
const KAIJU_POWER=2.5;
function addTg(o){ const ow=o.owner, B=ow&&ow.cls==='boss'&&BOSSES[ow.kind];
  if(B&&B.kaiju&&!o._kx){ o._kx=1; if(o.dmg!=null) o.dmg*=KAIJU_POWER; o.fenceDmg=(o.fenceDmg||90)*KAIJU_POWER; o.keepDmg=(o.keepDmg||45)*KAIJU_POWER; }
  G.tgs.push(Object.assign({t:0},o)); }
function inTg(tg,px,pz,pad=0){
  if(tg.shape==='circle') return Math.hypot(px-tg.x,pz-tg.z)<=tg.r+pad;
  if(tg.shape==='donut'){ const d=Math.hypot(px-tg.x,pz-tg.z); return d<=tg.r+pad&&d>=tg.r*0.43-pad; }
  const dx=px-tg.x, dz=pz-tg.z, u=dx*tg.dx+dz*tg.dz, v=Math.abs(-dx*tg.dz+dz*tg.dx); return u>=-pad&&u<=tg.len+pad&&v<=tg.w/2+pad;
}
function resolveTg(tg){
  const h=G.hero;
  if(tg.owner&&tg.owner.cls==='boss'&&BOSSES[tg.owner.kind]&&BOSSES[tg.owner.kind].super){
    for(const k in G.fences){ const f=G.fences[k]; if(!f.built) continue;
      if(f.planks.some(pl=>inTg(tg,pl.x,pl.z,0.3))){ damageFence(f,tg.dmg*1.6); f.planks.filter(pl=>inTg(tg,pl.x,pl.z,0.3)).slice(0,6).forEach(pl=>spawnParticles(pl.x,1,pl.z,3,0x94643F,4,0.5,1.2,-9)); } } }
  if(h.alive&&inTg(tg,h.x,h.z)) damagePlayer(h,tg.dmg);
  for(const u of G.units) if(u.alive&&inTg(tg,u.x,u.z)){ damagePlayer(u,tg.dmg); if(tg.shape==='circle'){ const d=Math.hypot(u.x-tg.x,u.z-tg.z)||1; u.x+=(u.x-tg.x)/d*1.4; u.z+=(u.z-tg.z)/d*1.4; } }
  for(const k in G.fences){ const f=G.fences[k]; if(!f.built) continue; if(f.planks.some(p=>inTg(tg,p.x,p.z,0.2))) damageFence(f,tg.fenceDmg||90); }
  if(inTg(tg,KEEP.x,KEEP.z,2)) G.keepHp-=tg.keepDmg||45;
  const col=tg.col||0xE2C28C;
  if(tg.owner&&tg.owner.cls==='boss'){ for(const k in G.fences){ const f=G.fences[k]; if(f.built&&f.planks.some(pl=>inTg(tg,pl.x,pl.z,1.2))) damageFence(f,(tg.fenceDmg||90)*0.6); } }
  if(tg.shape==='circle'){ spawnParticles(tg.x,0.2,tg.z,22,col,7,0.6,1.4,-12); spawnParticles(tg.x,0.2,tg.z,8,0xFFFFFF,5,0.4,1.1,-10); }
  else if(tg.shape==='donut'){ for(let k=0;k<28;k++){ const a=k/28*Math.PI*2, r=tg.r*0.72; spawnParticles(tg.x+Math.sin(a)*r,0.3,tg.z+Math.cos(a)*r,1,col,3,0.7,1.6,2); } }
  else { for(let s=0;s<tg.len;s+=0.8) spawnParticles(tg.x+tg.dx*s,0.3,tg.z+tg.dz*s,2,col,3,0.6,1.3,tg.col===0xBFF0FF?-4:1); }
  G.shake=Math.max(G.shake,tg.shake||0.35); sfx(tg.sound||'slam');
  if(tg.owner&&tg.owner.cls==='boss') bossImpact(tg,col);
  if(tg.onDone) tg.onDone();
}

/* ================================================================ structures */

/* ================================================================ v67 · academies
   Three halls replace the 21 single-type barracks. Each upgrade adds the next soldier type you own
   (trial troops first); once every owned type is in, upgrades add one more of each and better gear. */
const ACAD={
  acad_ground:{name:'Ground Troops',       icon:'⚔️', sprite:'b_range',  cost:11, order:['archer','samurai','yari','teppo','falcon','naginata','kusari','bowmaster','cannoneer']},
  acad_heavy: {name:'Heavy Units',         icon:'👹', sprite:'b_onipit', cost:25, order:['oniw','sohei','tanuki','sumo','komainu','tate','taiko','berserker']},
  acad_mage:  {name:'Mage & Ninja Academy',icon:'⛩️', sprite:'b_shrine', cost:25, order:['onmyoji','ninja','miko','kabuki','foxmage','shugen','kunoichi','duelist','tidecaller']}};
const ACAD_OF=c=>Object.keys(ACAD).find(k=>ACAD[k].order.includes(c));
const BCAP=c=>c==='archer'?4:(c==='yari'||c==='kusari')?3:2;
const ACAD_DRILLS=3;
function acadAvail(kind){ const own=SAVE.units||[], F=(G&&G.feat)||[], ord=ACAD[kind].order;
  const ok=c=>c==='archer'||c==='samurai'||own.includes(c)||F.includes(c);
  const head=ord.filter(c=>c==='archer'), tri=ord.filter(c=>c!=='archer'&&F.includes(c)), rest=ord.filter(c=>!head.includes(c)&&!tri.includes(c));
  return head.concat(tri,rest).filter(ok); }
const acadMax=A=>acadAvail(A.kind).length+ACAD_DRILLS;
const acadCanLevel=id=>{ const A=G&&G.acad&&G.acad[id]; return !!A&&A.lvl<acadMax(A); };
function acadAdd(A,cls,cap){ G.barracks.push({cls,cap,x:A.x,z:A.z,t:0.2,id:A.id,acad:A.id});
  if(cls!=='archer'&&cls!=='samurai') G.cpCap+=cap*CLS[cls].cp;   /* every soldier type brings the command it needs (v65) */
  const pend=G.pending.reduce((a,q)=>a+CLS[q.cls].cp,0), room=Math.min(Math.floor((G.cpCap-cpUsed()-pend)/CLS[cls].cp),UNIT_MAX-G.units.length-G.pending.length), n=Math.max(0,Math.min(cap,room));
  for(let i=0;i<n;i++) G.pending.push({cls,x:A.x,z:A.z+1.5,t:i*0.18}); if(n<cap) G.sqShort=(G.sqShort||0)+cap-n; }
function acadLevelUp(id){ const A=G.acad&&G.acad[id]; if(!A) return; const D=ACAD[A.kind], next=acadAvail(A.kind).find(c=>!A.types.includes(c)); A.lvl++;
  if(next){ A.types.push(next); acadAdd(A,next,BCAP(next)); toast(A.lvl===1?`${D.name}: ${CLS[next].name} squad joins`:`${D.name} Lv ${A.lvl}: ${CLS[next].name} squad joins`,2.4); }
  else { for(const c of A.types){ const b=G.barracks.find(x=>x.acad===A.id&&x.cls===c); if(b){ b.cap+=1; G.cpCap+=CLS[c].cp; } G.gear[c]=(G.gear[c]||0)+1; }
    toast(`${D.name} Lv ${A.lvl}: +1 of every unit and stronger gear`,2.4); }
  const q=G.pads.find(x=>x.kind==='aup'&&x.target===A.id); if(q&&q.el){ const lv=q.el.querySelector('.lv'); if(lv) lv.textContent='Lv '+(A.lvl+1); }
  spawnParticles(A.x,1.5,A.z,24,0xFFE27A,5,0.7,1.2,-6); sfx('rank'); }
/* recruit cards now name the hall that trains each soldier */
for(const id in RECRUITS){ const k=ACAD_OF(id); if(k&&RECRUITS[id].desc) RECRUITS[id].desc=RECRUITS[id].desc.replace(/\s*(Unlocks|Trained at) the [^.]*\./,'')+` Trains at ${ACAD[k].name}.`; }
const heroPowerTag=d=>{ const p=Math.round(heroPower(d)); return `<small class="pow">⚡ Power ${p.toLocaleString('en-US')}${p>=1500?' · legendary effects':p>=600?' · element effects':''}</small>`; };

/* ================================================================ v67 · tower weapon choice
   Every lane starts with an arrow tower; its first upgrade asks: keep arrows (+1 archer) or become a bomb tower. */
function offerTowerKind(tw){ if(!G||G.state!=='play'||tw.cannon||tw.kindSet) return; if(G.cardOpen){ setTimeout(()=>offerTowerKind(tw),800); return; }
  G.cardOpen=true; G.kindFor=tw; $('cardPick').classList.add('show');
  $('cardPick').querySelector('h3').textContent='Tower upgrade: choose its weapon';
  $('cardPick').querySelector('p').textContent='This choice is permanent for this tower';
  const im=k=>SPR[k]?`<img class="loadico" style="width:64px;height:64px;border:0;object-fit:contain" src="${SPR[k]}" alt="">`:'';
  $('cardRow').innerHTML=`<div class="loadrow"><button class="battlecard" data-twkind="arrow">${im('b_tower')}<b>Arrow Tower</b><span class="good">+1 archer: fast, long-range shots</span><span class="bad">Single target</span></button>`+
    `<button class="battlecard" data-twkind="bomb">${im('b_cannon')}<b>Bomb Tower</b><span class="good">Cannon blasts hit whole groups</span><span class="bad">Slower, shorter reach</span></button></div>`; }
function chooseTowerKind(k){ const tw=G.kindFor; $('cardPick').classList.remove('show'); G.cardOpen=false; G.kindFor=null; if(!tw) return; tw.kindSet=true;
  if(k==='bomb'){ for(const a of tw.archers){ const i=G.towerArchers.indexOf(a); if(i>=0) G.towerArchers.splice(i,1); }
    const a={x:tw.x+DOWN.x*0.4,z:tw.z+0.4+DOWN.z*0.4,y:2.2,rot:Math.PI,cd:0.3,target:null,rt:0,tower:tw,seed:rand(0,9),hidden:true};
    tw.archers=[a]; G.towerArchers.push(a); tw.cannon=true;
    const old=tw.obj, nobj=buildingSprite('b_cannon',tw.x,tw.z); if(tw.deco) nobj.add(tw.deco); dyn.remove(old); dyn.add(nobj); tw.obj=nobj;
    nobj.scale.setScalar(0.85); G.tweens.push({obj:nobj,t:0,dur:0.35,delay:0,to:1+0.045*(tw.tier-1)});
    spawnParticles(tw.x,2.2,tw.z,30,0xFFB04A,6,0.7,1.3,-6); G.shake=Math.max(G.shake,0.3); sfx('slam'); toast('Bomb tower: blasts hit whole groups',2); }
  else { const a={x:tw.x+DOWN.x*0.5,z:tw.z+0.25+DOWN.z*0.5,y:TDECK,rot:Math.PI,cd:0,target:null,rt:0,tower:tw,seed:rand(0,9)}; tw.archers.push(a); G.towerArchers.push(a);
    spawnParticles(tw.x,2.6,tw.z,20,0xFFE9A8,5,0.6,1.1,-6); sfx('rank'); toast('Arrow tower: +1 archer',1.8); }
  renderer.shadowMap.needsUpdate=true; }
function buildStructure(p){
  G.built++; sfx('build'); spawnParticles(p.x,0.5,p.z,26,0xFFE27A,6,0.6,1.1,-8);
  G.builtIds.add(p.id);
  let obj=null; const hut=(wall,roof,roofH=1.3)=>buildingSprite('b_range',p.x,p.z); const OLDHUT=(wall,roof,roofH=1.3)=>{ const o=new T.Group(); o.position.set(p.x,0,p.z);
    part(o,new T.BoxGeometry(2.6,1.4,2.2),wall,[0,0.7,0],null,null,0);
    const r=part(o,new T.ConeGeometry(2.2,roofH,4),roof,[0,1.4+roofH/2,0],[0,Math.PI/4,0],[1,1,0.9],0);
    part(o,new T.BoxGeometry(0.6,0.9,0.06),0x3F2A1C,[0,0.45,1.11],null,null,0); return o; };
  const addBarracks=(cls,cap)=>{ G.barracks.push({cls,cap,x:p.x,z:p.z,t:0.2,id:p.id,trial:!!p.trial});
    if(cls!=='archer'&&cls!=='samurai') G.cpCap+=cap*CLS[cls].cp;   /* v65: a new barracks brings the command its squad needs */
    const pend=G.pending.reduce((a,q)=>a+CLS[q.cls].cp,0), room=Math.min(Math.floor((G.cpCap-cpUsed()-pend)/CLS[cls].cp),UNIT_MAX-G.units.length-G.pending.length), n=Math.max(0,Math.min(cap,room));
    for(let i=0;i<n;i++) G.pending.push({cls,x:p.x,z:p.z+1.5,t:i*0.18}); if(n<cap) G.sqShort=cap-n; };
  switch(p.kind){
    case 'acad_ground': case 'acad_heavy': case 'acad_mage': { obj=buildingSprite(ACAD[p.kind].sprite,p.x,p.z); G.acad=G.acad||{};
      G.acad[p.id]={kind:p.kind,id:p.id,x:p.x,z:p.z,lvl:0,types:[]}; acadLevelUp(p.id); break; }
    case 'aup': { acadLevelUp(p.target); break; }
    case 'range': obj=buildingSprite('b_range',p.x,p.z); addBarracks('archer',4); toast('Archery range: archers recruited'); break;
    case 'dojo': obj=buildingSprite('b_dojo',p.x,p.z); addBarracks('samurai',2); toast('Dojo: samurai join your squad'); break;
    case 'shrine': obj=buildingSprite('b_shrine',p.x,p.z); addBarracks('onmyoji',2); toast('Shrine: onmyoji mages join'); break;
    case 'onipit': obj=buildingSprite('b_onipit',p.x,p.z); addBarracks('oniw',2); toast('Oni Pit: oni warriors join'); break;
    case 'yaripit': obj=buildingSprite('b_yari',p.x,p.z); addBarracks('yari',3); toast('Spear Yard: spearmen join'); break;
    case 'teppopit': obj=buildingSprite('b_teppo',p.x,p.z); addBarracks('teppo',2); toast('Gunnery: teppo gunners join'); break;
    case 'soheipit': obj=buildingSprite('b_sohei',p.x,p.z); addBarracks('sohei',2); toast('Temple Hall: warrior monks join'); break;
    case 'mikopit': obj=buildingSprite('b_shrine',p.x,p.z); addBarracks('miko',2); toast('Kagura Shrine: priestesses join'); break;
    case 'tanukipit': obj=buildingSprite('b_tanuki',p.x,p.z); addBarracks('tanuki',2); toast('Tanuki Den: bombers join'); break;
    case 'sumopit': obj=buildingSprite('b_dojo',p.x,p.z); addBarracks('sumo',2); toast('Sumo Stable: wrestlers join'); break;
    case 'kabukipit': obj=buildingSprite('b_shrine',p.x,p.z); addBarracks('kabuki',2); toast('Kabuki Stage: dancers join'); break;
    case 'falconpit': obj=buildingSprite('b_teppo',p.x,p.z); addBarracks('falcon',2); toast('Falconry: falconers join'); break;
    case 'kusaripit': obj=buildingSprite('b_yari',p.x,p.z); addBarracks('kusari',3); toast('Chain Yard: chain fighters join'); break;
    case 'komainupit': obj=buildingSprite('b_sohei',p.x,p.z); addBarracks('komainu',2); toast('Guardian Shrine: komainu join'); break;
    case 'shugenpit': obj=buildingSprite('b_shrine',p.x,p.z); addBarracks('shugen',2); toast('Fire Altar: flame shugenja join'); break;
    case 'kunoichipit': obj=buildingSprite('b_ninja',p.x,p.z); addBarracks('kunoichi',2); toast('Frost Dojo: kunoichi join'); break;
    case 'taikopit': obj=buildingSprite('b_dojo',p.x,p.z); addBarracks('taiko',2); toast('Drum Tower: taiko drummers join'); break;
    case 'naginatapit': obj=buildingSprite('b_yari',p.x,p.z); addBarracks('naginata',2); toast('Naginata Hall: naginata maidens join'); break;
    case 'tatepit': obj=buildingSprite('b_sohei',p.x,p.z); addBarracks('tate',2); toast('Shield Barracks: shield guards join'); break;
    case 'foxmagepit': obj=buildingSprite('b_shrine',p.x,p.z); addBarracks('foxmage',2); toast('Fox Shrine: kitsune mages join'); break;
    case 'ninja': obj=buildingSprite('b_ninja',p.x,p.z); addBarracks('ninja',2); toast('Hideout: ninja join'); break;
    case 'banner': obj=buildingSprite('b_banner',p.x,p.z); G.cpCap+=CFG.cpBanner; toast(`Command raised: squad cap ${G.cpCap}`); break;
    case 'ctower': { obj=buildingSprite('b_cannon',p.x,p.z);
      const cw={x:p.x,z:p.z,tier:1,obj,archers:[],cannon:true};
      const a={x:p.x+DOWN.x*0.4,z:p.z+0.4+DOWN.z*0.4,y:2.2,rot:Math.PI,cd:rand(0,1),target:null,rt:rand(0,0.3),tower:cw,seed:rand(0,9),hidden:true};
      cw.archers.push(a); G.towerArchers.push(a); G.towers[p.id]=cw; toast('Cannon tower built'); break; }
    case 'tower': { obj=buildingSprite('b_tower',p.x,p.z);
      const tw={x:p.x,z:p.z,tier:1,obj,archers:[]};
      for(const [ox,oz] of [[-0.75,0.55],[0.75,0.55],[0,0.95]]){ const a={x:p.x+ox+DOWN.x*0.5,z:p.z+oz+DOWN.z*0.5,y:TDECK,rot:Math.PI,cd:rand(0,1),target:null,rt:rand(0,0.3),tower:tw,seed:rand(0,9)}; tw.archers.push(a); G.towerArchers.push(a); }
      G.towers[p.id]=tw; toast('Watchtower built'); break; }
    case 'fence': { const f=G.fences[p.fence]; f.built=true; f.hp=f.max; f.planks.forEach((pl,i)=>{ pl.h=0; pl.delay=i*0.025; }); toast('Palisade raised'); break; }
    case 'mine': obj=buildingSprite('b_mine',p.x,p.z); G.mine={x:p.x,z:p.z+1.8,t:1}; toast('Gold mine opened'); break;
    case 'forge': obj=buildingSprite('b_forge',p.x,p.z); G.forge={x:p.x,z:p.z,t:1,pile:0,give:0}; $('ingPill').style.display='flex'; toast('Forge lit: ingots unlock upgrades'); break;
    case 'armory': obj=buildingSprite('b_armory',p.x,p.z); G.armory={x:p.x,z:p.z+1.9}; toast('Armory open: stand in front to upgrade'); break;
    case 'fup': { const f=G.fences[p.target]; if(f){ f.tier=(f.tier||1)+1; const add=f.tier===2?1.5:1.6; f.max=Math.round(f.max*add); f.hp=f.max; f.built=true;
        f.planks.forEach((pl,i)=>{ pl.h=0.35; pl.delay=i*0.012; });
        const col=f.tier===2?0x9AA6B2:0xF5C542; for(const pl of f.planks.filter((x,i)=>i%3===0)) spawnParticles(pl.x,1.2,pl.z,3,col,3,0.6,1.1,-6);
        sfx('rank'); toast(f.tier===2?'Palisade reinforced with iron':'Palisade rebuilt as a stone wall',1.8); }
      break; }
    case 'tup': { const tw=G.towers[p.target]; if(tw){ tw.tier++;
      if(tw.tier===2&&!tw.cannon) setTimeout(()=>offerTowerKind(tw),450);
      if(tw.tier>=4&&tw.archers.length<3){ const a2={x:tw.x+0.1,z:tw.z+0.35,y:TDECK,rot:Math.PI,cd:0,target:null,rt:0,tower:tw,seed:rand(0,9),hidden:!!tw.cannon}; tw.archers.push(a2); G.towerArchers.push(a2); }
      const TIER=[0xC98A3C,0xD9E2EC,0xF5C542,0x7FE0FF,0xB98CFF], col=TIER[Math.min(4,tw.tier-1)];
      if(tw.deco) tw.obj.remove(tw.deco);
      const deco=new T.Group();
      const nb=hasBase('b_tower'), dk=tw.cannon?2.1:TDECK;
      if(nb){ const px=-1.36, pz=tw.cannon?0.6:1.36, fh=0.75+0.08*tw.tier; deco.add(mk(new T.CylinderGeometry(0.035,0.035,2.0,6),toon(0x5A3A22),px,dk+0.9,pz)); deco.add(mk(new T.BoxGeometry(0.42,fh,0.03),toon(col),px+0.24,dk+1.86-fh/2,pz)); deco.add(mk(new T.SphereGeometry(0.07,8,6),toon(0xF5C542),px,dk+1.95,pz));
        for(let i2=0;i2<tw.tier;i2++) deco.add(mk(new T.OctahedronGeometry(0.12,0),new T.MeshLambertMaterial({color:col,emissive:col,emissiveIntensity:0.5}),(i2-(tw.tier-1)/2)*0.3,dk+(tw.cannon?0.1:-0.12),tw.cannon?1.62:1.46,false)); }
      else if(_w3d&&tw.obj.userData.model3d){ const pole=mk(new T.CylinderGeometry(0.035,0.035,2.0,6),toon(0x3A2418),1.38,3.3,1.38); deco.add(pole);
        const fl=mk(new T.BoxGeometry(0.42,0.75+0.08*tw.tier,0.03),toon(col),1.38+0.23,3.8,1.38); deco.add(fl); deco.add(mk(new T.BoxGeometry(0.48,0.04,0.05),toon(0x3A2418),1.38+0.23,4.22+0.04*tw.tier,1.38));
        for(let i2=0;i2<tw.tier;i2++){ const gem=mk(new T.OctahedronGeometry(0.11,0),new T.MeshLambertMaterial({color:col,emissive:col,emissiveIntensity:0.5}),(i2-(tw.tier-1)/2)*0.28,3.25,1.5,false); deco.add(gem); } }
      else { const bn=new T.Mesh(new T.PlaneGeometry(0.26,0.34+0.07*tw.tier),new T.MeshBasicMaterial({color:col,side:T.DoubleSide,transparent:true,opacity:0.95}));
      bn.quaternion.copy(camBill); bn.position.set(RIGHT.x*0.95+DOWN.x*0.5,2.75,RIGHT.z*0.95+DOWN.z*0.5); bn.renderOrder=2; deco.add(bn);
      for(let i2=0;i2<tw.tier;i2++){ const pip=new T.Mesh(new T.CircleGeometry(0.085,10),new T.MeshBasicMaterial({color:col,side:T.DoubleSide}));
        pip.quaternion.copy(camBill); pip.position.set((i2-(tw.tier-1)/2)*0.22,3.62,0); pip.renderOrder=3; deco.add(pip); } }
      const ring=new T.Mesh(new T.RingGeometry(1.1,1.34,28),new T.MeshBasicMaterial({color:col,transparent:true,opacity:0.12+0.05*tw.tier,side:T.DoubleSide,depthWrite:false}));
      ring.rotation.x=-Math.PI/2; ring.position.y=0.05; ring.renderOrder=1; deco.add(ring);
      if(tw.tier>=5){ const cr=new T.Mesh(new T.ConeGeometry(0.22,0.42,6),new T.MeshBasicMaterial({color:0xFFD34D})); if(nb&&tw.cannon) cr.position.set(-1.36,dk+2.2,0.6); else if(nb) cr.position.set(0,dk+2.8,-0.62); else cr.position.set(0,3.95,0); deco.add(cr); }
      tw.obj.add(deco); tw.deco=deco;
      tw.obj.scale.setScalar(0.9); G.tweens.push({obj:tw.obj,t:0,dur:0.35,delay:0,to:1+0.045*(tw.tier-1)});
      spawnParticles(tw.x,2.6,tw.z,22,col,5,0.7,1.2,-5); fx('fx_glow',tw.x,2.4,tw.z,4,0.5,col,{grow:1.2}); sfx('rank');
      toast(`Tower level ${tw.tier}: ${['','sturdier',tw.cannon?'bigger blasts':'choose its weapon','reinforced',tw.cannon?'heavier shells':'double archers','crowned'][Math.min(5,tw.tier)]}`);
      if(tw.tier===3&&!tw.branch&&!tw.cannon) setTimeout(()=>offerBranch(tw),600); }
      break; }
    case 'lvl2': { const b=G.barracks.find(bb=>bb.id===p.target); if(b){ const add=2+(b.cls==='archer'?2:0); b.cap+=add; G.cpCap+=add*CLS[b.cls].cp; G.gear[b.cls]=(G.gear[b.cls]||0)+1; }
      toast(`${CLS[b?b.cls:'archer'].name} gear level ${b?G.gear[b.cls]+1:2}`); break; }
  }
  if(G.sqShort){ const s2=G.sqShort; G.sqShort=0; G.sqToldT=G.clock; toast(G.units.length>=UNIT_MAX?'Army at full size: 60 soldiers':`Squad full: ${s2} soldier${s2>1?'s':''} waiting. Build a War Banner.`,2.6); }
  if(obj){ obj.scale.setScalar(0.01); dyn.add(obj); const r3=!!obj.userData.rise3d; G.tweens.push({obj,t:0,dur:r3?0.85:0.4,delay:0,to:1,rise:r3}); if(r3) renderer.shadowMap.needsUpdate=true; }
  refreshPads();
}

/* ================================================================ armory UI */
function upgCost(u){ return {g:u.g+(u.gs||0)*LV(u.id), i:u.i}; }
let armGrp='squad';
function upgState(u){
  if(u.rep){ if(LV(u.id)>=u.max) return 'owned'; if(u.id==='m_repair'&&G.keepHp>=G.keepMax) return 'poor'; const c=upgCost(u); return (G.stack>=c.g&&G.ingots>=c.i)?'avail':'poor'; }
  if(G.up.has(u.id)) return 'owned';
  if(u.req&&!G.up.has(u.req)) return 'locked';
  if(u.el&&['fire1','frost1','bolt1'].some(id=>G.up.has(id))) return 'locked';
  return (G.stack>=u.g&&G.ingots>=u.i)?'avail':'poor';
}
function renderArmory(){
  const HA=(G&&G.heroDef)?(ATK_FAM[G.heroDef.attack]||G.heroDef.attack):'arrow';
  const list=UPG.filter(u=>(u.grp||'squad')===armGrp&&(!u.att||u.att.indexOf(HA)>=0));
  let html='<div class="ugrp">'+GRP.map(g=>`<button class="ug${g[0]===armGrp?' on':''}" data-g="${g[0]}">${g[2]}<span>${g[1]}</span></button>`).join('')+'</div><div class="ustrip">';
  for(const u of list){ const c=upgCost(u), elCls=u.br==='Fire'?'el-fire':u.br==='Frost'?'el-frost':u.br==='Thunder'?'el-bolt':'';
    const lv=u.rep&&u.id!=='m_repair'?` <small>Lv ${LV(u.id)}</small>`:'';
    const tts=u.tt?(u.tt==='all'?['arrow','sword','magic','oni']:[u.tt]):null, have=new Set(G.units.map(x=>TTYPE[x.cls])), fit=!tts||tts.some(t=>have.has(t))||!G.units.length;
    const chips=tts?`<span class="ttc">${tts.map(t=>`<i class="${have.has(t)?'on':''}" title="${TTN[t][0]} troops">${TTN[t][1]}</i>`).join('')}</span>`:'';
    html+=`<button class="card ${elCls}${fit?'':' nofit'}" data-id="${u.id}">${chips}<b>${u.name}${lv}</b>${u.desc}<div class="cost">${c.g?`<span class="g">${c.g}</span>`:''}${c.i?`<span class="i">${c.i}</span>`:''}</div></button>`; }
  html+='</div>';
  $('armBody').innerHTML=html; refreshArmoryStates();
}
function refreshArmoryStates(){ $('armBody').querySelectorAll('.card').forEach(el=>{ const u=UPG.find(x=>x.id===el.dataset.id), s=upgState(u); el.classList.remove('owned','locked','avail','poor'); el.classList.add(s); }); }
function openArmory(remote){ if(remote&&G) G.armRemote=true; if(G.armOpen) return; G.armOpen=true; renderArmory(); $('armory').style.display='block'; $('pausedTag').classList.remove('show'); toast('Game paused while you choose upgrades',1.4); }
function closeArmory(){ if(G){ G.armOpen=false; G.armRemote=false; G.armDismissed=true; } $('armory').style.display='none'; }
$('armClose').addEventListener('click',()=>{ const near=G.armory&&Math.hypot(G.hero.x-G.armory.x,G.hero.z-G.armory.z)<2.4; closeArmory(); if(near) G.armDismissed=true; });
onTap($('armBtn'),()=>{ audioInit(); if(!G||G.state!=='play') return; if(!G.armory){ toast('Build the Armory first'); return; } if(G.armOpen) closeArmory(); else { G.armDismissed=false; openArmory(true); } });
$('armBody').addEventListener('click',e=>{
  const gb=e.target.closest('.ug'); if(gb){ armGrp=gb.dataset.g; renderArmory(); return; }
  const el=e.target.closest('.card'); if(!el||!G) return; const u=UPG.find(x=>x.id===el.dataset.id), s=upgState(u);
  if(s!=='avail'){ el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); return; }
  const c=upgCost(u); G.stack-=c.g; G.ingots-=c.i;
  if(u.rep){ const L=(G.lvls[u.id]||0)+1; G.lvls[u.id]=L;
    if(u.id==='h_guard'){ const add=G.hero.max*0.12; G.hero.max+=add; G.hero.hp+=add; }
    if(u.id==='c_hp'){ const add=G.keepMax*0.12; G.keepMax+=add; G.keepHp=Math.min(G.keepMax,G.keepHp+add); }
    if(u.id==='f_hp') for(const k in G.fences){ const f=G.fences[k]; f.max=Math.round(f.max*(1+0.12*L)/(1+0.12*(L-1))); if(f.built) f.hp=f.max; }
    if(u.id==='m_vital') for(const un of G.units){ const r=(1+0.1*L)/(1+0.1*(L-1)); un.max*=r; un.hp=Math.min(un.max,un.hp*r+un.max*0.1); }
    if(u.id==='m_hero'){ G.hero.max+=20; G.hero.hp=Math.min(G.hero.max,G.hero.hp+20); }
    if(u.id==='m_wall') for(const k in G.fences){ const f=G.fences[k]; f.max=Math.round(f.max*(1+0.12*L)/(1+0.12*(L-1))); if(f.built) f.hp=f.max; }
    if(u.id==='m_repair'){ G.keepHp=Math.min(G.keepMax,G.keepHp+G.keepMax*0.25); spawnParticles(KEEP.x,3,KEEP.z,24,0x9BF57E,5,0.7,1.1,-4); }
  } else G.up.add(u.id);
  if(u.id==='oni1'||/^d_/.test(u.id)) rescaleHp();
  const fx=G.armRemote?{x:G.hero.x,z:G.hero.z+1.2}:{x:G.armory.x,z:G.armory.z-1.9};
  if(c.g) payFx(Math.min(c.g,18),fx.x,fx.z,'gold'); if(c.i) payFx(c.i,fx.x,fx.z,'ingot');
  sfx('buy'); spawnParticles(fx.x,1.5,fx.z,20,0xFFE27A,5,0.6,1.1,-6); toast(u.rep&&u.id!=='m_repair'?`${u.name} Lv ${G.lvls[u.id]}`:u.name);
  if(u.id==='vol2'){ hero.bow2.visible=true; }
  const el2=arrowEl(); hero.bow.material.color.setHex(el2?ELCOL[el2]:0x3A1F1A); if(el2) hero.bow2.material.color.setHex(ELCOL[el2]);
  renderArmory();
});

/* ================================================================ painted VFX layer */
Object.assign(SPR,{"st_flame1": "data:image/webp;base64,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", "st_flame2": "data:image/webp;base64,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", "st_flame3": "data:image/webp;base64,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", "st_ice": "data:image/webp;base64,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", "st_frost": "data:image/webp;base64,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", "st_shock1": "data:image/webp;base64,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", "st_shock2": "data:image/webp;base64,UklGRk4VAABXRUJQVlA4WAoAAAAQAAAAfwAAfwAAQUxQSIIKAAANDAZt2why+MPedq9nEBET4L2896WsVSgPaNRV0T2s23xCtKKKrm7jZ6JwqdxpPsCvrW3Htu22tdXjNxbH0R/Ztm0327ZbS5W7tajFbXU++wju632f+36+q+URMQG+JNtWbbu2LS8DxVJk1qY/ZmZmZjHDnKIt3szMzHuHYe/gMO+aPnqfo7XRlwIQERPQORMzY8ao7YVaq7WyRM7dJoVssiVRyMe/JNKULUtKounUrAoaUrXRUgdNzl2R46hVS0uWZPbEbNI0vSQm1aZVrRTqzJUmxvif9+nCqlpVEntiiQxG/1pfa6tWK6uaNXXeKsGY/gV+Zc4vfqRarUpp1p6UzcEwTff+lfvu//aOFOq8lSaX4yHwpw8++LmrmuVjXCXNgT98OFxW0seXlRAj3fUrPrOU6WNKlchI8xt3Oo8a+Xi2UhMh3fl7v6ag+VjSKgRd52jTNNqzsYrkkOnJTVut0glbKRqiseOPv7hFh85Fq5DDsOdzJSWdrE2Rh4z1nZueTaLKnkqJmuao8rjNP/3lSKRztVKYDFKP2/4UQSlnYpVMjMP6ge0/89WDUPZMSsJgIr/QNZ+Uw+hUrYTGuPScfWKCypmkmgyMmbv2/fanJkySPRErcjmYO3b9lV97QoMm6VStMAy6Y9/Hf/BRk0HKiSgJpvEn7fzTX2/0Eo2kPZEOLsf05137sTCZULqyh+tErPKQP//bV/rWZ1zONEl7DdWWh7hht5NFB5Nf6Ko/8+hnNIamqXRntUqtB+wgNLqVKMyMec2uP/2NGJeTxrRFG6vSOliE0NBeqlw2M2/b9SdfczgOM7baVFLpWDUhTZp2KkrTjLHnK//6FZmGITFtsEklyrpoRyxYaLSHVdA08+YeL//YhMbksiabVUiRdVHUVBSZtlklmYwd3/nXHx1iME0W2xVFpqRqI0pF0nQztRIRdnz3Bxs8ZJpqk0omUyOltaLKUjVpupdaqXTUvLLpg+8Pczwha+1INJhIZaVKS6Wi6UCtrHJBkq0//T1hJqaJkm27uhhME8mWpJZWh6I5WFkpF8aYbH5iKzkMY2RPOR7TUFZLKmtZlZJQSUXpjDF5ZluX00OY7CqLMf/7rkFTNh1odbispEkpSUgzdn3zR60QmWWyV477zx6M8/PLi6sfSa2WVUUjJSFpppE2/VcrQkqTvUXMdM1feaajq1SwmkIEDfUDOxRpkqzdLZm4ip+5/ym1qqWE5DCKUbL11R+JhSTbLSpyLX7hOR1dxBQhxI5o238rRMl2U6Xpan7mJUcUImQUS+pb7KCQZLvpNIxb8NGrKiWmNKjJqqft+QvfLEiy3XRydNrPB6+NSkAiUj/fzk/vXCTpxs2RmP18cIccNotEv9ENnxJC9laaiM5vwSNMB6hm/6zb/tSXDyi5mRR1eRsv/wwjRind+EmNaEq3Dmnl6ja88AsYx+1P3azJROzNJFXrvlvxzK/MDX7Urb/xiWk0Yt0sOn5LfuK3xsB+o5s/kXFYuoeLVvUF9993//X11eXV1eX11X3fv8kPXF3+pu9zgt9/5EOTMUn3MCprVa1Kppnf/vFN+J4zJ/jDL8XAJPcma7UqJcP86tM7nOTjXzIPiHI7US2tWpYQM7/w/CfD498tpjGR9naRsjpckozMz750Yr/6L//yL981DYYmpfuYdE9F0mgeOak/+5evi2kyMCl7H0KWlFIRjdffPaWv+W1iHhzpPjZJ00EiSeKNd07If4SZjprK3gc0KSE1pY701tsn9GSbMqFpTE6yEU0SiWQJb79xOk9VIWLH5ERj0oQgZU01zXuvnMwzS4kUp50RmYikCD/z6Pefxi9/R5HS5TQ6GXLvzJrUFIbL03heUum4ydCp3DNGiCDm9x595OFP3Oy9n0pKx0uTzD06kcNM7tk4+ilu/avfF0rWthVpdI97dwIm5tho5LPc9p9/nUlUbdumoOkgQ2jotqyspBJf6pb/77G3mSZKJNWUpsnRTJo0ug2bJCnxvW79JUwusyTFgjQyIU2a0H6pC8Tyo27/da957Wv/lYkSlZIgEyFplqPtluQw9ikn+unXvuYfpoQcSJKJEEoUTftY5TLk5+z5j5+2R/X9V73qVa/41WOSBDmailJy2B5ZooE/7rr/8k+fu8/h716/HpQgCM2iUknSaIeUw+kvu/I/e/QW8sb19WtymEwOkw4qlUKzySrC5Kd//zq/9jX+8jtvA29dv3kQk8MQy4GVStKmrKQZc3bHnj/7f99h/O6P3g53r95laPaiijUdLtWSZEcrDTPv2vO97w3msdvipcvL95kcbDRLqVVZlmiDLUmc/bw93/phEe+9dWt47uL87NxgZs7PLy6eWtPxlWUleyoau77xYxF094E3b2/Hn7l+zpFlVWkHtelKP/svP0ZNUG++f3p8eN8LsqxWh9pUqWK2/fK3VZkk9NgnAx/etbSqVWVnXfW/CgWlfvS+++979/S8/cArHa5aaqfr/tq3lSDpUL1ydf32qfHBnWp11MbmWIxn39nwv5EgVSprevXq8vL10/LuQ8+salnaQEeQmQ3/JxpR0qqScPfy8q03XzwdfvGR71lZ2oYQnG1Y0oSUlYNKDl994t2rq5dOhj/+1io7R3K+4cc/mjSJlFUpJTn67vWdk/HXD3+utC0opi3H10jKUpZSoia8df3mqfiCz2jalElQ89rrGyYIUqos5SASuXt99fppDNk1FJxvQSORklKyphRFvHH1kyfw9V+QabZlFLTpzh1NISEllpQUWZO8cvnRbX3P1zTT2DNINjkjRJNIalKSShbJMxfn5+dnZ3N2Nufn5xeXT255tindvSFy+PaL24QIISQpyZKSQu45/MzVCzf66scRd0MjgrMtQSY0QiJiSTpUhO7R4P2r127wpAnZQ0ZzsHUcz2FMNDUhKUtKRQ2hiWnefP8en/0gRq4zMe3x3tPHbhgmmoSSLCWFaJqQ5rnzv7745AeGaWjzZBqaPXaOkSZRpEokRyOR+c4/Vo8yjNh0OBjol35gQ0dmA8KkCZVEQYgiUZ/Z/3jrWzAu2z4Yo8H3uvnj38bAbDmMiUQilsMQJSm9842up1JpYmx8PgfWFRA0EcthDkPKkkqMw2wpJRn8+JbnZCnrKsgkNAlNCCWlFZpMd1M7hYxsWk0qXT8mTRqZaJSoqCUaSZtZFDy35UdfkCTt9RATYnLY1FRksxcS3VlJXGx+JpGUmyA3DxKpshIqN7OJpPHylp/5atEk3duOjA4UtqJUsjdLKyFj69NpkpT7cjxHm+SBUunukpQ3t/z81+UyZe/XYZMmN1TaO0wGYxibn5SJpvRijIlcrPYdDabhp7f8/DciiPViQIy9UO1ydDJk65PU6CL7IkFuPTnM72752a/nOOnEG01ytuUJMdF08k2s+Qcbf/TlhqYpzk1Kn//wX93scTRoOvUcdvRbHv6NG3zj041pmuLMUNKyWg/e4DGXQ9PZR1b+X+s77rv+tSOfeN8ME+LMmial1erwB85/t3p0MtOQzr5ZOroO9G0v/Nvb3tJgRM6tkRyplfCuN5vGZTr9UGqVInlg5OyaplQqYukg+n8xilJBIVHOCFZQOCCmCgAAcC4AnQEqgACAAD5RIo1Eo6IhFgsFsDgFBLMAaco7qnpQNyfz/F0Ha7Xv43r1/YD2i/c77gH6b9M3zAfq9/i/8V73Pog9AD+pf1rrAPQA/XL0tf2T+Cz9sv2A+An+Tf1r/rfn/X3OfH4rM1OJ/ln5Jjs3FeNPvkvr/qAeS5/c+Mf9B/zPsC/rn1h/3C9lv9vkOWf+WL7AGh+n1y4is5uSlEFiTctnFOp8DY/LzYxDlBsCLkabqn2/FYLHX7yNeUiqIyyF+168tRIEVNt1KJsVI/+Po5uV8fig2EKX3NUcrVqnJZFSjCC3BinD97ReidWHeNwS+WdpxUwyxKaUZa1OnizEWFx8xzmOqS29zkw8RXQnPHRo0OaPg0FdpEtPNWKo5ICVLNLuLArdofgJBvnoZ0o6JYSlBRWMX5o/nkUq0bKNpCvSF7GLQXSHClDaNmf4XElQLIhYUuzrFzaPifOs4SUd4E2RCTSKt9yGHPw3fLHQ8KiJtOh+jBYYMYAA/v5HgCYjIbkOGuyLTcdK26vvWCdufwwptYxncgsVSrjU3+xySS3Q5e2lLLvDuH+nceJh4btPZ8tFPFw6jgZB9YYAC7oT+uOo8bvQsg7qMEPXeTSdFhOpdCPSGP09sGheGoczKyrXfaMUOu1TksUHDzL0gi7VS95mRddINVn4c52Za28eBUw7+NCqT7eHVgFrWzNxO0O8TgfBk5KQjaXPnncm/q6YdNfk+2mQ9MnhJRlFvv1AyG4S0d0oFtUTS3OMK/afYtyDDRlbMWXHVTEF/x67rvqIUUm3RDA/X7QnW+abCoRh/OzGW6FwMzcZFtjf8Sn55Lf4RX/PaKGX3U/EM2jqpQ+XUQTLFa8revmyBd5b7D9W4MPOP9qpVmnsbZnftmSAdxPRLX6NQkvxZy6j7HuJgyJo0e9EZCp6SggneEQCpv6XsdytgzJEWoMsNv6Jqokw0DAdK7sBTfuBT5gt/x02pOYgRu8BsB8s/ESkWi7+j44TXMU+f+AGJai56Zeo4WiUN8VM0PVBsHC5GyKpGbFXQYm/HfpTcE68NDwLXEs9P2SkWbVbCacmXebTGDjeJpy80OmwB9MNDwEhogkSF6aFp5tZfxSS3AxYBDfkFCpSCzmlkpXqZLenMum4k1r7MLwmyo/clDBhd6Z8Fj4AcUohixXt06WEO+IoPN9WAcu1kl8XdCfBBMmWHAkk2DpwAgCt90+iQPJyF/zOhZL4ovEsaSeYyZS8BHPptfsuppDfSjQ673kLPfTGvZmn+XqAS9T9y+S5GsKnyGOE0PPtk44oRR3AiJeP0rColWX528IKu8l7GyPS+9ThDJpnhvhLyFsLgUB0UQ+vbXUreJDoEmfaKbkDMcRiSHcTi243Smk1DLb5kdE0H18aCU+0Zx9QWOn3Ch30GlUBuZWN1e6gCPNIJ2taAGcPgXaqN3vpcz5481VxGkTgvQAd4RLkjO4uzeW9IR9FoBfGwWHyAZG/qEYb0mBbgYynSOhtzKXYlRVJQ0yyODFRBZGLyJ2VX6yWI0yt6SytBhVli9qIKdFbuUrHQoICIbZ4ZopkhldkCic3KfpIO7RVixaCB/Xdau+CbPbGn6pjUUu7FZJGa9/bK8aHvPuKpSB6gRqo27hL7P6OxHLVxJ15rsw23g+bHD+o8Hs0FsjsHEGIxMwFYEcYAZPbb8cDZeZE+WFKXg4vg5dyIGZ9NYNtaQ+DPZdy0tGwAJeQ8sP57CYV/kgjlRezXgSa056mssH7kzDP6xyBttFdOnmwaiWQCftPAg/4EdGP5W5v4ZqUl1ZP07qoHhi3doc2rzcnf3x35RqnWTC69myAb0UrrUjjdEUUDiHNZFhXtj5CkS5HqaGu81k6FZZkVi4LJumXpDVLg+kgMNJ3GBuNJZ20GbeL/vRLfTw+czkUXJgPxrbMB57DS5oHQzJN+b9+sQf8l/Xo5WKD593z2SWcwOz0rXOwIBRySv7Cm72QnYA/p5+5ajNk2mGcSt6z21d33w0jerfcnlDxc7XH3FY7cce6bZmrLrwhqqdiW9J1L0hyXsY8hm2HYWer1hJ2DaIMaAev/3cT4D1O+U0Z/1oRoPE11f/ouQOGV6lC+ED8V6Far3MgciQb1sQPBOTIkR7CVvS+BL5u8RS+Jlc7XfQTt8PIWaGrUN9tJ7PLuhczUX8t6rhohmBcZUc7TdZ4v2Yb1b56tzIh1FeHMFa1WvG5fH3uIjPDsxz0cNQjmSof7ToDZ3kP+KZDIntQvTgb8TCKW8tCxbiewJIR//ldVohq6vgCXwxChG9TXy7X9CE28otCGsVvvDHrP5FwKkuKL/deyLO3HhOh4Vl6qqV3mzziyOs/mwytf4G1PbhCv++2tGQGiK47EGxuGI1cNBaNAF5M6JtuRssLGsTmABRg7E8Pr0AA26CFrwVg21FaOtmKgCFD8amXpHdXPY9OFkkIEFoBlf2wWXAcHN6ixLrQwI1pvE6jnwQnFuTIJ+pzo4thzGDGaa1Xm64qoEWLFrXqB3xEilH57pb2xmovg6kU6P7gwga0hnkhm2fR5V2luBm3mD3rnulhMDI6e/uLY0RC31axtNGHXEltLoPbrs4wrB58WcY5rv7JU7zZRaG6HTfCR624HrkUoResjvB3LoRKvXhbyGd/hVNHsnPz2Fv327VmmTCqJeIGjdAvWtkw9Ka1I1t1WA8LyWdgtvrbqzTQuvdYirjL71HVd7NbamV7RchT94LI5H2AEaw8PHY7dPPHNQbDKbxk3aRHaZeDOfSZ/p3D8uDNcPwZyrRAXomTjVOMe2svOC2ftFzo/Urj8XkEN1UCgEG7Ow0UF+om5gnr+7/6vprMxLjRMjkWgWyU8IOfn/fZZUGy9VWxxDWYBxToSXEOixeTzxVmmIe73cVpokv5sJVZH1PXl0+xM8/qkvPNoDWxjeOy/OOF806NF+tbwPtBKg7QzA3SISQCVTmtFWU29ouKKVdXN+HeMoB3zf0aNRv3ttibaljrOq+Y9uTf2cD56T7szb5mTHp9ltfpyex/MmJkmwg/WAOtwG1q75JFNZGYJC447vN6OZfPM8WdZYlPFZm1r9OCqseSkxtZDT0EU9eEo14rt6JdwGK/HCNA+LAUWKP0WdRRWUamRFobLQPwQnNesJUe9HTC2Yl90loo6mJoABAmJH8xG+VmuRs0fZ+Ehzfipf/afeSFAY3kXNiff3mGi/QRSaH86/YAQkfDD33zOd0c9DSoCYXPqyi/GY6LblVxrs44+ve4uD7YPhFlB5juiK3Lv6r0N9U41dx2ZPxiREaJfhQEdtBGBMCxuLAOQN6JX+xLCUWcGxzy3EF7TLdZfybNdRgrWF0Q0nzCPcJxo3XHwFCGEOoo41Qfcpoe0ZAIp5+UVh7wDZD2VlrQaG9j8Agj+947xWGquvd8TnAUJXczScR2lvTlWEjGSCe1843LkxhUjDeiMs0GYPW9nQxagNjiNPLp5Rzfcj4ptT+Rq0IosB3gVidr9+farpOnp7x7CWJHNpvu4hTSiOVKNaehVSsFzHS1znHZCazkhY5fMxOea4gIEFlZLigeZcZjT+iZtTBSmlHXm/EpBApINn6tP41Il/YqioHeoT00+vk/abzKDdeIIsDWAZ4kASXcAAAAAAA="});
const FXK=['fx_fire','fx_slash','fx_bolt','fx_splash','fx_seal','fx_ice','fx_glow','fx_dust','st_flame1','st_flame2','st_flame3','st_ice','st_frost','st_shock1','st_shock2','hx_fire','hx_bolt','hx_ice'];
const FX={}, fxGeo=new T.PlaneGeometry(1,1), _fxq=new T.Quaternion(), _fxax=new T.Vector3(0,0,1), _fxax2=new T.Vector3(1,0,0), _fxax3=new T.Vector3(0,1,0), _fxcol=new T.Color();
function softTex(k){
  /* draws the effect into a canvas and fades it to nothing well before the edge, so no square border can show */
  const cv=document.createElement('canvas'); cv.width=cv.height=256; const t=new T.CanvasTexture(cv);
  const img=new Image(); img.onload=()=>{ const c=cv.getContext('2d'); c.drawImage(img,0,0,256,256);
    c.globalCompositeOperation='destination-in';
    const g=c.createRadialGradient(128,128,40,128,128,126); g.addColorStop(0,'rgba(0,0,0,1)'); g.addColorStop(0.72,'rgba(0,0,0,0.85)'); g.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=g; c.fillRect(0,0,256,256); t.needsUpdate=true; };
  img.src=SPR[k]; return t; }
function fxInit(){ for(const k of FXK){ if(FX[k]||!SPR[k]) continue;
  const hx=k.startsWith('hx_'), cap=hx?64:k.startsWith('st_')?90:40;
  const m=new T.InstancedMesh(fxGeo,new T.MeshBasicMaterial({map:(hx||k.startsWith('st_'))?tex(k):softTex(k),transparent:true,blending:T.AdditiveBlending,opacity:hx?0.78:1,depthWrite:false,depthTest:false,side:T.DoubleSide}),cap);
  m.frustumCulled=false; m.renderOrder=hx?9:8; scene.add(m); FX[k]={mesh:m,items:[],cap,vital:hx||k.startsWith('st_')}; } }
function fx(kind,x,y,z,size,life,col,opt){ const F=FX[kind]; if(!F) return; if(QL<0.45&&F.items.length>8&&!F.vital&&!(G&&G._vfx)) return; opt=opt||{};
  if(F.items.length>=(F.cap||40)) F.items.shift();
  /* v78: an effect that lands on a boss or enemy is dimmed and kept smaller than the body, so the target always stays visible */
  let dim=1; if(!opt.flat&&G&&G.enemies&&G.state==='play'&&!(G._vfx&&!kind.startsWith('st_'))){ for(const e of G.enemies){ if(e.dead||e.burrow) continue; const r=(e.rad||0.6)+0.7, dx=x-e.x, dz=z-e.z; if(dx*dx+dz*dz>r*r) continue;
      const boss=e.cls==='boss', Hb=boss?((BOSSES[e.kind]||{}).h||5)*(e.bossScale||1):(SPR_H[e.cls]||2.2); dim=Math.min(dim,boss?0.38:0.55); size=Math.min(size,Hb*(boss?0.42:0.6)); } }
  F.items.push({x,y,z,dim,s0:size,t:0,life,col:col||0xFFFFFF,rot:opt.rot!==undefined?opt.rot:rand(0,6.3),spin:opt.spin||0,grow:opt.grow!==undefined?opt.grow:1.6,flat:!!opt.flat,vy:opt.vy||0,sy:opt.sy||1}); }
function fxUpdate(dt){
  for(const k in FX){ const F=FX[k], ms=F.mesh; let n=0;
    for(let i=F.items.length-1;i>=0;i--){ const o=F.items[i]; o.t+=dt; if(o.t>=o.life){ F.items.splice(i,1); continue; }
      const u=o.t/o.life, sc=o.s0*(1+o.grow*u), a=Math.sin((1-u)*Math.PI*0.5);
      o.rot+=o.spin*dt; o.y+=o.vy*dt;
      _p.set(o.x,o.y,o.z); _s.set(sc,sc*(o.sy||1),sc);
      if(o.flat){ _q.setFromAxisAngle(_fxax2,-Math.PI/2); _fxq.setFromAxisAngle(_fxax3,o.rot); _q.multiply(_fxq); }
      else { _q.copy(camBill); _fxq.setFromAxisAngle(_fxax,o.rot); _q.multiply(_fxq); }
      _m4.compose(_p,_q,_s); ms.setMatrixAt(n,_m4);
      _fxcol.setHex(o.col).multiplyScalar((0.35+0.65*a)*(o.dim||1)); ms.setColorAt(n,_fxcol); n++; }
    ms.count=n; ms.visible=n>0; if(n){ ms.instanceMatrix.needsUpdate=true; if(ms.instanceColor) ms.instanceColor.needsUpdate=true; } }
}

/* ================================================================ battle cards
   Between waves the player picks one of three cards. Every card is a real trade-off,
   so each run of the same stage plays differently. */
const SKY2=[
  {id:'meteor', name:'Meteor Rain',       el:'fire',  col:0xFF7A2A, cost:120, up:[90,150],
   desc:'Burning meteors hammer the field and set it alight', n:[14,20,28], dmg:[26,34,44], r:[9.5,11,12.5], burn:true},
  {id:'glacier',name:'Glacier Fall',      el:'ice',   col:0x9FE6FF, cost:150, up:[110,180],
   desc:'Ice spears plunge down and freeze everything they touch', n:[10,14,18], dmg:[22,29,38], r:[9,10.5,12], freeze:true},
  {id:'thunder',name:'Thunder Judgment',  el:'bolt',  col:0xFFF27A, cost:180, up:[130,210],
   desc:'Bolts strike the strongest foes first and chain outward', n:[9,13,17], dmg:[30,40,52], r:[10,11.5,13], chain:true, seek:true},
  {id:'moonbeam',name:'Spirit Moonbeam',  el:'spirit',col:0xBFF0C8, cost:200, up:[150,240],
   desc:'Moonlight columns that wound foes and mend your squad and walls', n:[11,15,19], dmg:[20,27,35], r:[10,11.5,13], heal:true},
  {id:'cataclysm',name:"Heaven's Cataclysm",el:'light',col:0xFFD98A, cost:260, up:[190,300],
   desc:'One colossal pillar of light, then a ring that hurls foes back', n:[1,1,1], dmg:[150,210,290], r:[7.5,9,10.5], pillar:true, knock:9}];
const sky2Def=()=>SKY2.find(k=>k.id===SAVE.sky2);
const sky2Lv=()=>Math.max(1,Math.min(3,(SAVE.sky2Lv&&SAVE.sky2Lv[SAVE.sky2])||1));
const hasSky=()=>!!(G&&G.state==='play'&&SAVE.sky2&&sky2Def());
const sky2Max=()=>Math.round(ultMax()*1.7);
const sky2Ready=()=>hasSky()&&(G.sky2Cd||0)<=0&&G.hero.alive;
function castSky(){ G._vfx=true; G._gb=3; try{ castSky0(); } finally{ G._vfx=false; G._gb=0; } }
function castSky0(){
  if(!sky2Ready()) return; const h=G.hero, HD=G.heroDef, S=sky2Def(), L=sky2Lv()-1; G.sky2Cd=sky2Max();
  const R0=MOD('ultR')*S.r[L], col=S.col; specialCam(col,!!S.pillar||sky2Lv()>=3); skyCastFx(S,h.x,h.z,R0);
  const base=MOD('ultDmg')*MOD('heroDmg')*HD.dmg*S.dmg[L]*(1+0.5*G.si)*(1+0.12*PK('hero'))*(1+0.1*LV('m_hero'));
  G.skyFall=G.skyFall||[];
  const cx=h.x, cz=h.z, n=S.n[L];
  if(S.pillar){
    G.skyFall.push({x:cx,z:cz,t:0,col,dmg:base,kind:S.id,R:R0,big:true,knock:S.knock,done:false});
  } else {
    const picked=[];
    if(S.seek){ eachEnemyNear(cx,cz,R0,e=>picked.push(e)); picked.sort((a,b)=>b.hp-a.hp); }
    for(let i=0;i<n;i++){ let x,z;
      const tgt=picked[i];
      if(tgt){ x=tgt.x; z=tgt.z; } else { const a=Math.random()*6.283, r=R0*Math.sqrt(Math.random()); x=cx+Math.sin(a)*r; z=cz+Math.cos(a)*r; }
      G.skyFall.push({x,z,t:-i*0.06,col,dmg:base/n*2.4,kind:S.id,R:3.2,freeze:S.freeze,burn:S.burn,chain:S.chain,heal:S.heal,done:false}); } }
  G.camPunch=S.pillar?0.3:0.2; G.shake=S.pillar?1.4:1.0; G.hitStop=S.pillar?0.14:0.08;
  popText(h.x,3.6,h.z,S.name.toUpperCase(),'crit'); toast(S.name+(sky2Lv()>1?' Lv'+sky2Lv():'')+'!',1.5); sfx(S.pillar?'boss':'slam');
}
function updateSky(dt){
  if(!G.skyFall||!G.skyFall.length) return; G._vfx=true; G._gb=3; try{ updateSky0(dt); } finally{ G._vfx=false; G._gb=0; } }
function updateSky0(dt){
  for(const b of G.skyFall){ if(b.done) continue; b.t+=dt;
    if(b.t<0) continue;
    const fallT=b.big?0.75:0.45;
    if(b.t<fallT){ skyFallFx(b,fallT); continue; }
    b.done=true;
    const R=b.R||3.2;
    skyImpactFx(b,R);
    eachEnemyNear(b.x,b.z,R+2,e=>{ const d=Math.hypot(e.x-b.x,e.z-b.z); if(d>R+e.rad) return;
      hitEnemy(e,b.dmg*(1-0.35*Math.min(1,d/R)),G.hero,b.kind==='meteor'?'fire':b.kind==='glacier'?'ice':b.kind==='thunder'?'bolt':null,1);
      if(e.cls!=='boss'){ e.stunT=Math.max(e.stunT||0,b.big?2.2:0.9); }
      if(b.freeze){ if(e.cls!=='boss') e.freezeT=Math.max(e.freezeT||0,2.2); e.slowT=Math.max(e.slowT||0,4); e.slowF=Math.max(e.slowF||0,0.55); }
      if(b.burn){ e.burnT=4; e.burnDps=Math.max(e.burnDps||0,b.dmg*0.08); }
      if(b.knock&&e.cls!=='boss'){ const k=Math.max(0.01,d); e.x+=(e.x-b.x)/k*b.knock; e.z+=(e.z-b.z)/k*b.knock; }
      if(b.chain){ const o=nearestEnemy(e.x,e.z,7,e); if(o){ hitEnemy(o,b.dmg*0.5,G.hero,'bolt',1);
        for(let q=0;q<5;q++) spawnParticles(lerp(e.x,o.x,q/4),1.3,lerp(e.z,o.z,q/4),1,b.col,0.8,0.2,0.9,0); } } });
    if(b.heal){ for(const u of G.units) if(Math.hypot(u.x-b.x,u.z-b.z)<R+2) u.hp=Math.min(u.max,u.hp+u.max*0.12);
      for(const k in G.fences){ const f=G.fences[k]; if(f.built&&f.hp<f.max) f.hp=Math.min(f.max,f.hp+f.max*0.05); } }
  }
  if(G.skyFall.every(b=>b.done)) G.skyFall=null;
}
const ETOW={
  arcane:{name:'Arcane Pagoda', col:0xB98CFF, cost:90,  range:8.5, cd:1.6, dmg:42, splash:2.8, desc:'Magic orbs that blast a whole group'},
  frost: {name:'Frost Spire',   col:0x9FE6FF, cost:80,  range:7.5, cd:1.1, dmg:18, slow:0.55,   desc:'Ice shards that slow, and sometimes freeze'},
  thunder:{name:'Thunder Totem',col:0xFFE45A, cost:110, range:9.5, cd:1.5, dmg:30, chain:4,     desc:'Lightning that jumps between foes'}};
const etCost=(k,lv)=>Math.round(ETOW[k].cost*(1+0.12*G.si)*(lv?0.9*lv:1));
let _etTex={};
function etTex(k){ if(_etTex[k]) return _etTex[k]; const src=ART['et_'+k]; if(!src) return null; const t=new T.TextureLoader().load(src); _etTex[k]=t; return t; }
function placeETower(k){
  const h=G.hero, D=ETOW[k], cost=etCost(k,0);
  if(!h.alive){ toast('Your hero must be alive to build',1.4); return; }
  if(G.stack<cost){ toast('Carry '+cost+' gold to build this',1.6); return; }
  if(Math.hypot(h.x-KEEP.x,h.z-KEEP.z)<4.5){ toast('Too close to the castle',1.4); return; }
  if((G.etowers||[]).some(t=>Math.hypot(t.x-h.x,t.z-h.z)<2.6)){ toast('Too close to another tower',1.4); return; }
  if(G.pads.some(p=>Math.hypot(p.x-h.x,p.z-h.z)<2.2)){ toast('Step off the build pad first',1.4); return; }
  G.stack-=cost;
  const tex=etTex(k), W=3.6, H=5.1;
  const g=new T.Group(); g.position.set(h.x,0,h.z);
  if(tex){ const geo=new T.PlaneGeometry(W,H); geo.translate(0,H/2,0);
    const m=new T.Mesh(geo,new T.MeshBasicMaterial({map:tex,transparent:true,alphaTest:0.4,side:T.DoubleSide})); m.quaternion.copy(camBill); g.add(m); g.userData.spr=m; }
  if(hasBase('et_'+k)) useBase(g,'et_'+k,[g.userData.spr],md=>{ g.userData.spr=null; g.userData.top=md.userData.P.top?md.userData.P.top.position.y:4.6; const t=(G.etowers||[]).find(q=>q.g===g); if(t) etPips(t); });
  { const rr=new T.Mesh(new T.RingGeometry(D.range-0.12,D.range,64),new T.MeshBasicMaterial({color:D.col,transparent:true,opacity:0.16,side:T.DoubleSide,depthWrite:false}));
    rr.rotation.x=-Math.PI/2; rr.position.y=0.06; g.add(rr); g.userData.rangeRing=rr; }
  const ring=new T.Mesh(new T.RingGeometry(1.4,1.75,28),new T.MeshBasicMaterial({color:D.col,transparent:true,opacity:0.35,side:T.DoubleSide,depthWrite:false}));
  ring.rotation.x=-Math.PI/2; ring.position.y=0.05; g.add(ring);
  scene.add(g);
  const t={k,x:h.x,z:h.z,lv:1,cd:0.5,g,hp:300*(1+0.1*G.si),max:300*(1+0.1*G.si),flash:0};
  (G.etowers=G.etowers||[]).push(t); etPips(t);
  spawnParticles(t.x,1.5,t.z,24,D.col,6,0.7,1.3,-5); fx('fx_glow',t.x,1.8,t.z,4,0.5,D.col,{grow:1.2}); sfx('build');
  toast(D.name+' built',1.4); closeETowers(); }
function etPips(t){ if(t.pips) t.g.remove(t.pips); const p=new T.Group();
  for(let i=0;i<t.lv;i++){ const c=new T.Mesh(new T.CircleGeometry(0.11,10),new T.MeshBasicMaterial({color:ETOW[t.k].col,side:T.DoubleSide})); c.quaternion.copy(camBill); c.position.set((i-(t.lv-1)/2)*0.34,t.g.userData.top?t.g.userData.top+1.35:5.45,0); p.add(c); }
  t.g.add(p); t.pips=p; t.g.scale.setScalar(1+0.12*(t.lv-1)); const rr=t.g.userData.rangeRing; if(rr) rr.scale.setScalar((1+0.08*(t.lv-1))/(1+0.12*(t.lv-1))); }
function upgradeETower(i){ const t=G.etowers[i]; if(!t||t.lv>=3) return; const c=etCost(t.k,t.lv);
  if(G.stack<c){ toast('Carry '+c+' gold to upgrade',1.5); return; }
  G.stack-=c; t.lv++; t.max*=1.3; t.hp=t.max; etPips(t);
  spawnParticles(t.x,2,t.z,20,ETOW[t.k].col,5,0.6,1.2,-5); sfx('rank'); toast(ETOW[t.k].name+' level '+t.lv,1.3); openETowers(); }
function heroAura(dt){
  const h=G.hero, HD=G.heroDef; if(!h||!h.alive||!HD) return; const el=h.vel; if(!el) return;
  const Hv=Math.max(2.3,0.7*HD.h*(HERO_UP[HD.sprite]||1)*0.92)*(PAINT_ALL?1.3:1), fwd=h.rot, wx=h.x+Math.sin(fwd)*Hv*0.16+Math.cos(fwd)*Hv*0.1, wz=h.z+Math.cos(fwd)*Hv*0.16-Math.sin(fwd)*Hv*0.1, wy=Hv*0.5;
  const boost=(h.atk||0)>0.2?1.8:1; G.auraT=(G.auraT||0)-dt*boost; if(G.auraT>0) return;
  if(el==='fire'){ G.auraT=0.06;   /* red flames bursting from the weapon hand */
    fx('st_flame'+(1+((Math.random()*3)|0)),wx+rand(-0.12,0.12)*Hv,wy+rand(-0.1,0.15)*Hv,wz,Hv*rand(0.16,0.24),0.3,0xFF4A2A,{grow:0.35,vy:1.4,rot:rand(-0.3,0.3)});
    spawnParticles(wx,wy+0.2,wz,2,Math.random()<0.5?0xFF5A1F:0xFFC24A,1.4,0.35,0.9,2.2); }
  else if(el==='ice'){ G.auraT=0.1;   /* cold blue aura wrapped around the body, frost motes orbiting */
    fx('fx_glow',h.x,Hv*0.45,h.z,Hv*0.95,0.3,0x2E7FC8,{grow:0.1}); if(Math.random()<0.4) fx('fx_glow',h.x,0.12,h.z,Hv*0.9,0.4,0x3A9AE8,{flat:true,grow:0.2});
    const a=TIME*3+Math.random()*6.283, r=Hv*0.24;
    fx('st_frost',h.x+Math.cos(a)*r,Hv*rand(0.1,0.9),h.z+Math.sin(a)*r,0.42,0.5,0x9ED8FF,{spin:2.5,vy:0.6});
    spawnParticles(h.x+Math.cos(a+1)*r,Hv*rand(0.1,0.8),h.z+Math.sin(a+1)*r,1,0x8FD8FF,0.6,0.5,0.8,0.8); }
  else if(EL_NEW.has(el)){ G.auraT=0.09; auraNew(el,h,Hv); }
  else { G.auraT=0.08;   /* yellow electricity crawling across the body */
    fx('st_shock'+(1+((Math.random()*2)|0)),h.x+rand(-0.16,0.16)*Hv,Hv*rand(0.25,0.8),h.z+rand(-0.1,0.1),Hv*rand(0.3,0.42),0.1,0xFFC81E,{rot:rand(-0.6,0.6)});
    if(Math.random()<0.45) fx('fx_bolt',h.x+rand(-0.12,0.12)*Hv,Hv*rand(0.3,0.7),h.z,Hv*rand(0.35,0.5),0.08,0xFFC020,{rot:rand(-1.2,1.2),grow:0.1});
    if(Math.random()<0.4){ const y0=Hv*rand(0.2,0.85); for(let q=0;q<4;q++) spawnParticles(h.x+rand(-0.25,0.25)*Hv,y0+rand(-0.15,0.15)*Hv,h.z,1,0xFFF27A,0.4,0.12,0.7,0); } }
  const a=G.ally; if(a&&a.vel&&Math.random()<0.5){ const Ha=5.4*(DIV_UP[a.sprite]||1)*0.85;
    fx(a.vel==='fire'?'st_flame1':a.vel==='ice'?'st_frost':'st_shock1',a.x+rand(-0.2,0.2)*Ha,Ha*rand(0.3,0.8),a.z,Ha*0.2,0.25,a.vel==='fire'?0xFF4A2A:a.vel==='ice'?0x9ED8FF:0xFFE24A,{vy:0.8}); }
}
/* ---------------------------------------------------------------- day and night
   Every stage turns through dawn, day, dusk and night. At night the land darkens, the castle and
   gates glow, fireflies drift, and defeated foes drop 20% more gold. */
const TOD_LEN=210, TOD_START={dawn:0.0,day:0.2,dusk:0.48,night:0.68};
function todState(t){ const u=((t%1)+1)%1;
  const night=u<0.06?1-u/0.06*1:u<0.5?0:u<0.62?(u-0.5)/0.12:1; const nn=u<0.06?Math.max(0,1-u/0.06):night;
  const warm=u<0.14?Math.max(0,1-Math.abs(u-0.07)/0.07):(u>0.44&&u<0.62)?Math.max(0,1-Math.abs(u-0.53)/0.09):0;
  return {u, n:Math.max(0,Math.min(1,nn)), w:warm, name:u<0.12?'Dawn':u<0.46?'Day':u<0.62?'Dusk':'Night'}; }
const _todA=new T.Color(), _todB=new T.Color();
function updateDayNight(dt){
  if(!G.tod){ const st=G.st||STAGES[G.si]; const start=TOD_START[st.tod]!=null?TOD_START[st.tod]:[0.2,0.48,0.68,0.0][G.si%4];
    G.tod={t:start, sky:scene.background.getHex(), sun:sun.intensity, hemi:hemi.intensity, sc:sun.color.getHex(), hc:hemi.color.getHex(), k:0, lastName:null, glows:[]};
    let el=$('todfx'); if(!el){ el=document.createElement('div'); el.id='todfx'; el.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:6;mix-blend-mode:multiply;opacity:0;transition:opacity .4s;background:radial-gradient(ellipse at 50% 42%, #9AA8D8 0%, #4A5490 70%, #2A3060 100%)'; document.body.appendChild(el); }
    let el2=$('todwarm'); if(!el2){ el2=document.createElement('div'); el2.id='todwarm'; el2.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:6;mix-blend-mode:soft-light;opacity:0;transition:opacity .4s;background:linear-gradient(180deg,#FF9A5A,#FFD6A0)'; document.body.appendChild(el2); }
    /* lantern glows: castle windows and every gate */
    const gm=new T.SpriteMaterial({map:tex('fx_glow'),color:0xFFB45A,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:0});
    const spots=[[KEEP.x,3.2,KEEP.z+1.2,6],[KEEP.x-1.6,1.6,KEEP.z+1.6,3],[KEEP.x+1.6,1.6,KEEP.z+1.6,3]];
    if(LAYOUT&&LAYOUT.fences) for(const k in LAYOUT.fences){ const f=LAYOUT.fences[k], m=f[(f.length/2)|0]; spots.push([m[0],1.8,m[1],4]); }
    for(const [x,y,z,sz] of spots){ const sp=new T.Sprite(gm); sp.position.set(x,y,z); sp.scale.set(sz,sz,1); sp.renderOrder=7; env.add(sp); G.tod.glows.push(sp); }
    G.tod.gm=gm; }
  const D=G.tod; D.t+=dt/TOD_LEN; D.k-=dt; if(D.k>0) return; D.k=0.2;
  const S=todState(D.t), n=S.n, w=S.w;
  sun.intensity=D.sun*(1-0.48*n)*(1+0.08*w); hemi.intensity=D.hemi*(1-0.28*n);
  _todA.setHex(D.sc).lerp(_todB.setHex(0xFF9A5A),w*0.8).lerp(_todB.setHex(0x9AB0FF),n); sun.color.copy(_todA);
  _todA.setHex(D.hc).lerp(_todB.setHex(0x5A6CA8),n); hemi.color.copy(_todA);
  _todA.setHex(D.sky).lerp(_todB.setHex(0xF2A878),w*0.45).lerp(_todB.setHex(0x26305A),n*0.7); scene.background.copy(_todA); scene.fog.color.copy(_todA);
  const inHud=G.state==='play'; $('todfx').style.opacity=String(inHud?n*0.3:0); $('todwarm').style.opacity=String(inHud?w*0.38:0);
  D.gm.opacity=Math.min(1,n*1.1+w*0.3);
  if(n>0.5&&Math.random()<0.9){ const h=G.hero; for(let q=0;q<2;q++) spawnParticles(h.x+rand(-14,14),rand(0.6,2.2),h.z+rand(-10,8),1,0xE8FF8A,0.3,1.6,0.7,0.6); }
  if(S.name!==D.lastName){ if(D.lastName) toast(S.name==='Night'?'Night falls · foes drop 20% more gold':S.name==='Dawn'?'Dawn breaks':S.name==='Dusk'?'Dusk settles over the keep':'The sun is high',1.8); D.lastName=S.name; }
}
function updateStatusFx(dt){
  let budget=Math.max(28,Math.round(48*QL));   /* element status effects are never trimmed away */
  for(const e of G.enemies){ if(e.dead||e.burrow||budget<=0) continue;
    if(e.shockT>0) e.shockT-=dt;
    if(e.vF>0) e.vF-=dt; if(e.vB>0) e.vB-=dt; if(e.vI>0) e.vI-=dt;
    const burn=e.burnT>0||e.vF>0, frz=e.freezeT>0||e.vI>0, slow=!frz&&e.slowT>0.05, shk=e.shockT>0||e.vB>0; if(!(burn||frz||slow||shk)) continue;
    e.stFx=(e.stFx||0)-dt; if(e.stFx>0) continue; budget--;
    const H=e.cls==='boss'?((BOSSES[e.kind]||{}).h||5):(SPR_H[e.cls]||2.2), j=()=>rand(-0.18,0.18)*H*0.4;
    if(shk){ fx('st_shock'+(1+((Math.random()*2)|0)),e.x+j(),H*rand(0.35,0.65),e.z+j(),H*0.4,0.11,0xC8C8C8,{grow:1.04,rot:rand(-0.5,0.5)}); e.stFx=0.1; continue; }
    if(frz){ fx('st_ice',e.x,H*0.2,e.z,H*0.44,0.26,0x7C8A92,{rot:0}); if(Math.random()<0.5) fx('st_frost',e.x+j(),H*rand(0.4,0.9),e.z+j(),0.6,0.4,0xB0C0C8,{spin:2}); e.stFx=0.24; continue; }
    if(burn){ const sd=Math.random()<0.5?-1:1, off=H*rand(0.22,0.34); fx('st_flame'+(1+((Math.random()*3)|0)),e.x+RIGHT.x*sd*off,H*rand(0.08,0.35),e.z+RIGHT.z*sd*off,H*0.24,0.32,0xB09888,{grow:0.9,rot:rand(-0.3,0.3),vy:H*0.6}); e.stFx=0.16; continue; }
    if(slow){ const a=TIME*4+e.seed; fx('st_frost',e.x+Math.cos(a)*0.55,H*0.85,e.z+Math.sin(a)*0.55,0.7,0.42,0x9AA6AA,{spin:2.5}); e.stFx=0.34; } } }
function updateETowers(dt){
  if(!G.etowers) return;
  etShotsTick(dt);
  for(let i=G.etowers.length-1;i>=0;i--){ const t=G.etowers[i], D=ETOW[t.k];
    if(t.hp<=0){ scene.remove(t.g); G.etowers.splice(i,1); spawnParticles(t.x,1.5,t.z,26,0x8A7A6A,6,0.7,1.4,-8); toast(D.name+' destroyed',1.4); continue; }
    const S=t.g.scale.x, top=(t.g.userData.top||4.3)*S, spr=t.g.userData.spr; t.kick=Math.max(0,(t.kick||0)-dt*3.2); if(t.g.userData.model3d) t.g.userData.model3d.userData.kick=t.kick;
    if(spr){ const k=t.kick, sy=1+Math.sin(TIME*2.4+i)*0.018-(k>0.6?(k-0.6)*0.25:0)+(k<=0.6?k*0.1:0); spr.scale.set(2-sy,sy,1); }
    if((t.glowT=(t.glowT||0)-dt)<=0){ t.glowT=0.32; fx('fx_glow',t.x,top,t.z,1.3*S,0.45,D.col,{grow:0.6}); if(Math.random()<0.5) spawnParticles(t.x+rand(-0.6,0.6),top*0.6,t.z+rand(-0.4,0.4),1,D.col,0.5,0.8,1,1.6); }
    t.cd-=dt; if(t.cd>0) continue;
    const tg=nearestEnemy(t.x,t.z,D.range*(1+0.08*(t.lv-1))); if(!tg) continue;
    t.cd=D.cd*Math.pow(0.88,t.lv-1); t.kick=1;
    const dmg=D.dmg*(1+0.22*G.si)*(1+0.6*(t.lv-1))*MOD('towerDmg');
    fx('fx_glow',t.x,top,t.z,3*S,0.3,D.col,{grow:1.5}); spawnParticles(t.x,top,t.z,10,D.col,4,0.4,1.2,0);
    if(t.k==='thunder'){   /* lightning is instant: a jagged bolt from the totem to the target, then it jumps */
      etBolt(t.x,top,t.z,tg.x,tg.cls==='boss'?2.2:1.0,tg.z,D.col); let from=tg, hit=[tg]; hitEnemy(tg,dmg,null,'bolt',1); fx('fx_bolt',tg.x,1.6,tg.z,2.8,0.3,D.col,{grow:1.2}); sfx('zap');
      for(let c=0;c<D.chain+t.lv-1;c++){ const o=nearestEnemy(from.x,from.z,6,from); if(!o||hit.includes(o)) break; hit.push(o); hitEnemy(o,dmg*0.7,null,'bolt',1); etBolt(from.x,1.2,from.z,o.x,1.2,o.z,D.col); from=o; } }
    else { const d=Math.hypot(tg.x-t.x,tg.z-t.z); (G.etShots=G.etShots||[]).push({k:t.k,lv:t.lv,sx:t.x,sy:top,sz:t.z,tg,tx:tg.x,tz:tg.z,t:0,dur:Math.max(0.25,d/(t.k==='frost'?20:13)),dmg,col:D.col}); sfx(t.k==='frost'?'ice':'magic'); }
  } }
function etBolt(x0,y0,z0,x1,y1,z1,col){ const n=7; let px=x0,py=y0,pz=z0;
  for(let q=1;q<=n;q++){ const u=q/n, j=q<n?0.45:0, x=lerp(x0,x1,u)+rand(-j,j), y=lerp(y0,y1,u)+rand(-j,j)*0.6, z=lerp(z0,z1,u)+rand(-j,j);
    fx('fx_bolt',(px+x)/2,(py+y)/2,(pz+z)/2,Math.hypot(x-px,y-py,z-pz)*1.4+0.4,0.16,col,{rot:Math.atan2(x-px,y-py),grow:0.2}); px=x; py=y; pz=z; } }
function etShotsTick(dt){ const L=G.etShots; if(!L||!L.length) return;
  for(const s of L){ s.t+=dt; if(s.tg&&!s.tg.dead){ s.tx=s.tg.x; s.tz=s.tg.z; } const u=Math.min(1,s.t/s.dur), x=lerp(s.sx,s.tx,u), z=lerp(s.sz,s.tz,u), y=lerp(s.sy,1.1,u)+Math.sin(u*Math.PI)*(s.k==='frost'?0.6:1.6);
    fx(s.k==='frost'?'fx_ice':'fx_glow',x,y,z,s.k==='frost'?1.1:1.5,0.12,s.col,{grow:0.3}); spawnParticles(x,y,z,1,s.col,0.6,0.3,1,0);
    if(u<1) continue; s.done=true; const D=ETOW[s.k];
    if(s.k==='arcane'){ fx('fx_glow',s.tx,1.2,s.tz,D.splash*1.8,0.45,D.col,{grow:1.4}); fx('fx_splash',s.tx,0.3,s.tz,D.splash*1.6,0.4,D.col,{flat:true,grow:1.3}); spawnParticles(s.tx,1,s.tz,18,D.col,5,0.5,1.3,-4);
      eachEnemyNear(s.tx,s.tz,D.splash+1,e=>{ if(Math.hypot(e.x-s.tx,e.z-s.tz)<D.splash+e.rad) hitEnemy(e,s.dmg,null,null,1); }); }
    else { const tg=s.tg; fx('fx_ice',s.tx,1.2,s.tz,2.8,0.4,D.col,{grow:1.2}); spawnParticles(s.tx,1,s.tz,10,0xDFF8FF,4,0.4,1.1,-6);
      if(tg&&!tg.dead){ hitEnemy(tg,s.dmg,null,'ice',1); tg.slowT=Math.max(tg.slowT||0,2.5); tg.slowF=Math.max(tg.slowF||0,D.slow); if(tg.cls!=='boss'&&Math.random()<0.15+0.05*s.lv) tg.freezeT=Math.max(tg.freezeT||0,1.6); } } }
  G.etShots=L.filter(s=>!s.done); }
function cannonFire(tw,tg){ const g=tw.obj, gun=g&&g.userData.gun; if(!gun) { fx('fx_glow',tw.x,3.2,tw.z,2,0.15,0xFFD27A,{grow:1.5}); spawnParticles(tw.x,3.2,tw.z,10,0x9A9A9A,1.6,0.9,1.4,1.5); return null; }
  gun.userData.aim=Math.atan2(tg.x-tw.x,tg.z-tw.z); gun.rotation.y=gun.userData.aim; gun.userData.recoil=1;
  gun.updateWorldMatrix(true,true); const p=new T.Vector3(); gun.userData.muzzle.getWorldPosition(p);
  const dx=Math.sin(gun.rotation.y), dz=Math.cos(gun.rotation.y);
  fx('fx_glow',p.x,p.y,p.z,2.6,0.16,0xFFE08A,{grow:1.8}); fx('fx_fire',p.x+dx*0.4,p.y,p.z+dz*0.4,1.8,0.2,0xFF8A2A,{grow:1.4});
  for(let q=0;q<9;q++) spawnParticles(p.x+dx*rand(0.2,0.9),p.y+rand(-0.1,0.2),p.z+dz*rand(0.2,0.9),1,q%3?0xA8A8A8:0x6E6E6E,1.3,rand(0.7,1.2),1.6,1.4);
  spawnParticles(p.x,p.y,p.z,6,0xFFC24A,5,0.25,0.8,-4); G.shake=Math.max(G.shake,0.07); return {x:p.x,y:p.y,z:p.z}; }
function cannonAnim(tw,dt){ const g=tw.obj, gun=g&&g.userData.gun; if(!gun) return; const u=gun.userData, a=tw.archers[0];
  if(a&&a.target&&!a.target.dead) u.aim=Math.atan2(a.target.x-tw.x,a.target.z-tw.z);
  if(u.aim!=null) gun.rotation.y=lerpAngle(gun.rotation.y,u.aim,1-Math.exp(-dt*6));
  u.recoil=Math.max(0,(u.recoil||0)-dt*2.8); const r=u.recoil*u.recoil;
  gun.position.x=-Math.sin(gun.rotation.y)*r*0.42; gun.position.z=-Math.cos(gun.rotation.y)*r*0.42; gun.rotation.x=-r*0.22; }
function openETowers(){
  G.cardOpen=true; $('cardPick').classList.add('show');
  $('cardPick').querySelector('h3').textContent='Elemental towers';
  $('cardPick').querySelector('p').textContent='Built where your hero stands, paid with carried gold ('+G.stack+')';
  const buy=Object.entries(ETOW).map(([k,D])=>{ const c=etCost(k,0);
    return `<button class="battlecard${G.stack>=c?'':' lockedcard'}" data-etbuy="${k}">${ART['et_'+k]?`<img class="loadico" style="width:54px;height:54px;border:0" src="${ART['et_'+k]}" alt="">`:''}<b>${D.name}</b><span class="good">${D.desc}</span><span class="bad">Build here · ${c} gold</span></button>`; }).join('');
  const own=(G.etowers||[]).map((t,i)=>{ const D=ETOW[t.k], c=t.lv<3?etCost(t.k,t.lv):0;
    return `<button class="battlecard loadpick${t.lv>=3||G.stack<c?' lockedcard':''}" data-etup="${i}"><b>${D.name} · Lv ${t.lv}</b><span class="good">${Math.round(100*t.hp/t.max)}% health</span><span class="bad">${t.lv>=3?'Max level':'Upgrade · '+c+' gold'}</span></button>`; }).join('');
  $('cardRow').innerHTML=`<div class="loadsec"><h4>Build</h4><div class="loadrow">${buy}</div></div>`+
    (own?`<div class="loadsec"><h4>Your towers</h4><div class="loadrow">${own}</div></div>`:'')+
    `<button class="btn loadgo" data-etclose="1">Back to battle</button>`; }
function closeETowers(){ $('cardPick').classList.remove('show'); G.cardOpen=false; }
/* ---------------- mid-match events */
const MERCH=[
  {id:'repair', name:'Castle Repair',  desc:'Restore 35% castle health', cost:1.0, act:()=>{ G.keepHp=Math.min(G.keepMax,G.keepHp+G.keepMax*0.35); }},
  {id:'charge', name:'Spirit Tea',     desc:'Both specials ready now',   cost:1.2, act:()=>{ G.ultCd=0; G.sky2Cd=0; }},
  {id:'drums',  name:'War Drums',      desc:'Towers +40% damage, 45s',   cost:0.9, act:()=>{ G.mods.towerDmg=(G.mods.towerDmg||1)*1.4; G.tempBuffs=(G.tempBuffs||[]); G.tempBuffs.push({k:'towerDmg',m:1.4,t:45}); }},
  {id:'mercs',  name:'Mercenaries',    desc:'Three samurai join you',    cost:1.1, act:()=>{ for(let i=0;i<3;i++) spawnUnit('samurai',G.hero.x+rand(-1.5,1.5),G.hero.z+rand(-1.5,1.5)); }},
  {id:'charm',  name:'Lucky Charm',    desc:'Coins worth double, 60s',   cost:0.8, act:()=>{ G.mods.coin=(G.mods.coin||1)*2; G.tempBuffs=(G.tempBuffs||[]); G.tempBuffs.push({k:'coin',m:2,t:60}); }}];
const merchCost=o=>Math.round((40+8*G.si)*o.cost);
function openMerchant(){
  const pick=[...MERCH].sort(()=>Math.random()-0.5).slice(0,3); G.merchPick=pick;
  G.cardOpen=true; $('cardPick').classList.add('show');
  $('cardPick').querySelector('h3').textContent='A wandering merchant appears';
  $('cardPick').querySelector('p').textContent='Pay with the gold you carry ('+G.stack+'). One purchase only.';
  $('cardRow').innerHTML=(ART.merchant?`<img src="${ART.merchant}" alt="" style="width:110px;height:110px;object-fit:contain;margin:0 auto;display:block">`:'')+
    `<div class="loadrow">${pick.map((o,i)=>{ const c=merchCost(o); return `<button class="battlecard${G.stack>=c?'':' lockedcard'}" data-merch="${i}"><b>${o.name}</b><span class="good">${o.desc}</span><span class="bad">${c} gold</span></button>`; }).join('')}</div>`+
    `<button class="btn loadgo" data-merchno="1">No thanks</button>`; }
function triggerEvent(){
  const opts=['treasure','merchant']; if(G.si>=5) opts.push('landslide');
  const ev=opts[(Math.random()*opts.length)|0];
  if(ev==='treasure'){ const e=spawnEnemy('etreasure',(Math.random()*LAYOUT.lanes.length)|0); if(e){ e.noMut=true; const a=Math.random()*6.283; e.x=KEEP.x+Math.sin(a)*30; e.z=KEEP.z+Math.cos(a)*30; e.max=e.hp=e.hp*(1+0.25*G.si); }
    toast('A treasure oni is fleeing with gold. Catch it!',2.4); sfx('wave'); }
  else if(ev==='merchant'){ sfx('rank'); setTimeout(openMerchant,300); }
  else { const a=Math.random()*6.283, n=6+Math.floor(G.si/6);
    for(let i=0;i<n;i++){ const e=spawnEnemy(G.si>=10&&i%3===0?'espear':'bandit',0); if(e){ e.direct=true; e.x=KEEP.x+Math.sin(a)*34+rand(-2,2); e.z=KEEP.z+Math.cos(a)*34+rand(-2,2); } }
    G.shake=Math.max(G.shake,0.6); sfx('slam'); toast('A landslide opened a new path!',2.4); }
}
function updateEvents(dt){
  if(G.tempBuffs){ for(const b of G.tempBuffs){ b.t-=dt; if(b.t<=0&&!b.done){ b.done=true; G.mods[b.k]/=b.m; } } G.tempBuffs=G.tempBuffs.filter(b=>!b.done); }
  if(G.si<2||G.waveIdx<1||G.cardOpen||(G.waves&&G.waveIdx>=G.waves.length)) return;
  G.evT=(G.evT==null?50:G.evT)-dt;
  if(G.evT<=0){ G.evT=rand(60,85); triggerEvent(); } }
/* ---------- CINE: named moments, each a finite pose ladder (zoom, slow-motion) that holds its final pose */
function ladder(P,t){ if(t<=P[0][0]) return P[0][1]; for(let i=1;i<P.length;i++){ if(t<=P[i][0]){ const a=P[i-1], b=P[i], u=(t-a[0])/Math.max(1e-6,b[0]-a[0]); const e=u<0.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2; return a[1]+(b[1]-a[1])*e; } } return P[P.length-1][1]; }
function cineStart(o){ G.cine=Object.assign({t:0,t0:performance.now(),dur:1,zoom:[[0,1],[1,1]],slow:[[0,1],[1,1]]},o); }
function cineTick(dt){ const c=G&&G.cine; if(!c) return; c.t=(performance.now()-c.t0)/1000;
  if(c.follow&&!c.follow.dead){ c.tx=c.follow.x; c.tz=c.follow.z; }
  if(c.t>=c.dur){ G.cine=null; if(c.onEnd) c.onEnd(); } }
const cineZoom=()=>G&&G.cine?ladder(G.cine.zoom,G.cine.t):1;
const cineSlow=()=>G&&G.cine?ladder(G.cine.slow,G.cine.t):1;
function cineLayer(){ let el=document.getElementById('cine'); if(!el){ el=document.createElement('div'); el.id='cine'; document.body.appendChild(el); } return el; }
function anim(el,frames,opt){ try{ return el.animate(frames,Object.assign({fill:'both',easing:'cubic-bezier(.2,.8,.2,1)'},opt)); }catch(e){ return null; } }

/* ---------- 1. boss entrance cinematic: letterbox, punch-in, brushed name, epithet trail, punch-out */
function bossCine(e){
  if(!G||G.state!=='play'||(G.seenBoss||(G.seenBoss={}))[e.kind]) return; G.seenBoss[e.kind]=true;
  const D=BOSSES[e.kind]||{}, full=D.name||e.kind, cut=full.indexOf(','), name=cut>0?full.slice(0,cut):full, epi=cut>0?full.slice(cut+1).trim():(D.super?'a god descends':'the stage boss');
  const sup=!!D.super, DUR=sup?3.4:2.9;
  cineStart({kind:'boss',dur:DUR,freeze:true,tx:e.x,tz:e.z,follow:e,
    zoom:[[0,1],[0.45,sup?0.5:0.58],[DUR-0.55,sup?0.47:0.55],[DUR,1]],
    onEnd:()=>{ const el=document.getElementById('cine'); if(el) el.innerHTML=''; document.body.classList.remove('cinema'); }});
  document.body.classList.add('cinema');
  const L=cineLayer(); L.className='show';
  const letters=t=>[...t].map((ch,i)=>`<span style="--i:${i}">${ch===' '?'&nbsp;':ch}</span>`).join('');
  L.innerHTML=`<div class="cbar top"></div><div class="cbar bot"></div>
    <div class="ctitle${sup?' god':''}"><div class="ckick">${sup?'LEGENDARY GOD':'BOSS'}</div>
      <div class="cname">${letters(name)}</div>
      <svg class="cbrush" viewBox="0 0 600 40" preserveAspectRatio="none"><path d="M8 26 C 140 6, 300 34, 440 16 S 590 22, 594 18" /></svg>
      <div class="cepi">${letters(epi)}</div></div>
    <div class="cskip">Tap to skip</div>`;
  const [top,bot]=L.querySelectorAll('.cbar'), T=DUR*1000;
  anim(top,[{transform:'translateY(-100%)'},{transform:'translateY(0)',offset:0.1},{transform:'translateY(0)',offset:0.86},{transform:'translateY(-100%)'}],{duration:T});
  anim(bot,[{transform:'translateY(100%)'},{transform:'translateY(0)',offset:0.1},{transform:'translateY(0)',offset:0.86},{transform:'translateY(100%)'}],{duration:T});
  anim(L.querySelector('.ckick'),[{opacity:0,letterSpacing:'0.6em'},{opacity:1,letterSpacing:'0.28em',offset:0.25},{opacity:1,offset:0.84},{opacity:0}],{duration:T,delay:250});
  L.querySelectorAll('.cname span').forEach((sp,i)=>anim(sp,[{opacity:0,transform:'translateY(18px) scale(1.6)',filter:'blur(6px)'},{opacity:1,transform:'none',filter:'blur(0)',offset:0.14},{opacity:1,offset:0.82},{opacity:0,transform:'translateY(-8px)'}],{duration:T-500,delay:500+i*45}));
  const path=L.querySelector('.cbrush path'); const len=640; path.style.strokeDasharray=len;
  anim(path,[{strokeDashoffset:len},{strokeDashoffset:0,offset:0.22},{strokeDashoffset:0,offset:0.84},{strokeDashoffset:-len}],{duration:T-700,delay:700});
  L.querySelectorAll('.cepi span').forEach((sp,i)=>anim(sp,[{opacity:0,transform:'translateX(-10px)'},{opacity:1,transform:'none',offset:0.12},{opacity:1,offset:0.84},{opacity:0}],{duration:T-1100,delay:1100+i*22}));
  anim(L.querySelector('.cskip'),[{opacity:0},{opacity:0.75,offset:0.3},{opacity:0.75,offset:0.85},{opacity:0}],{duration:T});
  setTimeout(()=>{ if(G&&G.cine&&G.cine.kind==='boss'){ G.shake=Math.max(G.shake,sup?1.6:1.1); sfx('boss'); spawnParticles(e.x,0.5,e.z,30,sup?0xFFE27A:0xFF6A4A,8,0.7,1.6,-6); } },1150);
  L.onclick=()=>{ if(G.cine&&G.cine.kind==='boss'){ G.cine.t0=Math.min(G.cine.t0,performance.now()-(G.cine.dur-0.45)*1000); L.querySelectorAll('*').forEach(n=>n.getAnimations&&n.getAnimations().forEach(a=>{ try{ a.currentTime=Math.max(a.currentTime||0,(a.effect.getTiming().duration||0)*0.86); }catch(err){} })); } };
}

/* ---------- 3. combat camera: punch-in and slow-motion on specials, radial impact flash */
function flashRing(col){ const L=cineLayer(); L.className='show'; const f=document.createElement('div'); f.className='cflash';
  f.style.setProperty('--c','#'+col.toString(16).padStart(6,'0')); L.appendChild(f);
  const a=anim(f,[{transform:'translate(-50%,-50%) scale(0.15)',opacity:0.95},{transform:'translate(-50%,-50%) scale(2.4)',opacity:0}],{duration:700,easing:'cubic-bezier(.1,.7,.3,1)'});
  if(a) a.onfinish=()=>f.remove(); else setTimeout(()=>f.remove(),720); }
function specialCam(col,big){ if(G.cine&&(G.cine.kind==='boss'||G.cine.kind==='finale')) return;
  const h=G.hero; cineStart({kind:'special',dur:big?1.25:0.95,tx:h.x,tz:h.z,
    zoom:[[0,1],[0.12,big?0.7:0.78],[0.55,big?0.74:0.82],[big?1.25:0.95,1]],
    slow:[[0,1],[0.08,0.32],[big?0.62:0.45,0.32],[big?1.1:0.85,1]]});
  flashRing(col); }

/* ---------- 2. finale: freeze on the last blow, then the reward reveal */
function finale(x,z){
  if(G.cine&&G.cine.kind==='finale') return;
  cineStart({kind:'finale',dur:1.7,tx:x,tz:z,zoom:[[0,1],[0.35,0.52],[1.7,0.5]],slow:[[0,0.08],[1.2,0.22],[1.7,0.22]],
    onEnd:()=>{ endStage(true); }});
  flashRing(0xFFF1C8); G.shake=Math.max(G.shake,1.3); sfx('boss'); }
function revealRewards(stars,prevBest,won){
  const box=document.getElementById('endStars'); if(!box||!won) return;
  box.innerHTML=[0,1,2].map(i=>`<span class="rstar${i<stars?' on':''}">★</span>`).join('');
  box.querySelectorAll('.rstar').forEach((st,i)=>{ const on=i<stars;
    anim(st,on?[{opacity:0,transform:'scale(3.2) rotate(-35deg)'},{opacity:1,transform:'scale(0.85) rotate(4deg)',offset:0.7},{opacity:1,transform:'scale(1) rotate(0)'}]
               :[{opacity:0},{opacity:0.35}],{duration:on?520:400,delay:350+i*380,easing:'cubic-bezier(.3,1.4,.5,1)'});
    if(on) setTimeout(()=>{ try{ sfx('rank'); }catch(e){} },350+i*380+330); });
  if(stars>prevBest){ const nb=document.createElement('div'); nb.className='newbest'; nb.textContent=prevBest?'New best!':'Stage cleared!'; box.appendChild(nb);
    anim(nb,[{opacity:0,transform:'translateX(-40px) skewX(-12deg)'},{opacity:1,transform:'none'}],{duration:500,delay:350+3*380}); }
  document.querySelectorAll('#endCoins .tot span:last-child').forEach((sp,i)=>{ const m=sp.textContent.match(/([^0-9]*)(\d[\d,]*)(.*)/); if(!m) return;
    const to=+m[2].replace(/,/g,''), pre=m[1], post=m[3], t0=performance.now()+1500+i*250, D=1100;
    const step=now=>{ const u=Math.min(1,Math.max(0,(now-t0)/D)), v=Math.round(to*(1-Math.pow(1-u,3))); sp.textContent=pre+v+post; if(u<1) requestAnimationFrame(step); };
    sp.textContent=pre+'0'+post; requestAnimationFrame(step); });
  const cards=(G.cards||[]).map(id=>{ const c=CARDS.find(c=>c.id===id||c.name===id||c===id); return c?c.name:(typeof id==='string'?id:null); }).filter(Boolean);
  if(cards.length){ let row=document.getElementById('endCardsRow'); if(!row){ row=document.createElement('div'); row.id='endCardsRow'; box.parentNode.insertBefore(row,box.nextSibling); }
    row.innerHTML=cards.map(n=>`<div class="ecard"><b>${n}</b></div>`).join('');
    row.querySelectorAll('.ecard').forEach((c,i)=>anim(c,[{opacity:0,transform:'perspective(600px) rotateY(90deg)'},{opacity:1,transform:'perspective(600px) rotateY(0)'}],{duration:450,delay:2300+i*180})); }
  else { const row=document.getElementById('endCardsRow'); if(row) row.innerHTML=''; }
}
const DIFFS=[
  {id:0, name:'Normal',    mul:1,   reward:1,   desc:'The standard fight'},
  {id:1, name:'Hard',      mul:2.6, reward:1.8, desc:'Enemies hit and survive far harder'},
  {id:2, name:'Nightmare', mul:5.5, reward:3,   desc:'Only for a fully upgraded army'}];
const CARDS=[
  {id:'siege',   name:'Siege Doctrine',  good:'Towers +60% damage',        bad:'Buildings cost 40% more',      m:{towerDmg:1.6, buildCost:1.4}},
  {id:'rapid',   name:'Rapid Volley',    good:'Towers fire 45% faster',    bad:'Tower damage -15%',            m:{towerCd:0.55, towerDmg:0.85}},
  {id:'gold',    name:'Gold Fever',      good:'Every coin is worth double',bad:'Castle -25% health',           m:{coin:2, keep:0.75}},
  {id:'miser',   name:"Miser's Ledger",  good:'Buildings cost 35% less',   bad:'Coins worth 15% less',         m:{buildCost:0.65, coin:0.85}},
  {id:'blood',   name:'Blood Rite',      good:'Hero +50% damage',          bad:'Hero -30% health',             m:{heroDmg:1.5, heroHp:0.7}},
  {id:'glass',   name:'Glass Cannon',    good:'Everything you own +30% damage', bad:'Castle -40% health',      m:{heroDmg:1.3, squadDmg:1.3, towerDmg:1.3, keep:0.6}},
  {id:'iron',    name:'Iron Discipline', good:'Squad +45% health',         bad:'Squad -15% damage',            m:{squadHp:1.45, squadDmg:0.85}},
  {id:'drums',   name:'War Drums',       good:'Squad +40% damage',         bad:'Squad -20% health',            m:{squadDmg:1.4, squadHp:0.8}},
  {id:'phalanx', name:'Phalanx',         good:'+3 squad command points',   bad:'Squad -10% damage',            m:{cp:3, squadDmg:0.9}},
  {id:'bulwark', name:'Bulwark',         good:'Fences +120% health',       bad:'Squad moves 15% slower',       m:{fenceHp:2.2, squadSpd:0.85}},
  {id:'spirit',  name:'Focused Spirit',  good:'Special recharges 40% faster', bad:'Special radius -20%',       m:{ultCd:0.6, ultR:0.8}},
  {id:'tremor',  name:'Tremor',          good:'Special radius +50%',       bad:'Special damage -15%',          m:{ultR:1.5, ultDmg:0.85}},
  {id:'vanguard',name:'Vanguard',        good:'Hero moves 35% faster',     bad:'Hero -20% health',             m:{heroSpd:1.35, heroHp:0.8}},
  {id:'bounty',  name:'Bounty Hunter',   good:'+70% gold from every kill', bad:'Enemies move 10% faster',      m:{kill:1.7, enSpd:1.1}},
  {id:'overtime',name:'Overtime',        good:'Units train 50% faster',    bad:'Units -15% health',            m:{train:0.5, squadHp:0.85}},
  {id:'exec',    name:'Executioner',     good:'+120% damage to bosses',    bad:'-20% damage to everything else',m:{bossDmg:2.2, normDmg:0.8}},
  {id:'alchemy', name:'Alchemy',         good:'Kills drop ingots far more often', bad:'Coins worth 10% less',  m:{ingot:3, coin:0.9}},
  {id:'ward',    name:'Blessed Ward',    good:'Castle +50% health',        bad:'Hero -25% damage',             m:{keep:1.5, heroDmg:0.75}},
  {id:'frenzy',  name:'Frenzy',          good:'Squad attacks 30% faster',  bad:'Squad -15% health',            m:{squadCd:0.7, squadHp:0.85}},
  {id:'harvest', name:'Harvest Moon',    good:'Wave clear bonus doubled',  bad:'Buildings cost 15% more',      m:{waveBonus:2, buildCost:1.15}}
];
const MOD=(k,d)=>{ const v=G&&G.mods&&G.mods[k]; return v==null?(d==null?1:d):v; };
function applyCard(c){
  G.cards.push(c.id);
  for(const k in c.m){ if(k==='cp'){ G.cpCap+=c.m.cp; continue; }
    G.mods[k]=(G.mods[k]==null?1:G.mods[k])*c.m[k]; }
  if(c.m.keep){ const r=G.keepHp/G.keepMax; G.keepMax=Math.round(G.keepMax*c.m.keep); G.keepHp=Math.max(1,Math.round(G.keepMax*r)); }
  if(c.m.heroHp){ const r=G.hero.hp/G.hero.max; G.hero.max=Math.round(G.hero.max*c.m.heroHp); G.hero.hp=Math.max(1,Math.round(G.hero.max*r)); }
  if(c.m.squadHp) for(const u of G.units){ const r=u.hp/u.max; u.max=Math.round(u.max*c.m.squadHp); u.hp=Math.max(1,Math.round(u.max*r)); }
  if(c.m.fenceHp) for(const k in G.fences){ const f=G.fences[k]; const r=f.max?f.hp/f.max:0; f.max=Math.round(f.max*c.m.fenceHp); f.hp=Math.round(f.max*r); }
  toast(`${c.name}: ${c.good}`,2.6); sfx('rank');
}
function openLoadout(si){
  const best=SAVE.tier[si]||0, open=Math.min(2,best+1), own=SAVE.sky2own||[];
  window.__loadSi=si; kayPreload(si);
  $('cardPick').classList.add('show');
  $('cardPick').querySelector('h3').textContent='Prepare for battle';
  $('cardPick').querySelector('p').textContent=STAGES[si].name;
  const diffHtml=DIFFS.map(d=>{ const locked=d.id>open;
    return `<button class="battlecard loadpick${locked?' lockedcard':''}${(window.__pendDiff||0)===d.id?' sel':''}" data-d="${d.id}" ${locked?'disabled':''}><b>${d.name}</b>`+
      `<span class="good">${d.id?('Rewards x'+d.reward):'Normal rewards'}</span>`+
      `<span class="bad">${locked?('Clear '+DIFFS[d.id-1].name+' first'):(d.id?('Enemies x'+d.mul):'Standard fight')}</span></button>`; }).join('');
  const skyHtml=own.length?own.map(id=>{ const k=SKY2.find(x=>x.id===id), eq=SAVE.sky2===id, lv=SAVE.sky2Lv[id]||1;
      return `<button class="battlecard loadpick${eq?' sel':''}" data-skypick="${id}">${ART['sky_'+id]?`<img class="loadico" src="${ART['sky_'+id]}" alt="">`:''}<b>${k.name}</b>`+
        `<span class="good">Level ${lv}</span><span class="bad">${eq?'Equipped':'Tap to equip'}</span></button>`; }).join('')
    :'<div class="loadnote">No Special Attack II yet. Buy one in the Fusion tab with Spirit Jade.</div>';
  restoreFused();
  const owned=(SAVE.heroes||[]).filter(h=>HEROES[h]);
  const heroHtml=owned.map(h=>{ const H=HEROES[h], eq=SAVE.hero===h, tint=H.spark?`style="${heroGlow(H)}"`:'';
    return `<button class="loadhero${eq?' sel':''}${HERO_UP[H.sprite]?' div':''}" data-heropick="${h}"><div class="spr${CROP[H.sprite]?' crop':''} spr-${H.sprite}" ${tint}></div><span>${H.name}</span><i>${H.rarity==='Fused'?'Fused · ':''}${ATKN[H.attack]||H.attack}</i></button>`; }).join('');
  const sl=summonList(), sid=summonId();
  const sumHtml=sl.length?`<div class="loadheroes">${sl.map(h=>{ const H=HEROES[h]; return `<button class="loadhero${sid===h?' sel':''}" data-summonpick="${h}"><div class="spr${CROP[H.sprite]?' crop':''} spr-${H.sprite}"></div><span>${H.name}</span><i>${sid===h?'Summoning':'Tap to choose'}</i></button>`; }).join('')}</div>`
    :'<div class="loadnote">Buy any god or boss hero in the Heroes tab to summon it in battle.</div>';
  const sq=(SAVE.units||[]).filter(u=>RECRUITS[u]);
  const sqHtml=`<div class="loadnote">Squad: ${['archer','samurai'].concat(sq).map(u=>RECRUITS[u]?RECRUITS[u].name:u).join(' · ')}</div>`;
  $('cardRow').innerHTML=stageBriefHtml(si)+
    `<div class="loadsec"><h4>Hero</h4><div class="loadheroes">${heroHtml}</div></div>`+
    `<div class="loadsec"><h4>Difficulty</h4><div class="loadrow">${diffHtml}</div></div>`+
    `<div class="loadsec"><h4>Summon a god <small>(once per battle · 20s)</small></h4>${sumHtml}</div>`+
    `<div class="loadsec"><h4>Special Attack II</h4><div class="loadrow">${skyHtml}</div></div>`+
    `<div class="loadsec"><h4>Your squad</h4>${sqHtml}</div>`+
    `<div class="loadfoot"><button class="btn back" data-loadback="1">Back</button><button class="btn" data-loadgo="1">Enter stage</button></div>`;
}
function openDiff(si){
  const best=SAVE.tier[si]||0, open=Math.min(2,best+1);
  $('cardPick').classList.add('show');
  $('cardPick').querySelector('h3').textContent='Choose difficulty';
  $('cardPick').querySelector('p').textContent=STAGES[si].name;
  $('cardRow').innerHTML=DIFFS.map(d=>{
    const locked=d.id>open;
    return `<button class="battlecard${locked?' lockedcard':''}" data-d="${d.id}" data-si="${si}" ${locked?'disabled':''}><b>${d.name}</b>`+
      `<span class="good">${d.id?('Rewards x'+d.reward):'Normal rewards'}</span>`+
      `<span class="bad">${locked?('Clear '+DIFFS[d.id-1].name+' first'):(d.id?('Enemies x'+d.mul+' tougher'):d.desc)}</span>`+
      `${(SAVE.tier[si]||0)>=d.id&&d.id>0?'<span class="good">Cleared</span>':''}</button>`; }).join('');
  window.__diffPick=true;
}
function chooseDiff(si,d){
  $('cardPick').classList.remove('show'); window.__diffPick=false;
  window.__skipDiff=true; window.__pendDiff=d;
  startStage(si); showScreen('hud');
}
function offerCards(){
  if(!G||G.state!=='play') return;
  const taken=new Set(G.cards), pool=CARDS.filter(c=>!taken.has(c.id));
  if(pool.length<3) return;
  const pick=[]; while(pick.length<3){ const c=pool[(Math.random()*pool.length)|0]; if(!pick.includes(c)) pick.push(c); }
  G.cardPick=pick; G.cardOpen=true;
  $('cardRow').innerHTML=pick.map((c,i)=>`<button class="battlecard" data-c="${i}"><b>${c.name}</b><span class="good">${c.good}</span><span class="bad">${c.bad}</span></button>`).join('');
  $('cardPick').classList.add('show');
}
function chooseCard(i){ const c=G.cardPick&&G.cardPick[i]; $('cardPick').classList.remove('show'); G.cardOpen=false; G.cardPick=null; if(c) applyCard(c); }

/* ================================================================ hero attacks */
const PASS=id=>!!(G&&G.heroDef&&G.heroDef.id===id);
/* Visual element for every hero: their real element if they have one, otherwise read from their
   special's colour (red/orange = fire, yellow/purple/white = thunder, green/blue/cyan = ice).
   It drives hit sparks, special blooms and the aura only; damage rules are untouched. */
function heroVel(HD){ if(!HD) return null; if(HD.el) return HD.el;
  const A={flame:'fire',fox:'fire',comet:'fire',ice:'ice',lance:'ice',bolt:'bolt',wind:'wind',bloom:'venom'}[HD.attack]; if(A) return A;
  const K={inferno:'fire',flame:'fire',frost:'ice',storm:'bolt',gale:'wind',wave:'water',quake:'earth',venom:'venom',spirits:'shadow',stars:'holy',seal:'shadow',web:'venom',void:'shadow'}[ULT_FX[HD.id]]; if(K) return K;
  const U=ULTS[HD.id]||ULTS[HD.ultFrom]||null, col=U?U.col:0xFFD34D, r=((col>>16)&255)/255,g=((col>>8)&255)/255,b=(col&255)/255, mx=Math.max(r,g,b), mn=Math.min(r,g,b);
  if(mx-mn<0.18) return mx>0.7?'holy':'shadow'; let hu=0; const d=mx-mn; hu=mx===r?((g-b)/d+(g<b?6:0)):mx===g?((b-r)/d+2):((r-g)/d+4); hu*=60;
  if(hu>=18&&hu<50&&mx<0.74) return 'earth';
  return (hu<42||hu>=335)?'fire':hu<75?'bolt':hu<165?'wind':hu<255?(mx>0.85?'ice':'water'):'shadow'; }
/* generic passives for the god heroes: PG('dmg') -> multiplier, PG('heal',0) -> amount */
const PG=(k,d)=>{ const P=G&&G.heroDef&&G.heroDef.pass; return (P&&P[k]!=null)?P[k]:(d==null?1:d); };
function heroAttack(h,HD){ G._vfx=true; try{ heroAttack0(h,HD); heroFxPlus(h,HD); elemBurst(h,HD); paintAtkFx(h,HD); } finally{ G._vfx=false; } }
function heroAttack0(h,HD){
  const mul=MOD('heroDmg')*(1+0.12*PK('hero'))*(1+0.1*LV('m_hero'))*(PASS('shogun')?1.15:1)*(PASS('mao')?1.25:1)*(PASS('mikaboshi')?1.3:1)*(PASS('akaoni')?1.1:1)*(PASS('susanoo')?1.4:1)*(PASS('ushioni')?1.15:1)*(PASS('tsukuyomi')?1.55:1)*(PASS('karura')?1.35:1)*(PASS('amaterasu')?1.7:1)*(PASS('onryo')?1.45:1)*(PASS('kagutsuchi')?1.6:1)*(PASS('izanagi')?1.8:1)*PG('dmg'), dmg=HD.dmg*mul, tg=h.target;
  const HEL={flame:'fire',fox:'fire',ice:'ice',bolt:'bolt'}[HD.attack]||((HD.fuseOf&&(HD.el==='fire'||HD.el==='ice'||HD.el==='bolt'))?HD.el:null);
  const aoe=(radius,arc,fx)=>{ const fwd=h.rot; let n=0;
    const __near=[]; eachEnemyNear(h.x,h.z,radius+4,e=>__near.push(e));
    for(const e of __near){ if(e.dead) continue; const dx=e.x-h.x, dz=e.z-h.z, d=Math.hypot(dx,dz); if(d>radius+e.rad*0.6) continue;
      if(arc<Math.PI){ let da=Math.atan2(dx,dz)-fwd; da=Math.atan2(Math.sin(da),Math.cos(da)); if(Math.abs(da)>arc&&d>1.2) continue; }
      fx(e); n++; }
    for(let k=0;k<10;k++){ const a=h.rot+(k/9-0.5)*(arc<Math.PI?arc*2:Math.PI*2); spawnParticles(h.x+Math.sin(a)*radius*0.7,0.9,h.z+Math.cos(a)*radius*0.7,1,HD.attack==='ice'?0xBFF0FF:HD.attack==='flame'?0xFF7A2A:0xFFFFFF,2,0.25,1.1,0); }
    return n; };
  switch(HD.attack){
    case 'arrow': fireArrow(h.x,1.4,h.z,tg,dmg,h);
      { const a=Math.atan2(tg.x-h.x,tg.z-h.z); fx('fx_glow',h.x+Math.sin(a)*1.1,1.5,h.z+Math.cos(a)*1.1,1.5,0.22,0xFFE9A8,{grow:1.2});
        for(let k=0;k<7;k++){ const r=0.8+k*0.45; spawnParticles(h.x+Math.sin(a)*r,1.35,h.z+Math.cos(a)*r,1,0xFFE9A8,1.2,0.22,1.3-k*0.07,0); }
        spawnParticles(h.x+Math.sin(a)*1.1,1.4,h.z+Math.cos(a)*1.1,4,0xFFFFFF,3,0.18,1.3,0); }
      if(U('vol2')){ let ex=tg; for(let k2=0;k2<2;k2++){ const o=nearestEnemy(tg.x,tg.z,5,ex)||tg; fireArrow(h.x,1.4,h.z,o,dmg*0.7,h); ex=o; } } break;
    case 'wind': { let ex=null; for(let k=0;k<3;k++){ const o=nearestEnemy(h.x,h.z,HD.range,ex)||tg; fireArrow(h.x,2,h.z,o,dmg,h);
        const a=Math.atan2(o.x-h.x,o.z-h.z); for(let q=0;q<10;q++){ const r=q*0.55; spawnParticles(h.x+Math.sin(a+q*0.05)*r,1.5+Math.sin(q)*0.25,h.z+Math.cos(a+q*0.05)*r,1,q%2?0xDDEBFF:0xFFFFFF,1.4,0.3,1.35,0.2); } ex=o; }
      sfx('dash'); break; }
    case 'orb': G.orbs.push({sx:h.x,sy:1.8,sz:h.z,tx:tg.x,tz:tg.z,t:0,dur:Math.max(0.3,Math.hypot(tg.x-h.x,tg.z-h.z)/14),src:h,dmg,rad:2.4*(U('h_orb')?1.45:1),big:true});
      fx('fx_seal',h.x,0.15,h.z,4.6,0.5,0xC58CFF,{flat:true,spin:1.6,grow:0.5});
      for(let k=0;k<12;k++){ const a=k/12*6.3; spawnParticles(h.x+Math.sin(a)*0.9,1.6,h.z+Math.cos(a)*0.9,1,0xC58CFF,1.6,0.35,1.4,0.6); } sfx('magic'); break;
    case 'fox': G.orbs.push({sx:h.x,sy:2.2,sz:h.z,tx:tg.x,tz:tg.z,t:0,dur:Math.max(0.3,Math.hypot(tg.x-h.x,tg.z-h.z)/12),src:h,dmg,rad:2.7*(U('h_orb')?1.45:1),burn:6*(1+0.35*G.si)*(U('h_burn')?1.7:1),fox:true,big:true});
      fx('fx_glow',h.x,1.8,h.z,3.4,0.4,0x6FE3FF,{grow:1.1});
      for(let k=0;k<14;k++){ const a=k/14*6.3; spawnParticles(h.x+Math.sin(a)*1.0,1.5,h.z+Math.cos(a)*1.0,1,k%2?0x6FE3FF:0xFFFFFF,2,0.4,1.5,1.2); } sfx('fire'); break;
    case 'melee': { aoe(HD.range*(U('h_sweep')?1.35:1),U('h_sweep')?1.5:1.1,e=>{ hitEnemy(e,dmg,h,HEL); if(U('h_sweep')) hitEnemy(e,dmg*0.6,h,null,1); });
      const a0=h.rot; for(let k=0;k<22;k++){ const a=a0+(k/21-0.5)*2.0, r=HD.range*(0.55+0.45*Math.sin(k/21*Math.PI));
        spawnParticles(h.x+Math.sin(a)*r,1.2,h.z+Math.cos(a)*r,1,k%3?0xFFFFFF:0xFFE27A,1.1,0.3,1.8,0); }
      fx('fx_slash',h.x+Math.sin(a0)*1.6,1.5,h.z+Math.cos(a0)*1.6,HD.range*0.95,0.3,0xFFFFFF,{rot:-a0+Math.PI/2,grow:0.7});
      G.shake=Math.max(G.shake,0.1); sfx('slash'); break; }
    case 'blade': { const crit=Math.random()<(U('h_edge')?0.5:0.35); hitEnemy(tg,dmg*(crit?(U('h_edge')?4.1:2.5):1),h,HEL); if(crit){ popText(tg.x,2.3,tg.z,'CRIT','crit'); sfx('crit'); } else sfx('slash');
      const a=Math.atan2(tg.x-h.x,tg.z-h.z);
      for(let k=0;k<12;k++){ const t2=k/11; spawnParticles(lerp(h.x,tg.x,t2),1.2,lerp(h.z,tg.z,t2),1,crit?0xFFE27A:0xD8B4FF,1.4,0.22,1.6,0); }
      fx('fx_slash',lerp(h.x,tg.x,0.6),1.4,lerp(h.z,tg.z,0.6),crit?2.1:1.6,0.26,crit?0xFFE27A:0xD8B4FF,{rot:-a+Math.PI/2,grow:0.6});
      spawnParticles(tg.x,1.1,tg.z,crit?18:10,crit?0xFFE27A:0xB04FD6,crit?7:5,0.3,1.8,0); if(crit) G.shake=Math.max(G.shake,0.14); break; }
    case 'ice': { aoe(HD.range,Math.PI,e=>{ hitEnemy(e,dmg,h,'ice'); e.slowT=U('h_frost')?4:2; e.slowF=Math.max(e.slowF||0,(e.cls==='boss'?0.25:0.5)*(U('h_frost')?1.5:1)); });
      for(let k=0;k<16;k++){ const a=k/16*6.3; for(let q=0;q<3;q++) spawnParticles(h.x+Math.sin(a)*HD.range*0.8,0.5+q*0.6,h.z+Math.cos(a)*HD.range*0.8,1,q?0xBFF0FF:0xFFFFFF,0.8,0.5,1.7,0.2); }
      for(let q=0;q<5;q++){ const a=q/5*6.283+rand(-0.2,0.2), r=HD.range*rand(0.6,0.9); fx('fx_ice',h.x+Math.sin(a)*r,0.7,h.z+Math.cos(a)*r,1.0,0.35,0x6A8EA0,{grow:0.4}); }
      sfx('ice'); break; }
    case 'bolt': { let from=h, hit=[]; for(let k=0;k<(U('h_fork')?8:5);k++){ const o=k===0?tg:nearestEnemy(from.x,from.z,5,null); let pick=o; if(k>0){ let best=null,bd=25; for(const e of G.enemies){ if(e.dead||hit.includes(e)) continue; const d=(e.x-from.x)**2+(e.z-from.z)**2; if(d<bd){bd=d;best=e;} } pick=best; } if(!pick) break;
        for(let q=0;q<14;q++){ const u=q/13; spawnParticles(lerp(from.x,pick.x,u),1.6+rand(-0.45,0.45),lerp(from.z,pick.z,u),1,q%3?0xFFF27A:0xFFFFFF,0.7,0.28,1.6,0); }
        spawnParticles(pick.x,1.2,pick.z,7,0xFFF27A,4,0.3,1.6,0);
        { const ang=Math.atan2(pick.x-from.x,pick.z-from.z), dd=Math.hypot(pick.x-from.x,pick.z-from.z);
          fx('fx_bolt',lerp(from.x,pick.x,0.5),1.6,lerp(from.z,pick.z,0.5),Math.max(2,dd),0.18,0xFFF7B0,{rot:-ang,grow:0.2}); } hit.push(pick); hitEnemy(pick,dmg*(k?0.8:1),h,'bolt',1); from=pick; } sfx('zap'); break; }
    case 'comet': { G.orbs.push({sx:h.x,sy:2.4,sz:h.z,tx:tg.x,tz:tg.z,t:0,dur:Math.max(0.3,Math.hypot(tg.x-h.x,tg.z-h.z)/13),src:h,dmg,rad:2.9*(U('h_orb')?1.45:1),burn:6*(1+0.35*G.si)*(U('h_burn')?1.7:1),flame:true,big:true,col:0xFF8A2A});
      fx('fx_fire',h.x,1.6,h.z,2.8,0.3,0xFF8A2A,{grow:1.0});
      for(let k=0;k<14;k++){ const a=k/14*6.3; spawnParticles(h.x+Math.sin(a)*0.9,1.6,h.z+Math.cos(a)*0.9,1,k%2?0xFF7A2A:0xFFD27A,2,0.4,1.4,1.4); } sfx('fire'); break; }
    case 'bloom': { G.orbs.push({sx:h.x,sy:2.0,sz:h.z,tx:tg.x,tz:tg.z,t:0,dur:Math.max(0.3,Math.hypot(tg.x-h.x,tg.z-h.z)/12),src:h,dmg,rad:2.8*(U('h_orb')?1.45:1),el:'venom',big:true,col:0x9BE04A,tex:'fx_splash'});
      fx('fx_glow',h.x,1.7,h.z,3.0,0.4,0x9BE04A,{grow:1.0});
      for(let k=0;k<12;k++){ const a=k/12*6.3; spawnParticles(h.x+Math.sin(a)*0.9,1.5,h.z+Math.cos(a)*0.9,1,0x9BE04A,1.6,0.5,1.3,1.4); } sfx('magic'); break; }
    case 'lance': { vfx2Init(); const a=Math.atan2(tg.x-h.x,tg.z-h.z), sx=Math.sin(a), sz=Math.cos(a), R=HD.range+2; let n=0; const near=[]; eachEnemyNear(h.x+sx*R*0.5,h.z+sz*R*0.5,R*0.62,e=>near.push(e));
      for(const e of near){ if(e.dead) continue; const dx=e.x-h.x, dz=e.z-h.z, t=dx*sx+dz*sz, pp=Math.abs(dx*sz-dz*sx); if(t<0||t>R||pp>1.5+e.rad*0.6) continue;
        hitEnemy(e,dmg*(n?0.85:1),h,'ice'); e.slowT=Math.max(e.slowT||0,2); e.slowF=Math.max(e.slowF||0,e.cls==='boss'?0.2:0.45); n++;
        fx('fx_ice',e.x,0.8,e.z,1.3,0.4,0x9FE6FF,{grow:0.5}); }
      fx('v2_beam',h.x+sx*R*0.5,1.5,h.z+sz*R*0.5,1.3,0.22,0x9FE6FF,{rot:scrRot(sx,sz),grow:0,sy:R/1.3});
      for(let q=0;q<16;q++){ const u=q/15*R; spawnParticles(h.x+sx*u,1.4+rand(-0.2,0.2),h.z+sz*u,1,q%2?0xBFF0FF:0xFFFFFF,1.2,0.4,1.2,0.4); }
      for(let q=1;q<5;q++) fx('fx_ice',h.x+sx*R*q/5,0.7,h.z+sz*R*q/5,0.9,0.4,0x9FE6FF,{grow:0.4});
      sfx('ice'); G.shake=Math.max(G.shake,0.1); break; }
    case 'sweep': { vfx2Init(); const R=HD.range*1.2, a0=h.rot, col=ELCOL[h.vel]||0xFFD27A;
      aoe(R,2.2,e=>{ hitEnemy(e,dmg,h,HEL); if(e.cls!=='boss'&&e.cls!=='etreasure'){ const dx=e.x-h.x,dz=e.z-h.z,d=Math.hypot(dx,dz)||1; e.kx=clamp((e.kx||0)+dx/d*0.9,-1.2,1.2); e.kz=clamp((e.kz||0)+dz/d*0.9,-1.2,1.2); } fx('fx_slash',e.x,1.2,e.z,1.8,0.22,0xFFFFFF,{rot:rand(-1,1),grow:0.5}); });
      for(let q=0;q<3;q++) fx('fx_slash',h.x+Math.sin(a0)*(1.4+q*0.45),1.5,h.z+Math.cos(a0)*(1.4+q*0.45),R*(0.85+q*0.2),0.3+q*0.05,q?0xFFFFFF:col,{rot:-a0+Math.PI/2+(q-1)*0.5,grow:0.9});
      for(let k=0;k<40;k++){ const u=k/39, a=a0+(u-0.5)*4.0, r=R*(0.72+0.28*Math.sin(u*Math.PI)); v2Later(u*0.18,()=>{ if(G&&h.alive) spawnParticles(h.x+Math.sin(a)*r,1.2,h.z+Math.cos(a)*r,2,k%3?col:0xFFFFFF,1.4,0.35,1.5,0); }); }
      fx('v2_ring',h.x,0.15,h.z,R*2.1,0.4,col,{flat:true,grow:0.9}); spawnParticles(h.x,0.3,h.z,12,0xC8A46E,5,0.5,1.5,-8);
      G.shake=Math.max(G.shake,0.16); if(G.hitStop<0.03) G.hitStop=0.03; sfx('slash'); break; }
    case 'thrust': { vfx2Init(); const a=h.rot, sx=Math.sin(a), sz=Math.cos(a), R=HD.range+1.8, col=ELCOL[h.vel]||0xFFFFFF; let n=0; const near=[]; eachEnemyNear(h.x+sx*R*0.5,h.z+sz*R*0.5,R*0.7,e=>near.push(e));
      for(const e of near){ if(e.dead) continue; const dx=e.x-h.x, dz=e.z-h.z, t=dx*sx+dz*sz, pp=Math.abs(dx*sz-dz*sx); if(t<-0.5||t>R||pp>1.1+e.rad*0.6) continue;
        hitEnemy(e,dmg*(n?0.8:1.35),h,HEL); if(e.cls!=='boss'&&e.cls!=='etreasure'){ e.kx=clamp((e.kx||0)+sx*0.9,-1.2,1.2); e.kz=clamp((e.kz||0)+sz*0.9,-1.2,1.2); } n++; }
      fx('v2_beam',h.x+sx*R*0.5,1.5,h.z+sz*R*0.5,1.1,0.2,col,{rot:scrRot(sx,sz),grow:0,sy:R/1.1}); fx('v2_beam',h.x+sx*R*0.5,1.5,h.z+sz*R*0.5,0.55,0.12,0xFFFFFF,{rot:scrRot(sx,sz),grow:0,sy:R/0.55});
      for(let q=0;q<18;q++){ const u=q/17*R; v2Later(u/R*0.08,()=>{ if(G&&h.alive) spawnParticles(h.x+sx*u,1.4+rand(-0.15,0.15),h.z+sz*u,1,q%2?col:0xFFFFFF,1.5,0.3,1.4,0); }); }
      v2Later(0.07,()=>{ if(!G) return; fx('v2_ring',h.x+sx*R,0.15,h.z+sz*R,3.6,0.4,col,{flat:true,grow:1.3}); fx('v2_spark',h.x+sx*R,1.3,h.z+sz*R,2.4,0.24,0xFFFFFF,{grow:0.6,spin:5}); spawnParticles(h.x+sx*R,0.4,h.z+sz*R,14,0xC8A46E,5,0.5,1.5,-6); });
      G.shake=Math.max(G.shake,0.14); sfx('slash'); break; }
    case 'flame': { aoe(HD.range,Math.PI,e=>{ hitEnemy(e,dmg,h,'fire'); e.burnT=3; e.burnDps=Math.max(e.burnDps||0,8*(1+0.35*G.si)*(U('h_burn')?1.7:1)); });
      for(let k=0;k<18;k++){ const a=k/18*6.3, r=HD.range*0.75; for(let q=0;q<3;q++) spawnParticles(h.x+Math.sin(a)*r,0.4+q*0.8,h.z+Math.cos(a)*r,1,q>1?0xFFE27A:0xFF7A2A,1.5,0.55,1.9,2.2); }
      for(let q=0;q<5;q++){ const a=q/5*6.283+rand(-0.2,0.2), r=HD.range*rand(0.6,0.9); fx('fx_fire',h.x+Math.sin(a)*r,0.7,h.z+Math.cos(a)*r,1.1,0.4,0x9A5424,{grow:0.5}); }
      sfx('fire'); G.shake=Math.max(G.shake,0.14); break; }
  }
}

/* ================================================================ hero special attack */
const ULT_MAX=26;
const ULT_SHAPE={ fire:'nova', flame:'nova', inferno:'nova', frost:'ring', ice:'ring', storm:'bolts', bolt:'bolts',
  slash:'cross', blade:'cross', shadow:'cross', wave:'wave', splash:'wave', quake:'wave', arrows:'rain', stars:'rain',
  spirits:'orbit', seal:'orbit', web:'orbit', venom:'spiral', gale:'spiral', void:'spiral' };
const ULT_FX={gokaryu:'inferno',mizuchi:'wave',genbu:'quake',yamata:'venom',otori:'storm',hitotsume:'quake',odokuro:'spirits',mekaryu:'arrows',shishi:'quake',oshiro:'arrows',chochin:'inferno',kane:'quake',karakasa:'frost',ungai:'stars',orizuru:'gale',daruma:'inferno',biwa:'storm',okina:'spirits',kotoryu:'frost',tsukumo:'inferno',takemika:'storm',hachiman:'arrows',bishamon:'slash',inari:'inferno',saruta:'quake',minaka:'seal',kunitoko:'quake',yatono:'venom',marishi:'stars',mioya:'stars',wata:'wave',oyama:'quake',kurao:'frost',magatsu:'inferno',ryugu:'wave',fujin:'gale',yukionna:'frost',benkei:'slash',kagutsuchi:'inferno',izanagi:'stars',raiju:'storm',baku:'spirits',onryo:'shadow',shachi:'wave',amaterasu:'stars',ronin:'arrows',samurai:'slash',onmyoji:'seal',ninja:'shadow',tengu:'gale',kitsune:'inferno',yuki:'frost',shogun:'inferno',kappa:'wave',gasha:'quake',raijin:'storm',nue:'slash',ryujin:'wave',tsuchi:'web',nurari:'spirits',orochi:'venom',namazu:'quake',mao:'void',umibozu:'wave',kamaitachi:'gale',daidara:'quake',hannya:'spirits',mikaboshi:'stars',akaoni:'quake',brute:'quake',ushioni:'slash',shuten:'inferno',kirin:'storm',enma:'spirits',susanoo:'storm',jorogumo:'web',karura:'inferno',kuzuryu:'wave',izanami:'spirits',tsukuyomi:'stars'};
const ULTS={
  takemika:{name:'Divine Thunderblade',col:0xFFF27A,r:12.2,mult:38,chain:true,stun:3.0,hits:2},
  hachiman:{name:'Hundred War Arrows',col:0xFFD34D,r:12.4,mult:37,hits:3,knock:4},
  bishamon:{name:'Guardian Spear Wall',col:0xF5B820,r:11.6,mult:38,stun:3.2,repair:1.0},
  inari:{name:'Foxfire Torii',col:0xFF8A3C,r:12.2,mult:38,burn:60,hits:2},
  saruta:{name:'Crossroads Quake',col:0xD8B484,r:12.0,mult:40,knock:8,stun:2.8},
  minaka:{name:'Heaven Seal',col:0xC58CFF,r:12.6,mult:39,stun:3.0,heal:1.0},
  kunitoko:{name:'World Pillar Fall',col:0xB8A88E,r:12.4,mult:42,knock:6,stun:3.4},
  yatono:{name:'Serpent Coil',col:0x8CFF8A,r:12.0,mult:40,slow:0.8,hits:3},
  marishi:{name:'Dawn Radiance',col:0xFFF4C8,r:12.8,mult:42,stun:3.0,chain:true},
  mioya:{name:'Sky Father Judgement',col:0xDDEBFF,r:13.2,mult:45,chain:true,stun:3.4,heal:1.0,repair:1.0},
  wata:{name:'Abyssal Tide',col:0x4FC3F7,r:13.0,mult:44,knock:7,slow:0.7,heal:0.8},
  oyama:{name:'Mountain Crash',col:0x8BC34A,r:13.0,mult:46,knock:8,stun:3.4,repair:1.0},
  kurao:{name:'Frost Dragon Breath',col:0xBFF0FF,r:13.0,mult:45,slow:0.9,stun:3.6},
  magatsu:{name:'Calamity Inferno',col:0xFF5A1F,r:13.2,mult:48,burn:80,stun:2.8,hits:2},
  ryugu:{name:'Dragon Pearl Tsunami',col:0x40E0D0,r:13.6,mult:50,chain:true,knock:7,heal:1.0,stun:3.0},
  chochin:{name:'Hundred Lantern Night',col:0xFF6A2A,r:13.6,mult:44,burn:90,stun:2.6},
  kane:{name:'Temple Bell Toll',col:0xFFD23C,r:14.0,mult:45,stun:3.8,knock:8},
  karakasa:{name:'Monsoon Ten Thousand Cuts',col:0x6FD8FF,r:13.8,mult:46,freeze:2.4,slow:0.8},
  ungai:{name:'Ten Thousand Reflections',col:0xFFE27A,r:14.0,mult:46,chain:true,stun:3.2},
  orizuru:{name:'Thousand Crane Blizzard',col:0xBFF0FF,r:14.2,mult:46,freeze:2.8,slow:0.85},
  daruma:{name:'Seven Falls, Eight Rises',col:0xFF4A1F,r:14.4,mult:47,burn:100,knock:9,stun:3.0},
  biwa:{name:'Song of the Heike',col:0xFFD84A,r:14.4,mult:47,chain:true,stun:3.4,heal:1.0},
  okina:{name:'Dance of the Old Man',col:0xA8E4FF,r:14.6,mult:48,freeze:3.0,slow:0.8,stun:2.6},
  kotoryu:{name:'Thirteen-String Torrent',col:0x7FE8FF,r:14.8,mult:48,freeze:3.2,slow:0.9,knock:6},
  tsukumo:{name:'Night of a Hundred Objects',col:0xFF3A1A,r:15.2,mult:50,burn:120,stun:3.4,hits:2,knock:8},
  gokaryu:{name:'Ember Breath of Gokaryu',col:0xFF6A1F,r:15.6,mult:52,burn:140,stun:3.2,hits:2,knock:8},
  mizuchi:{name:'Tide of the Drowned Fleet',col:0x6FB0FF,r:15.6,mult:52,chain:true,knock:9,slow:0.8,stun:3.4},
  genbu:{name:'The Mountain Stands',col:0x8BC34A,r:16,mult:53,knock:10,stun:3.8,repair:1.0},
  yamata:{name:'Three Heads of Mikami',col:0x9BF542,r:15.8,mult:53,chain:true,slow:0.85,stun:3.2,burn:100},
  otori:{name:'Thunder Wyvern Descent',col:0xFFF27A,r:16.2,mult:54,chain:true,stun:3.4,knock:8,hits:2},
  hitotsume:{name:'Kanabo of the One-Eyed',col:0x7FA8E8,r:16,mult:54,knock:11,stun:4.0},
  odokuro:{name:'Hunger of the Ten Thousand',col:0xB070FF,r:16.4,mult:54,chain:true,heal:1.0,stun:3.2,burn:90},
  mekaryu:{name:'Iron Shogun Barrage',col:0xFF8A2A,r:16.4,mult:55,burn:160,stun:3.0,hits:3,knock:6},
  shishi:{name:'Roar of the Stone Lion',col:0xC8B8FF,r:16.6,mult:55,chain:true,freeze:2.6,slow:0.9,stun:3.6},
  oshiro:{name:'Siege of the Walking Castle',col:0xFFD23C,r:17.4,mult:60,stun:4.2,knock:10,hits:3,repair:1.0,heal:1.0},
  fujin:{name:'Tempest Unleashed',col:0x9FF0C8,r:11.0,mult:28,knock:7,hits:2,slow:0.6},
  yukionna:{name:'Endless Blizzard',col:0xCFF2FF,r:11.0,mult:28,slow:0.85,stun:3.0},
  benkei:{name:'Thousand Blades',col:0xE8E0D0,r:10.6,mult:32,hits:3,knock:5},
  kagutsuchi:{name:'Birth of Fire',col:0xFF7A2A,r:11.2,mult:30,burn:40,stun:2.4},
  izanagi:{name:'Heavenly Spear',col:0xFFF4C8,r:12.0,mult:36,chain:true,stun:3.0,heal:0.8,repair:0.8},
  raiju:{name:'Thunder Hunt',col:0xFFF27A,r:10.2,mult:21,chain:true,stun:2.4,hits:2},
  baku:{name:'Nightmare Feast',col:0x9A6FE0,r:9.8,mult:20,slow:0.75,stun:2.2,heal:0.6},
  onryo:{name:'Grudge Storm',col:0x8FD8FF,r:9.6,mult:22,hits:3,burn:24},
  shachi:{name:'Golden Deluge',col:0xFFD34D,r:10.4,mult:21,knock:6,slow:0.6,repair:0.6},
  amaterasu:{name:'Sunrise Judgement',col:0xFFE9A8,r:11.0,mult:26,burn:30,stun:2.6,heal:0.6},
  ushioni:{name:'Chain Rampage',col:0xE07A2A,r:8.6,mult:15,hits:2,knock:4,stun:1.6},
  shuten:{name:'Demon King Feast',col:0xD7393A,r:9.0,mult:16,burn:24,stun:1.8},
  kirin:{name:'Divine Thunder',col:0xFFE45C,r:9.4,mult:17,chain:true,stun:2.2},
  enma:{name:'Final Judgement',col:0x6FD66A,r:9.6,mult:18,burn:26,slow:0.7,repair:0.4},
  susanoo:{name:'Storm of Heaven',col:0x6FA8FF,r:10.0,mult:20,chain:true,stun:2.4,knock:4},
  akaoni:{name:'Iron Club Quake',col:0xE0A11B,r:7.4,mult:11,stun:1.8,knock:3},
  brute:{name:'Aooni Smash',col:0x4F7FD1,r:7.0,mult:10,stun:1.6,knock:3.5},
  ronin:{name:'Arrow Storm',col:0xFFE27A,r:8.0,mult:7,hits:3,knock:1.5},
  samurai:{name:'Crescent Sweep',col:0xE6ECF2,r:6.6,mult:11,knock:3.2,stun:1.6},
  onmyoji:{name:'Five-Element Seal',col:0xC58CFF,r:7.6,mult:8,stun:2.2,slow:0.6},
  ninja:{name:'Shadow Massacre',col:0xB04FD6,r:7.2,mult:9,hits:2,stun:1.2},
  tengu:{name:'Wing Gale',col:0xDDEBFF,r:8.6,mult:7,knock:6.0,slow:0.5},
  kitsune:{name:'Nine-Tail Inferno',col:0xFF7A2A,r:7.6,mult:8,burn:16},
  yuki:{name:'Absolute Zero',col:0xBFF0FF,r:7.8,mult:8,freeze:2.5,slow:0.7},
  shogun:{name:'Flame Nodachi',col:0xFF6A1A,r:7.4,mult:10,burn:14,knock:2},
  kappa:{name:'Tsunami Crash',col:0x6FE3FF,r:8.4,mult:8,knock:4.5,slow:0.55,repair:0.35},
  gasha:{name:'Bone Quake',col:0xC58CFF,r:8.2,mult:9,stun:2.6},
  raijin:{name:'Thunderstorm',col:0xFFF27A,r:8.8,mult:8,stun:1.8,chain:true},
  nue:{name:'Storm Pounce',col:0xFFD34D,r:7.0,mult:11,hits:2,stun:1.4},
  ryujin:{name:'Tidal Surge',col:0x6FE3FF,r:9.0,mult:9,knock:5,slow:0.6,heal:0.4},
  tsuchi:{name:'Web Cocoon',col:0xE8E8F5,r:8.0,mult:8,freeze:2.2,slow:0.75},
  nurari:{name:'Yokai Parade',col:0x8E4FD6,r:8.6,mult:9,slow:0.6,burn:12,heal:0.3},
  orochi:{name:'Eight Fangs',col:0x5EC46A,r:7.8,mult:12,burn:16,stun:1.2},
  namazu:{name:'Great Quake',col:0xC8A46E,r:9.2,mult:10,stun:2.4,repair:0.5},
  mao:{name:'Eclipse Blade',col:0xC58CFF,r:8.4,mult:13,stun:1.6,burn:14},
  umibozu:{name:'Drowning Tide',col:0x2F6FC0,r:9.0,mult:11,knock:5,slow:0.65},
  kamaitachi:{name:'Sickle Cyclone',col:0xDDEBFF,r:8.0,mult:12,hits:3,knock:3},
  daidara:{name:'Mountain Fall',col:0x8C7A56,r:9.6,mult:14,stun:2.8,repair:0.4},
  hannya:{name:'Jealous Flame',col:0x6FA8FF,r:8.6,mult:13,burn:20,stun:1.4},
  mikaboshi:{name:'Starfall',col:0x9FB8FF,r:9.6,mult:16,hits:2,stun:2,chain:true}
};
const ultMax=()=>2*MOD('ultCd')*ULT_MAX*Math.max(0.35,1-0.05*PK('ult')-0.06*LV('h_ult'));
function ultReady(){ return G&&G.state==='play'&&(G.ultCd||0)<=0&&G.hero.alive; }
/* Summon a god: once per battle, call one of your owned gods/boss heroes onto the field for 20 seconds. */
function summonList(){ return (SAVE.heroes||[]).filter(id=>id!==SAVE.hero&&HEROES[id]&&BOSSES[id]&&ANIM[HEROES[id].sprite]); }
function summonId(){ const L=summonList(); if(!L.length) return null; if(SAVE.summon&&L.includes(SAVE.summon)) return SAVE.summon;
  return L.slice().sort((a,b)=>(HEROES[b].price||0)-(HEROES[a].price||0))[0]; }
function castSummon(){ if(!G||G.state!=='play'||G.ally||!(G.sumLeft>0)) return; const id=summonId(); if(!id) return;
  const H=HEROES[id], h=G.hero, U0=ULTS[id]||{col:0xFFD34D}, el={flame:'fire',fox:'fire',ice:'ice',bolt:'bolt'}[H.attack]||null;
  G.sumLeft--; G.ally={id,H,sprite:H.sprite,el,vel:el||heroVel(Object.assign({id},H)),col:U0.col||0xFFD34D,x:h.x+rand(-1,1),z:h.z-2.2,rot:0,face:1,t:0,dur:20,cd:0.5,atk:0,flash:0,moving:false,seed:3.3,alive:true,isAlly:true};
  const a=G.ally; specialCam(a.col,true); flashRing(a.col);
  fx('fx_seal',a.x,0.15,a.z,9,0.9,a.col,{flat:true,spin:2,grow:0.8}); fx(el?'hx_'+el:'fx_glow',a.x,3,a.z,4,0.6,0xFFFFFF,{grow:1.3});
  for(let k=0;k<40;k++) spawnParticles(a.x,rand(0,9),a.z,1,k%3?a.col:0xFFFFFF,1.5,0.9,1.6,-12);
  G.shake=Math.max(G.shake,0.5); sfx('ult'); toast(H.name+' answers your call!',2); popText(a.x,6,a.z,'GOD SUMMONED','crit'); }
function updateAlly(dt){ const a=G.ally; a.t+=dt; a.atk=Math.max(0,a.atk-dt*2.5); a.cd-=dt;
  if(a.t>=a.dur){ fx('fx_glow',a.x,3,a.z,7,0.6,a.col,{grow:1.4}); for(let k=0;k<30;k++) spawnParticles(a.x,rand(0,7),a.z,1,a.col,1.2,1,1.4,3);
    toast(a.H.name+' returns to the heavens',1.6); G.ally=null; return; }
  const H=a.H, reach=H.range>=7?8.5:3.6;
  let tg=nearestEnemy(a.x,a.z,40); if(!tg){ const dx=G.hero.x+2-a.x, dz=G.hero.z-1-a.z, d=Math.hypot(dx,dz); if(d>2.5){ a.x+=dx/d*7*dt; a.z+=dz/d*7*dt; a.moving=true; a.rot=Math.atan2(dx,dz); } else a.moving=false; return; }
  const dx=tg.x-a.x, dz=tg.z-a.z, d=Math.hypot(dx,dz); a.rot=Math.atan2(dx,dz);
  if(d>reach+tg.rad*0.5){ const st=Math.min(d-reach,10*dt); a.x+=dx/d*st; a.z+=dz/d*st; a.moving=true; }
  else a.moving=false;
  if(d<=reach+tg.rad*0.5+0.5&&a.cd<=0){ a.cd=0.75; a.atk=1;
    const dm=H.dmg*3*(1+0.25*G.si)*(G.diffMul>1?1+0.3*(G.diffMul-1):1), R=3.4; let first=true;
    eachEnemyNear(tg.x,tg.z,R+2,o=>{ if(o.dead||Math.hypot(o.x-tg.x,o.z-tg.z)>R+o.rad*0.5) return;
      const v=o.cls==='boss'?Math.min(dm,o.max*0.008):dm; hitEnemy(o,v,a,first?a.el:null,1); first=false; });
    const k=a.el?'hx_'+a.el:'fx_slash'; fx(k,tg.x,1.4,tg.z,2.6,0.3,a.el?0xFFFFFF:a.col,{grow:1.3});
    spawnParticles(tg.x,1,tg.z,14,a.col,6,0.4,1.4,-6); G.shake=Math.max(G.shake,0.12);
    sfx(a.el==='fire'?'fire':a.el==='bolt'?'zap':a.el==='ice'?'ice':'slam'); }
  if(Math.random()<dt*3) fx('fx_seal',a.x,0.12,a.z,4.2,0.5,a.col,{flat:true,spin:1.5,grow:1.05}); }
function syncSumBtn(){ let b=$('sumBtn'); if(!b) return; const id=G&&G.state==='play'?summonId():null;
  const show=!!(id&&(G.sumLeft>0||G.ally)); b.style.display=show?'block':'none'; if(!show) return;
  if(b.dataset.id!==id){ b.dataset.id=id; b.querySelector('img').src=ART[HEROES[id].sprite]||''; }
  const left=G.ally?Math.max(0,G.ally.dur-G.ally.t):0, pct=G.ally?Math.round(left/G.ally.dur*100):100;
  b.style.setProperty('--p',pct+'%'); b.classList.toggle('active',!!G.ally); b.classList.toggle('ready',!G.ally&&G.sumLeft>0);
  b.querySelector('small').textContent=G.ally?Math.ceil(left)+'s':'SUMMON'; }
(function(){ const st=document.createElement('style'); st.textContent=`
  #sumBtn{ position:absolute; left:10px; bottom:calc(env(safe-area-inset-bottom) + 112px); width:68px; height:68px; border-radius:50%; border:0; padding:3px; display:none; pointer-events:auto; cursor:pointer; z-index:11;
    background:conic-gradient(#FFD34D var(--p,100%), rgba(31,28,40,.55) 0); box-shadow:0 5px 0 rgba(0,0,0,.3); touch-action:manipulation; }
  #sumBtn img{ width:100%; height:100%; border-radius:50%; object-fit:cover; display:block; }
  #sumBtn small{ position:absolute; left:-6px; right:-6px; bottom:-4px; font-family:"Lilita One",sans-serif; font-size:11px; color:#fff; text-align:center; text-shadow:0 2px 0 rgba(0,0,0,.7); }
  #sumBtn.ready{ animation:ultpulse 1.4s ease-in-out infinite; }
  #sumBtn.active img{ filter:saturate(1.3) brightness(1.1); }
  #sumBtn.pressed{ transform:scale(.93); }
  @media (max-height:700px){ #sumBtn{ width:58px; height:58px; bottom:calc(env(safe-area-inset-bottom) + 108px); } }`; document.head.appendChild(st);
  const b=document.createElement('button'); b.id='sumBtn'; b.setAttribute('aria-label','Summon a god'); b.innerHTML='<img alt=""><small>SUMMON</small>';
  const hud=document.getElementById('hud'); if(hud) hud.appendChild(b); })();
function castUlt(){ G._vfx=true; G._gb=3; try{ castUlt0(); } finally{ G._vfx=false; G._gb=0; } }
function castUlt0(){
  if(!ultReady()) return; const h=G.hero, HD=G.heroDef; G.ultCd=ultMax(); tutEvent('ult');
  const U0=ULTS[HD.id]||ULTS.ronin, R0=MOD('ultR')*U0.r, col=U0.col; specialCam(col,false); ultCard(HD,U0); EFX('light',h.x,0.1,h.z,0.6,true);
  const dmg=MOD('ultDmg')*MOD('heroDmg')*HD.dmg*U0.mult*(1+0.5*G.si)*(1+0.12*PK('hero'))*(1+0.1*LV('m_hero'))*(PASS('shogun')?1.15:1)*(PASS('mao')?1.25:1)*(PASS('mikaboshi')?1.3:1)*(PASS('akaoni')?1.1:1)*(PASS('susanoo')?1.4:1)*(PASS('ushioni')?1.15:1)*(PASS('tsukuyomi')?1.55:1)*(PASS('karura')?1.35:1)*(PASS('amaterasu')?1.7:1)*(PASS('onryo')?1.45:1)*(PASS('kagutsuchi')?1.6:1)*(PASS('izanagi')?1.8:1)*PG('dmg');
  const ULT_NERF=0.6;   /* v78: specials were near one-shotting bosses; 40% less damage */
  const hits=U0.hits||1, K0=ULT_FX[HD.id]||'slash';
  const UEL={inferno:'fire',flame:'fire',frost:'ice',storm:'bolt'}[K0]||({flame:'fire',fox:'fire',ice:'ice',bolt:'bolt'}[HD.attack]||null);
  for(const e of G.enemies){ if(e.dead) continue; const d=Math.hypot(e.x-h.x,e.z-h.z); if(d>R0+e.rad) continue;
    const fall=1-0.3*Math.min(1,d/R0), boss=e.cls==='boss';
    for(let q=0;q<hits;q++) hitEnemy(e,dmg*ULT_NERF*fall/hits,h,q===0?UEL:null,1);
    if(U0.stun) e.stunT=Math.max(e.stunT,boss?U0.stun*0.35:U0.stun);
    if(U0.freeze){ e.slowT=Math.max(e.slowT,U0.freeze*2); e.slowF=Math.max(e.slowF,boss?0.3:(U0.slow||0.6)); if(!boss) e.freezeT=Math.max(e.freezeT,U0.freeze); }
    else if(U0.slow){ e.slowT=Math.max(e.slowT,3); e.slowF=Math.max(e.slowF,boss?U0.slow*0.5:U0.slow); }
    if(U0.burn){ e.burnT=4; e.burnDps=Math.max(e.burnDps||0,U0.burn*ULT_NERF*(1+0.35*G.si)); }
    if(U0.knock&&!boss){ const k=Math.max(0.01,d); e.x+=(e.x-h.x)/k*U0.knock; e.z+=(e.z-h.z)/k*U0.knock; }
    if(U0.chain){ for(let q=0;q<6;q++){ const t2=q/5; spawnParticles(lerp(h.x,e.x,t2),1.4,lerp(h.z,e.z,t2),1,col,0.8,0.25,0.9,0); } }
  }
  for(const f of Object.values(G.fences)) if(f.built) f.hp=Math.min(f.max,f.hp+f.max*(U0.repair||0.25));
  for(const u of G.units) u.hp=Math.min(u.max,u.hp+u.max*(U0.heal||0.25));
  if(U0.repair) G.keepHp=Math.min(G.keepMax,G.keepHp+G.keepMax*U0.repair*0.3);
  G.camPunch=0.16; G.ultFx=0.0001; G.ultKind=ULT_FX[HD.id]||'slash'; G.ultCol=col; G.ultR=R0; G.shake=0.9; G.hitStop=0.1;
  ultBurst(h.x,h.z,G.ultKind,col,R0);
  { const K=G.ultKind, SHAPE=ULT_SHAPE[K]||'nova';
    fx('fx_seal',h.x,0.16,h.z,R0*1.7,0.75,col,{flat:true,spin:SHAPE==='spiral'?4:2.2,grow:0.9});
    /* every hero's special now draws its own pattern */
    if(SHAPE==='ring'){ for(let k=0;k<16;k++){ const a=k/16*6.283; fx('fx_ice',h.x+Math.sin(a)*R0*0.9,0.9,h.z+Math.cos(a)*R0*0.9,R0*0.5,0.5,col,{grow:1.1}); } }
    else if(SHAPE==='bolts'){ for(let k=0;k<9;k++){ const a=k/9*6.283, r=R0*rand(0.35,0.95);
        fx('fx_bolt',h.x+Math.sin(a)*r,2.6,h.z+Math.cos(a)*r,R0*0.8,0.4,col,{grow:1.3}); spawnParticles(h.x+Math.sin(a)*r,3.4,h.z+Math.cos(a)*r,3,col,2,0.3,1.2,-14); } }
    else if(SHAPE==='cross'){ for(let k=0;k<4;k++){ const a=k/4*6.283+0.785; for(let q=1;q<=5;q++) fx('fx_slash',h.x+Math.sin(a)*R0*q/5,1.1,h.z+Math.cos(a)*R0*q/5,R0*0.55,0.4,col,{grow:1.1}); } }
    else if(SHAPE==='wave'){ for(let q=1;q<=4;q++) fx('fx_splash',h.x,0.7,h.z,R0*0.5*q,0.5,col,{flat:true,grow:1.4}); }
    else if(SHAPE==='rain'){ for(let k=0;k<14;k++){ const a=Math.random()*6.283, r=R0*Math.sqrt(Math.random());
        spawnParticles(h.x+Math.sin(a)*r,7,h.z+Math.cos(a)*r,2,col,1,0.45,1.1,-20); fx('fx_glow',h.x+Math.sin(a)*r,0.6,h.z+Math.cos(a)*r,R0*0.35,0.4,col,{grow:1.2}); } }
    else if(SHAPE==='orbit'){ for(let k=0;k<12;k++){ const a=k/12*6.283+TIME; fx('fx_glow',h.x+Math.sin(a)*R0*0.75,1.4+Math.sin(a*2)*0.6,h.z+Math.cos(a)*R0*0.75,R0*0.4,0.55,col,{grow:1.15}); } }
    else if(SHAPE==='spiral'){ for(let k=0;k<18;k++){ const a=k*0.72, r=R0*k/18; fx('fx_dust',h.x+Math.sin(a)*r,0.8+k*0.1,h.z+Math.cos(a)*r,R0*0.3,0.45,col,{grow:1.2}); } }
    const m={inferno:'fx_fire',flame:'fx_fire',frost:'fx_ice',storm:'fx_bolt',wave:'fx_splash',quake:'fx_dust',slash:'fx_slash',shadow:'fx_slash',arrows:'fx_glow',stars:'fx_glow',spirits:'fx_glow',web:'fx_ice',venom:'fx_splash',void:'fx_seal',gale:'fx_slash',seal:'fx_seal'}[K]||'fx_glow';
    for(let k=0;k<7;k++){ const a=k/7*6.3+rand(-0.2,0.2), r=R0*rand(0.3,0.85);
      fx(m,h.x+Math.sin(a)*r,1.2,h.z+Math.cos(a)*r,R0*0.75,0.55,col,{grow:1.1}); }
    fx('fx_glow',h.x,1.6,h.z,R0*0.7,0.5,0xFFFFFF,{grow:1.3}); }
  { const UV=UEL||h.vel; if(UV){ const k=EL_HX[UV]||'hx_'+(UV==='ice'?'ice':UV);   /* the hero's element blooms across the whole blast */
    fx(k,h.x,1.8,h.z,R0*0.5,0.6,0xFFFFFF,{grow:1.2});
    for(let q=0;q<10;q++){ const a=q/10*6.283+rand(-0.15,0.15), r=R0*rand(0.45,0.85); fx(k,h.x+Math.sin(a)*r,1.4,h.z+Math.cos(a)*r,R0*0.17,0.5,0xFFFFFF,{grow:1.25}); } } }
  popText(h.x,3.2,h.z,U0.name.toUpperCase(),'crit'); toast(U0.name+'!',1.4);
  sfx('ult'); sfx(UEL==='ice'||U0.freeze?'ice':UEL==='bolt'||U0.chain?'zap':UEL==='fire'||U0.burn?'fire':'magic');
}
const ultRing=(()=>{ const m=new T.Mesh(new T.RingGeometry(0.55,1,48),new T.MeshBasicMaterial({color:0xFFFFFF,transparent:true,opacity:0.8,depthWrite:false,side:T.DoubleSide}));
  m.rotation.x=-Math.PI/2; m.visible=false; m.renderOrder=6; scene.add(m); return m; })();

function ultBurst(x,z,kind,col,R0){
  const ring=(n,r,c,sp,life,size,grav)=>{ for(let k=0;k<n;k++){ const a=k/n*Math.PI*2; spawnParticles(x+Math.sin(a)*r,1,z+Math.cos(a)*r,1,c,sp,life,size,grav); } };
  switch(kind){
    case 'arrows': for(let k=0;k<70;k++){ const a=rand(0,6.3), r=rand(1,R0); spawnParticles(x+Math.sin(a)*r,rand(5,8),z+Math.cos(a)*r,1,0xFFE27A,0.6,0.55,1.5,-26); } ring(30,R0*0.7,col,3,0.5,1.1,-4); break;
    case 'slash': for(let q=0;q<4;q++){ const a0=rand(0,6.3); for(let k=0;k<26;k++){ const a=a0+k/26*2.2, r=R0*(0.35+0.6*k/26); spawnParticles(x+Math.sin(a)*r,1.1,z+Math.cos(a)*r,1,q%2?0xFFFFFF:col,1.2,0.4,1.5,0); } } break;
    case 'seal': for(let q=1;q<=3;q++) ring(34,R0*q/3,q%2?col:0xFFFFFF,0.6,0.8,1.2,0.5); for(let k=0;k<20;k++) spawnParticles(x,rand(0.5,5),z,1,col,1.5,0.9,1.3,1.2); break;
    case 'shadow': for(let k=0;k<50;k++){ const a=rand(0,6.3), r=rand(0.5,R0); spawnParticles(x+Math.sin(a)*r,rand(0.5,2.5),z+Math.cos(a)*r,1,k%3?col:0x1A1422,7,0.4,1.6,0); } break;
    case 'gale': for(let q=0;q<80;q++){ const a=q*0.6, r=R0*q/80; spawnParticles(x+Math.sin(a)*r,0.8+q*0.03,z+Math.cos(a)*r,1,q%3?col:0xFFFFFF,2.5,0.7,1.3,0.4); } break;
    case 'inferno': for(let q=0;q<14;q++){ const a=q/14*6.3, r=R0*0.75; for(let k=0;k<7;k++) spawnParticles(x+Math.sin(a)*r,0.4+k*0.7,z+Math.cos(a)*r,1,k>4?0xFFE27A:col,1.6,0.8,1.7,2.5); } ring(40,1.5,0xFF7A2A,6,0.6,1.6,-2); break;
    case 'frost': for(let q=0;q<16;q++){ const a=q/16*6.3, r=R0*0.8; for(let k=0;k<5;k++) spawnParticles(x+Math.sin(a)*r,0.3+k*0.55,z+Math.cos(a)*r,1,k%2?0xFFFFFF:col,0.8,1.1,1.5,0.2); } for(let k=0;k<50;k++){ const a=rand(0,6.3),r=rand(0,R0); spawnParticles(x+Math.sin(a)*r,rand(3,6),z+Math.cos(a)*r,1,0xDFF8FF,0.5,1.4,1.1,-4); } break;
    case 'wave': for(let q=1;q<=4;q++) ring(46,R0*q/4,q%2?col:0xFFFFFF,3.5,0.75,1.6,-1.5); break;
    case 'quake': for(let k=0;k<60;k++){ const a=rand(0,6.3), r=rand(0.5,R0); spawnParticles(x+Math.sin(a)*r,0.2,z+Math.cos(a)*r,1,k%4?col:0x8C7A56,rand(5,11),0.9,2,-11); } ring(28,R0*0.5,0xC8A46E,4,0.7,2.2,-8); break;
    case 'storm': for(let q=0;q<12;q++){ const a=rand(0,6.3), r=rand(2,R0); for(let k=0;k<12;k++) spawnParticles(x+Math.sin(a)*r+rand(-0.3,0.3),7-k*0.55,z+Math.cos(a)*r,1,k<3?0xFFFFFF:col,0.4,0.35,1.5,0); } ring(36,R0*0.8,0xFFF27A,3,0.5,1.3,0); break;
    case 'web': for(let q=0;q<18;q++){ const a=q/18*6.3; for(let k=0;k<12;k++){ const r=R0*k/12; spawnParticles(x+Math.sin(a)*r,0.9,z+Math.cos(a)*r,1,0xF2F2F8,0.4,1.2,1.1,0.1); } } ring(30,R0*0.6,col,1,1,1.4,0); break;
    case 'spirits': for(let q=0;q<26;q++){ const a=rand(0,6.3), r=rand(1,R0); for(let k=0;k<3;k++) spawnParticles(x+Math.sin(a)*r,0.6+k*0.8,z+Math.cos(a)*r,1,k?col:0xFFFFFF,1.1,1.5,1.4,1.6); } break;
    case 'venom': for(let q=0;q<8;q++){ const a=q/8*6.3; for(let k=0;k<16;k++){ const r=R0*k/16; spawnParticles(x+Math.sin(a)*r,1+Math.sin(k*0.6)*0.8,z+Math.cos(a)*r,1,k%2?col:0xBFE36A,1,0.7,1.6,0.5); } } break;
    case 'void': for(let q=1;q<=3;q++) ring(40,R0*q/3,q===2?0x1A1422:col,-2,0.9,1.8,0.3); for(let k=0;k<40;k++){ const a=rand(0,6.3),r=R0; spawnParticles(x+Math.sin(a)*r,rand(0.5,4),z+Math.cos(a)*r,1,col,-5,0.8,1.5,0); } break;
    case 'stars': for(let k=0;k<70;k++){ const a=rand(0,6.3), r=rand(0,R0); spawnParticles(x+Math.sin(a)*r,rand(6,10),z+Math.cos(a)*r,1,k%3?col:0xFFFFFF,0.5,0.9,1.7,-20); } ring(44,R0*0.85,0xFFFFFF,2,0.8,1.4,-1); break;
    default: ring(60,1.2,col,R0*1.3,0.85,1.7,-3);
  }
  spawnParticles(x,1.4,z,30,0xFFFFFF,6,0.6,1.5,-4);
}

/* ================================================================ update */
function update(dt){
  G.time+=dt; G.frame=(G.frame|0)+1; if(G.ally) updateAlly(dt); const h=G.hero;
  // hero
  if(!h.alive){ h.respawn-=dt; hero.g.visible=false;
    if(h.respawn<=0){ h.alive=true; h.hp=h.max; h.x=0; h.z=6; h.vx=h.vz=0; hero.g.visible=true; spawnParticles(h.x,0.5,h.z,20,0xFFE27A,5,0.5,1,-8); } }
  else {
    const i=readInput(), wx=RIGHT.x*i.x+DOWN.x*i.y, wz=RIGHT.z*i.x+DOWN.z*i.y, k=1-Math.exp(-dt*13), pvx=h.vx, pvz=h.vz;
    h.vx+=(wx*MOD('heroSpd')*G.heroDef.speed*SQUAD_SPEED*(PASS('nue')?1.15:1)*(PASS('kamaitachi')?1.25:1)*(PASS('raiju')?1.3:1)*(PASS('fujin')?1.35:1)*PG('speed')-h.vx)*k; h.vz+=(wz*MOD('heroSpd')*G.heroDef.speed*SQUAD_SPEED*(PASS('nue')?1.15:1)*(PASS('kamaitachi')?1.25:1)*(PASS('raiju')?1.3:1)*(PASS('fujin')?1.35:1)*PG('speed')-h.vz)*k; h.ax=((h.vx-pvx)*RIGHT.x+(h.vz-pvz)*RIGHT.z)/Math.max(dt,1e-3);
    h.x+=h.vx*dt; h.z+=h.vz*dt; const dk=Math.hypot(h.x-KEEP.x,h.z-KEEP.z); if(dk>25){ h.x=KEEP.x+(h.x-KEEP.x)/dk*25; h.z=KEEP.z+(h.z-KEEP.z)/dk*25; }
    const was=h.moving; h.moving=Math.hypot(h.vx,h.vz)>0.5; if(was&&!h.moving) G.wob.v+=1.1;
    const HD=G.heroDef;
    h.rt-=dt; if(h.rt<=0){ h.rt=0.2; h.target=nearestEnemy(h.x,h.z,HD.range); } if(h.target&&h.target.dead) h.target=null;
    h.cd-=dt;
    if(h.target){ h.rot=lerpAngle(h.rot,Math.atan2(h.target.x-h.x,h.target.z-h.z),1-Math.exp(-dt*14));
      if(h.cd<=0){ h.cd=HD.cd; h.atk=0.9; heroAttack(h,HD); } }
    else if(h.moving) h.rot=lerpAngle(h.rot,Math.atan2(h.vx,h.vz),1-Math.exp(-dt*12));
    else h.rot=lerpAngle(h.rot,CAMROT,1-Math.exp(-dt*4));
    h.flash=Math.max(0,h.flash-dt*8); h.atk=Math.max(0,(h.atk||0)-dt*3.5); if(h.hp<h.max) h.hp=Math.min(h.max,h.hp+dt*3);
    // armory proximity
    if(G.armory){ const near=Math.hypot(h.x-G.armory.x,h.z-G.armory.z)<1.7&&!h.moving;
      if(near&&!G.armDismissed) openArmory(); if(Math.hypot(h.x-G.armory.x,h.z-G.armory.z)>2.4){ if(G.armOpen&&!G.armRemote) closeArmory(); G.armDismissed=false; } }
  }
  const L=G.lean, Wb=G.wob, leanT=clamp(-h.ax*0.018,-0.5,0.5);
  L.v+=(-(L.x-leanT)*42-L.v*8.5)*dt; L.x+=L.v*dt; Wb.v+=(-Wb.x*65-Wb.v*3.2)*dt; Wb.x+=Wb.v*dt;

  // squad
  const cx=h.alive?h.x:0, cz=h.alive?h.z:6;
  if(!G.sortT||G.sortT<=0){ G.units.sort((a,b)=>CLS[a.cls].order-CLS[b.cls].order); G.sortT=0.5; } G.sortT-=dt;
  for(let i=0;i<G.units.length;i++){
    const u=G.units[i], D=CLS[u.cls], o=slotOffset(i), tx=cx+o.x, tz=cz+o.z, rankMul=1+0.25*u.rank;
    u.flash=Math.max(0,u.flash-dt*8); u.atk=Math.max(0,(u.atk||0)-dt*2.4); u.cd-=dt; u.hp=Math.min(u.max,u.hp+dt*1.5);
    let mx=tx-u.x, mz=tz-u.z, speed=MOD('squadSpd')*D.speed*SQUAD_SPEED, chase=null;
    if(MELEE_CLS.includes(u.cls)){
      /* v83: melee troops CHARGE. They spot foes up to MELEE_AGGRO away (was 4.5), may leave the hero by up to
         MELEE_LEASH (was 7.5), sprint at double speed with a dust trail until in reach, lunge into every blow
         with a slash arc, then jog back to their slot once the foe falls. */
      u.rt-=dt; if(u.rt<=0){ u.rt=0.2; const keep=u.target&&!u.target.dead&&Math.hypot(u.target.x-cx,u.target.z-cz)<MELEE_LEASH?u.target:null;
        const e=keep||nearestEnemy(u.x,u.z,MELEE_AGGRO), nt=(e&&Math.hypot(e.x-cx,e.z-cz)<MELEE_LEASH)?e:null;
        if(nt&&nt!==u.target&&Math.hypot(nt.x-u.x,nt.z-u.z)>D.range+1.2) u.charge=1; u.target=nt; }
      if(u.target&&!u.target.dead){ chase=u.target; mx=chase.x-u.x; mz=chase.z-u.z; const d=Math.hypot(mx,mz)-chase.rad*0.6;
        if(d>D.range+0.4&&u.charge){ speed*=MELEE_CHARGE; u.dustT=(u.dustT||0)-dt; if(u.dustT<=0){ u.dustT=0.11; spawnParticles(u.x,0.15,u.z,1,0xD9CBA8,1.2,0.35,0.9,0.6); } } else if(d<=D.range) u.charge=0;
        if(d<=D.range){ mx=mz=0; u.rot=lerpAngle(u.rot,Math.atan2(chase.x-u.x,chase.z-u.z),0.4);
          if(u.cd<=0){ u.cd=MOD('squadCd')*D.cd; u.atk=1; const dmg=D.dmg*rankMul*(1+0.15*(G.gear[u.cls]||0))*(u.rally>0?1.25:1)*(u.cls==='yari'?1.1:1)*troopMul(u.cls); if(D.knock&&chase.cls!=='boss'){ const dx=chase.x-u.x,dz=chase.z-u.z,dd=Math.hypot(dx,dz)||1; chase.x+=dx/dd*D.knock; chase.z+=dz/dd*D.knock; chase.stunT=Math.max(chase.stunT,0.5); }
            if(D.pull&&chase.cls!=='boss'){ const dx=u.x-chase.x,dz=u.z-chase.z,dd=Math.hypot(dx,dz)||1; chase.x+=dx/dd*1.6; chase.z+=dz/dd*1.6; chase.slowT=Math.max(chase.slowT,1.2); chase.slowF=Math.max(chase.slowF,0.4); }
            { let dm=dmg; if(Math.random()<critOf(u.cls)){ dm*=critX(u.cls); popText(chase.x,2.3,chase.z,'CRIT','crit'); }
              hitEnemy(chase,dm,u,D.el||arrowEl()); if(TTYPE[u.cls]==='oni'&&U('oni2')) oniQuake(chase,dm,u);
              if(D.cleave){ let n=0; eachEnemyNear(chase.x,chase.z,3,o2=>{ if(n>=D.cleave||o2===chase||o2.dead||Math.hypot(o2.x-chase.x,o2.z-chase.z)>2.4) return; hitEnemy(o2,dm*0.8,u,null,1); n++; });
                fx('fx_slash',chase.x,1.1,chase.z,4.2,0.25,0xFFFFFF,{rot:-Math.atan2(chase.x-u.x,chase.z-u.z)+Math.PI/2,grow:0.6}); } } sfx('slash');
            { const dx=chase.x-u.x, dz=chase.z-u.z, dd=Math.hypot(dx,dz)||1, room=dd-chase.rad*0.6-0.35;   /* lunge into the blow and show the cut */
              if(room>0){ const l=Math.min(0.32,room); u.x+=dx/dd*l; u.z+=dz/dd*l; }
              if(!D.cleave) fx('fx_slash',u.x+dx/dd*0.9,1.0,u.z+dz/dd*0.9,1.7,0.18,TTYPE[u.cls]==='oni'?0xFFB37A:0xFFFFFF,{rot:-Math.atan2(dx,dz)+Math.PI/2,grow:0.5}); }
            spawnParticles(chase.x,1,chase.z,4,D.el==='ice'?0xBFEFFF:0xFFFFFF,4,0.2,0.9,0);
            if(U('blade2')&&TTYPE[u.cls]==='sword'){ let n=0; for(const o2 of G.enemies){ if(n>=2) break; if(o2.dead||o2===chase) continue; if(Math.hypot(o2.x-chase.x,o2.z-chase.z)<1.8){ hitEnemy(o2,dmg*0.7,u,null,1); n++; } } } } } }
    } else if(u.cls==='ninja'){
      if(u.st==='idle'){ if(u.cd<=0){ let best=null,bs=-1; for(const e of G.enemies){ if(e.dead) continue; const d=Math.hypot(e.x-u.x,e.z-u.z); const score=(e.cls==='boss'&&d<12)?1e6:(d<8?e.max:-1); if(score>bs){ bs=score; best=e; } } if(best&&bs>0){ u.target=best; u.st='dash'; } } }
      if(u.st==='dash'){ const e=u.target; if(!e||e.dead){ u.st='back'; } else { mx=e.x-u.x; mz=e.z-u.z; speed=16*SQUAD_SPEED; const d=Math.hypot(mx,mz);
        if(d<e.rad+0.7){ const crit=Math.random()<Math.min(0.9,critOf('ninja')+0.15*G.gear.ninja); const mul=crit?(U('blade3')?3.5:2.5):1; const dmg=D.dmg*rankMul*mul*troopMul('ninja');
          hitEnemy(e,dmg,u,arrowEl()); if(crit){ popText(e.x,2.3,e.z,'CRIT','crit'); sfx('crit'); } spawnParticles(e.x,1,e.z,8,0xB04FD6,5,0.3,1,0); sfx('slash'); u.atk=1; u.cd=MOD('squadCd')*D.cd; u.st='back'; } } }
      if(u.st==='back'){ speed=12*SQUAD_SPEED; if(Math.hypot(tx-u.x,tz-u.z)<0.6) u.st='idle'; }
    } else {
      u.rt-=dt; if(u.rt<=0){ u.rt=0.25; u.target=nearestEnemy(u.x,u.z,D.range); } if(u.target&&u.target.dead) u.target=null;
      if(u.target&&u.cd<=0){
        u.cd=D.cd*rand(1,1.1); u.atk=1;
        if(u.cls==='archer'||u.cls==='teppo'||u.cls==='falcon'){ const dmg=D.dmg*rankMul*(1+0.25*(G.gear[u.cls]||0)); fireArrow(u.x,1.0,u.z,u.target,dmg,u);
          if(u.cls==='teppo'){ spawnParticles(u.x,1.2,u.z,6,0xE8E8E8,2,0.5,1,1); sfx('zap'); }
          if(u.cls==='falcon'){ spawnParticles(u.x,1.4,u.z,5,0xC8A46E,3,0.4,1.1,0.6); }
          if(U('vol1')){ const o2=nearestEnemy(u.x,u.z,D.range,u.target); if(o2) fireArrow(u.x,1.0,u.z,o2,dmg*0.5,u); } }
        else if(u.cls==='miko'){ const heal=D.heal*(1+0.3*(G.gear.miko||0))*rankMul*healMul();
          for(const o of G.units) if(o!==u&&o.hp<o.max&&Math.hypot(o.x-u.x,o.z-u.z)<5) o.hp=Math.min(o.max,o.hp+heal);
          if(G.hero.alive&&Math.hypot(G.hero.x-u.x,G.hero.z-u.z)<5) G.hero.hp=Math.min(G.hero.max,G.hero.hp+heal);
          G.keepHp=Math.min(G.keepMax,G.keepHp+heal*0.5);
          spawnParticles(u.x,1.4,u.z,10,0xFFE9A8,3,0.6,1,2); sfx('rank'); if(u.target) hitEnemy(u.target,D.dmg*rankMul*troopMul('miko'),u,arrowEl()); }
        else if(u.cls==='kabuki'){ const D2=CLS.kabuki, dmg=D2.dmg*rankMul*(1+0.3*(G.gear.kabuki||0))*troopMul('kabuki'), KR=D2.aoe*spiritRad('kabuki');
          for(const e of G.enemies){ if(e.dead) continue; const d=Math.hypot(e.x-u.target.x,e.z-u.target.z); if(d<KR+e.rad*0.5){ hitEnemy(e,dmg,u,arrowEl(),1); e.slowT=Math.max(e.slowT,1.5); e.slowF=Math.max(e.slowF,0.3); } }
          for(const o of G.units) if(Math.hypot(o.x-u.x,o.z-u.z)<6){ o.rally=1.2; if(U('spirit2')) o.hp=Math.min(o.max,o.hp+6*healMul()); }
          for(let q=0;q<14;q++){ const a=q/14*6.3; spawnParticles(u.target.x+Math.sin(a)*D2.aoe*0.7,1,u.target.z+Math.cos(a)*D2.aoe*0.7,1,0xF7B6D2,2,0.5,1.2,0.4); } sfx('slash'); }
        else if(u.cls==='foxmage'){ const dm=D.dmg*rankMul*(1+0.3*(G.gear.foxmage||0))*troopMul('foxmage'); const t2=nearestEnemy(u.target.x,u.target.z,6,u.target)||u.target;
          for(const tg of [u.target,t2]){ const d=Math.hypot(tg.x-u.x,tg.z-u.z); G.orbs.push({sx:u.x,sy:1.4,sz:u.z,tx:tg.x,tz:tg.z,t:0,dur:Math.max(0.3,d/12),src:u,dmg:dm,rad:D.aoe*spiritRad('foxmage'),burn:dm*0.15,fox:true,el:arrowEl()}); }
          spawnParticles(u.x,1.4,u.z,6,0x6FE3FF,2,0.35,1.1,1); sfx('fire'); }
        else if(u.cls==='shugen'){ const d=Math.hypot(u.target.x-u.x,u.target.z-u.z), dm=D.dmg*rankMul*(1+0.3*(G.gear.shugen||0))*troopMul('shugen');
          G.orbs.push({sx:u.x,sy:1.3,sz:u.z,tx:u.target.x,tz:u.target.z,t:0,dur:Math.max(0.3,d/13),src:u,dmg:dm,rad:D.aoe*spiritRad('shugen'),burn:dm*0.2,flame:true}); sfx('fire'); }
        else if(u.cls==='taiko'){ const dm=D.dmg*rankMul*(1+0.3*(G.gear.taiko||0))*troopMul('taiko'); let n=0;
          eachEnemyNear(u.x,u.z,D.aoe+1,e=>{ if(e.dead||Math.hypot(e.x-u.x,e.z-u.z)>D.aoe+e.rad*0.5) return; hitEnemy(e,dm,u,'bolt',1); n++; });
          for(const o of G.units) if(Math.hypot(o.x-u.x,o.z-u.z)<6) o.rally=1.4;
          fx('fx_bolt',u.x,0.4,u.z,D.aoe*2,0.3,0xFFF27A,{flat:true,grow:0.8}); spawnParticles(u.x,1.1,u.z,10,0xFFF27A,4,0.35,1.2,0); sfx('zap'); }
        else if(u.cls==='tanuki'){ const d=Math.hypot(u.target.x-u.x,u.target.z-u.z);
          G.orbs.push({sx:u.x,sy:1.4,sz:u.z,tx:u.target.x,tz:u.target.z,t:0,dur:Math.max(0.35,d/13),src:u,bomb:true,
            dmg:D.dmg*rankMul*(1+0.3*(G.gear.tanuki||0))*troopMul('tanuki'), rad:D.aoe*(1+0.15*(G.gear.tanuki||0))}); sfx('bow');
          if(U('vol1')){ const o2=nearestEnemy(u.x,u.z,D.range,u.target); if(o2) G.orbs.push({sx:u.x,sy:1.4,sz:u.z,tx:o2.x,tz:o2.z,t:0,dur:Math.max(0.35,Math.hypot(o2.x-u.x,o2.z-u.z)/13),src:u,bomb:true,dmg:D.dmg*rankMul*(1+0.3*(G.gear.tanuki||0))*troopMul('tanuki')*0.5,rad:D.aoe*0.8}); } }
        else { const d=Math.hypot(u.target.x-u.x,u.target.z-u.z); G.orbs.push({sx:u.x,sy:1.2,sz:u.z,tx:u.target.x,tz:u.target.z,t:0,dur:Math.max(0.3,d/14),src:u,
          dmg:D.dmg*rankMul*(1+0.3*G.gear.onmyoji)*troopMul('onmyoji'), rad:D.aoe*spiritRad('onmyoji')*(1+0.25*G.gear.onmyoji), el:arrowEl()}); sfx('magic'); }
      }
    }
    if(u.target&&!u.target.dead&&!chase) u.rot=lerpAngle(u.rot,Math.atan2(u.target.x-u.x,u.target.z-u.z),1-Math.exp(-dt*12));
    const d=Math.hypot(mx,mz);
    if(d>0.05){ const sp=chase||u.st==='dash'?speed:Math.min(d*8,speed*(d>4?1.4:1)); const step=Math.min(d,sp*dt); u.x+=mx/d*step; u.z+=mz/d*step; u.moving=sp>0.6;
      if(!(u.target&&!u.target.dead&&u.cls!=='samurai'&&u.cls!=='ninja')) u.rot=lerpAngle(u.rot,Math.atan2(mx,mz),1-Math.exp(-dt*10)); } else u.moving=false;
    if(!u.moving&&!(u.target&&!u.target.dead)) u.rot=lerpAngle(u.rot,CAMROT,1-Math.exp(-dt*4));
    if(h.alive){ const hx=u.x-cx, hz=u.z-cz, hd=Math.hypot(hx,hz), cl=heroClear()*0.85;   /* never stand on top of the hero */
      if(hd<cl){ const k=Math.min(1,dt*12)*(cl-hd), nx=hd>0.001?hx/hd:Math.sin(u.seed), nz=hd>0.001?hz/hd:Math.cos(u.seed); u.x+=nx*k; u.z+=nz*k; } }
  }
  for(const u of G.units) if(u.rally>0) u.rally-=dt;
  G.units=G.units.filter(u=>u.alive);
  if(PASS('kappa')) for(const un of G.units) un.hp=Math.min(un.max,un.hp+3*dt);
  if(PASS('ryujin')) for(const un of G.units) un.hp=Math.min(un.max,un.hp+5*dt);
  if(PASS('umibozu')) for(const un of G.units) un.hp=Math.min(un.max,un.hp+6*dt);
  if(PASS('kuzuryu')) for(const un of G.units) un.hp=Math.min(un.max,un.hp+10*dt);
  if(PG('heal',0)) for(const un of G.units) un.hp=Math.min(un.max,un.hp+PG('heal',0)*dt);
  if(PASS('baku')) for(const un of G.units) un.hp=Math.min(un.max,un.hp+14*dt);
  if(PASS('jorogumo')||PASS('yukionna')||PG('slow',0)) for(const e2 of G.enemies){ if(!e2.dead&&Math.hypot(e2.x-G.hero.x,e2.z-G.hero.z)<6){ e2.slowT=Math.max(e2.slowT,0.4); e2.slowF=Math.max(e2.slowF,e2.cls==='boss'?0.2:0.45); } }
  if(PASS('tsuchi')) for(const e2 of G.enemies){ if(!e2.dead&&Math.hypot(e2.x-G.hero.x,e2.z-G.hero.z)<5){ e2.slowT=Math.max(e2.slowT,0.4); e2.slowF=Math.max(e2.slowF,e2.cls==='boss'?0.15:0.3); } }
  v65Tick(dt); tutTick(dt);
  // recruitment
  for(let i=G.pending.length-1;i>=0;i--){ const p=G.pending[i]; p.t-=dt; if(p.t<=0){ if(cpUsed()+CLS[p.cls].cp<=G.cpCap&&G.units.length<UNIT_MAX){ spawnUnit(p.cls,p.x+rand(-0.6,0.6),p.z); spawnParticles(p.x,0.6,p.z,6,0xFFFFFF,3,0.4,0.8,-6); } G.pending.splice(i,1); } }
  for(const b of G.barracks){ const have=G.units.filter(u=>u.cls===b.cls).length+G.pending.filter(p=>p.cls===b.cls).length;
    const cap=G.barracks.filter(x=>x.cls===b.cls).reduce((s,x)=>s+x.cap,0);
    if(have<cap&&cpUsed()+CLS[b.cls].cp<=G.cpCap&&G.units.length<UNIT_MAX){ b.t-=dt; if(b.t<=0){ b.t=MOD('train')*CLS[b.cls].train*Math.max(0.4,1-0.07*PK('train')); spawnUnit(b.cls,b.x+rand(-0.5,0.5),b.z+1.5); } } }

  // towers
  for(const a of G.towerArchers){ a.atk=Math.max(0,(a.atk||0)-dt*2.4); a.rt-=dt; if(a.rt<=0){ a.rt=0.3; a.target=nearestEnemy(a.x,a.z,CFG.towerRange*(1+0.08*LV('t_range'))*fogMul(a)); } if(a.target&&a.target.dead) a.target=null; a.cd-=dt;
    if(!a.target) a.rot=lerpAngle(a.rot,CAMROT,1-Math.exp(-dt*3));
    if(a.target){ a.rot=lerpAngle(a.rot,Math.atan2(a.target.x-a.x,a.target.z-a.z),1-Math.exp(-dt*10));
      if(a.cd<=0){ a.atk=0.9; const tr=a.tower.tier-1, cannon=!!a.tower.cannon;
        const dmg=MOD('towerDmg')*CFG.towerDmg*(cannon?1.3*(1+0.10*PK('cannon'))*(1+0.12*LV('t_cannon')):1)*(1+0.08*PK('towerdmg'))*(PASS('kirin')?1.35:1)*PG('tower')*(1+0.5*tr)*(PASS('yuki')?1.2:1);
        a.cd=MOD('towerCd')*CFG.towerCd*(cannon?1.35:1)*Math.max(0.45,1-0.1*tr)/(1+0.1*LV('m_tower'))*rand(1,1.12);
        if(cannon){ const tg=a.target, d=Math.hypot(tg.x-a.x,tg.z-a.z), mz=cannonFire(a.tower,tg);
          { const g2=GS(); if(g2&&AUDIO_MODE>=1) try{ g2.sfx('shootCannon',{gain:0.7}); }catch(e){} } G.orbs.push({sx:mz?mz.x:a.x,sy:mz?mz.y:a.y+0.8,sz:mz?mz.z:a.z,tx:tg.x,tz:tg.z,t:0,dur:Math.max(0.35,d/14),src:null,bomb:true,ball:true,dmg,rad:(2.4+0.25*tr)*(1+0.06*LV('t_cannon'))}); sfx('slam'); }
        else { const br=a.tower.branch; if(br) a.cd*=BRANCHES[br].cd; fireArrow(a.x,a.y+0.9,a.z,a.target,dmg,null,br);
          if(U('vol3')){ const o2=nearestEnemy(a.x,a.z,CFG.towerRange*(1+0.08*LV('t_range'))*fogMul(a),a.target); if(o2) fireArrow(a.x,a.y+0.9,a.z,o2,dmg,null,br); } } } } }

  for(const id in G.towers){ const tw=G.towers[id]; if(tw.cannon) cannonAnim(tw,dt); }
  // enemies
  for(const e of G.enemies){
    if(e.dead) continue;
    e.flash=Math.max(0,e.flash-dt*10); e.atk=Math.max(0,e.atk-dt*2.6); e.cd-=dt;
    if(e.slowT>0) e.slowT-=dt; if(e.freezeT>0) e.freezeT-=dt; if(e.stunT>0) e.stunT-=dt;
    if(e.cls==='boss') bossTick(e,dt); else if(e.wbuff>0) e.wbuff-=dt;
    if(e.burnT>0){ e.burnT-=dt; if(e.cls==='boss'){ e.hp-=bossBurn(e,e.burnDps*dt); bossGate(e); } else e.hp-=e.burnDps*dt; e.burnFx-=dt; if(e.burnFx<=0){ e.burnFx=0.15; spawnParticles(e.x,e.cls==='boss'?2.5:1,e.z,1,0xFF7A2A,1.2,0.5,0.9,3); } if(e.hp<=0){ killEnemy(e,e.burnSrc); continue; } }
    if(e.freezeT>0||e.stunT>0){ e.moving=false; continue; }
    if(e.cls==='boss') updateBoss(e,dt); else updateGrunt(e,dt);
  }
  const en=G.enemies;
  for(let i=0;i<en.length;i++){ const a=en[i]; if(a.dead) continue; for(let j=i+1;j<en.length;j++){ const b=en[j]; if(b.dead) continue;
    const dx=b.x-a.x, dz=b.z-a.z, r=a.rad+b.rad, d2=dx*dx+dz*dz;
    if(d2<r*r&&d2>1e-6){ const d=Math.sqrt(d2), push=(r-d)*0.5, wa=a.cls==='boss'?0.1:0.5, wb=b.cls==='boss'?0.1:0.5; a.x-=dx/d*push*wa; a.z-=dz/d*push*wa; b.x+=dx/d*push*wb; b.z+=dz/d*push*wb; } } }
  for(const e of G.enemies) if(!e.dead) holdFenceLine(e);
  G.enemies=G.enemies.filter(e=>!e.dead);

  // telegraphs
  for(const tg of G.tgs){ tg.t+=dt; if(tg.t>=tg.dur){ tg.done=true; if(!tg.owner||!tg.owner.dead) resolveTg(tg); } }
  G.tgs=G.tgs.filter(t=>!t.done);

  // projectiles
  for(const ar of G.arrows){ ar.t+=dt;
    if(ar.el&&ar.target&&!ar.target.dead&&QL>=0.45&&Math.random()<0.75){ const u=Math.min(1,ar.t/ar.dur), x=lerp(ar.sx,ar.target.x,u), z=lerp(ar.sz,ar.target.z,u), y=lerp(ar.sy,1.2,u)+Math.sin(u*Math.PI)*1.2;
      const c=ar.el==='fire'?0xFF8A2E:ar.el==='ice'?0xBFEFFF:ar.el==='bolt'?0xFFF27A:0xFFFFFF; spawnParticles(x,y,z,1,c,0.6,ar.el==='bolt'?0.12:0.22,ar.el==='bolt'?0.8:1.1,ar.el==='fire'?2:0); }
    if(ar.t>=ar.dur){ ar.done=true; const tg=ar.target; if(tg&&!tg.dead){ hitEnemy(tg,ar.dmg,ar.src,ar.el,0,true);
      if(ar.branch==='frost'){ tg.slowT=Math.max(tg.slowT||0,2.2); tg.slowF=Math.max(tg.slowF||0,0.45); if(tg.cls!=='boss'&&Math.random()<0.18) tg.freezeT=Math.max(tg.freezeT||0,1.4); spawnParticles(tg.x,1.2,tg.z,4,0x9FE6FF,2,0.35,1,0); }
      if(ar.branch==='fire'){ tg.burnT=3; tg.burnDps=Math.max(tg.burnDps||0,ar.dmg*0.35); spawnParticles(tg.x,1.2,tg.z,4,0xFF7A2A,2,0.35,1,2); }
      if(ar.branch==='ballista'){ const dx=tg.x-ar.sx, dz=tg.z-ar.sz, L=Math.hypot(dx,dz)||1, ux=dx/L, uz=dz/L;
        eachEnemyNear(tg.x+ux*3,tg.z+uz*3,4.5,o=>{ if(o===tg) return; const px=o.x-tg.x, pz=o.z-tg.z, along=px*ux+pz*uz, side=Math.abs(px*uz-pz*ux);
          if(along>0&&along<6&&side<1.1+o.rad) hitEnemy(o,ar.dmg*0.75,ar.src,null,1,true); });
        fx('fx_slash',tg.x+ux*2,1.2,tg.z+uz*2,3.2,0.3,0xFFF0C8,{grow:1.3}); } } } }
  G.arrows=G.arrows.filter(a=>!a.done);
  /* enemy arrows and foxfire */
  for(const o of G.eshots){ o.t+=dt; const u=Math.min(1,o.t/o.dur); o.x=lerp(o.sx,o.tx,u); o.z=lerp(o.sz,o.tz,u); const y=1.2+Math.sin(u*Math.PI)*(o.kind==='arrow'?1.2:1.8);
    if(o.kind==='arrow') spawnParticles(o.x,y,o.z,1,0x3A2A1A,0.2,0.12,0.9,0); else { spawnParticles(o.x,y,o.z,2,o.kind==='poison'?0x9BE04A:0x7FD8FF,0.6,0.25,1.3,0.5); }
    if(u>=1&&!o.done){ o.done=true;
      if(o.aoe){ fx('fx_fire',o.tx,0.9,o.tz,o.aoe*2.2,0.4,o.kind==='poison'?0x9BE04A:0x7FD8FF,{grow:0.8}); for(const t of [G.hero,...G.units]){ if(t&&t.alive!==false&&Math.hypot(t.x-o.tx,t.z-o.tz)<o.aoe) damagePlayer(t,o.dmg*0.6); } }
      o.onHit(); } }
  G.eshots=G.eshots.filter(o=>!o.done);
  for(const o of G.orbs){ o.t+=dt; if(o.t>=o.dur){ o.done=true; { const hs=o.src&&o.src.isHero; fx(o.tex||(o.bomb||o.fox||o.flame?'fx_fire':'fx_splash'),o.tx,hs?0.15:0.9,o.tz,(o.rad||2)*(hs?1.5:2.4),0.4,o.col||(o.bomb||o.flame?0xFF9A3C:(o.fox?0x6FE3FF:0xC58CFF)),hs?{grow:0.6,flat:true}:{grow:0.9}); }
  if(o.bomb) EFX('blow',o.tx,0.3,o.tz,0.45); spawnParticles(o.tx,0.4,o.tz,o.bomb?24:(o.big?16:12),o.col||(o.bomb?0xFF9A3C:(o.fox?0x6FE3FF:0xC58CFF)),o.bomb?6:4.5,0.6,1.3,-4); if(o.bomb){ G.shake=Math.max(G.shake,0.12); sfx('slam'); } sfx('magic');
      for(const e of G.enemies){ if(e.dead) continue; if(Math.hypot(e.x-o.tx,e.z-o.tz)<o.rad+e.rad*0.5){ hitEnemy(e,o.dmg,o.src,o.burn?'fire':(o.el||null),1); if(o.burn){ e.burnT=3; e.burnDps=Math.max(e.burnDps||0,o.burn); } else { e.slowT=Math.max(e.slowT,1.2); e.slowF=Math.max(e.slowF,0.25); } } }
      if(U('spirit2')&&o.src&&TTYPE[o.src.cls]==='magic') for(const u of G.units) if(Math.hypot(u.x-o.sx,u.z-o.sz)<3.5) u.hp=Math.min(u.max,u.hp+6*healMul()); } }
  G.orbs=G.orbs.filter(o=>!o.done);

  // coins & ingots
  for(const c of G.coins){
    c.t+=dt;
    if(c.st===0){
      if(c.y>0.15||c.vy>0){ c.vy-=18*dt; c.x+=c.vx*dt; c.z+=c.vz*dt; c.y+=c.vy*dt;
        if(c.y<=0.15){ if(c.bounces<2&&Math.abs(c.vy)>2){ c.y=0.15; c.vy*=-0.35; c.vx*=0.5; c.vz*=0.5; c.bounces++; } else { c.y=0.15; c.vy=0; c.vx=c.vz=0; } } }
      c.spin+=dt*3;
      if(h.alive&&c.t>0.35&&Math.hypot(h.x-c.x,h.z-c.z)<CFG.pickupR*(1+0.15*PK('magnet'))){ c.st=1; c.t=0; c.sx=c.x; c.sy=c.y; c.sz=c.z; }
    } else if(c.st===1){
      if(!h.alive){ c.st=0; c.t=0; continue; }
      const top=stackTop(c.kind), u=Math.min(1,c.t/(c.dur||0.24)), e2=u*u;
      c.x=lerp(c.sx,top.x,e2); c.z=lerp(c.sz,top.z,e2); c.y=lerp(c.sy,top.y,e2)+Math.sin(u*Math.PI)*1.3; c.spin+=dt*14;
      if(u>=1){ c.done=true; if(c.kind==='ingot'){ G.ingots++; sfx('ingot',1+Math.min(G.ingots,30)/40); } else { G.stack+=Math.max(1,Math.round(MOD('coin'))); sfx('coin',1+Math.min(G.stack,240)/300); } Wb.v+=0.12; }
    } else if(c.st===2){
      if(c.t<0) continue; const u=Math.min(1,c.t/c.dur);
      c.x=lerp(c.sx,c.tx,u); c.z=lerp(c.sz,c.tz,u); c.y=lerp(c.sy,0.35,u*u)+Math.sin(u*Math.PI)*1.6; c.spin+=dt*16;
      if(u>=1){ c.done=true; if(Math.random()<0.4) spawnParticles(c.tx,0.3,c.tz,1,c.kind==='ingot'?0x9FD0FF:0xFFE27A,2.5,0.3,0.8,-6); }
    }
  }
  G.coins=G.coins.filter(c=>!c.done);

  // squad-wide collection: any squad member near a coin or ingot sends it to the hero's stacks
  G.collectT=(G.collectT||0)-dt;
  if(h.alive&&G.collectT<=0){ G.collectT=0.1; const R2=(2.4*(1+0.15*PK('magnet')))**2;
    for(const c of G.coins){ if(c.st!==0||c.t<0.35) continue;
      for(const u of G.units){ if((u.x-c.x)**2+(u.z-c.z)**2<R2){ c.st=1; c.t=0; c.sx=c.x; c.sy=c.y; c.sz=c.z; c.dur=clamp(Math.hypot(h.x-c.x,h.z-c.z)/22,0.24,0.6); break; } } } }

  // pads
  for(const p of G.pads){
    if(!p.active||p.done) continue;
    const on=h.alive&&Math.abs(h.x-p.x)<1.45&&Math.abs(h.z-p.z)<1.45, ing=p.cur==='ingot';
    if(on&&p.paid<p.cost&&(ing?G.ingots:G.stack)>0){
      p.standT+=dt; const rate=lerp(4,30,clamp(p.standT/1.5,0,1)); p.carry+=rate*dt;
      while(p.carry>=1&&p.paid<p.cost&&(ing?G.ingots:G.stack)>0){ p.carry-=1; p.paid++; const top=stackTop(p.cur==='ingot'?'ingot':'gold'); if(ing) G.ingots--; else G.stack--;
        G.coins.push({kind:ing?'ingot':'gold',st:2,x:top.x,y:top.y,z:top.z,sx:top.x,sy:top.y,sz:top.z,tx:p.x+rand(-0.5,0.5),tz:p.z+rand(-0.5,0.5),t:0,dur:0.3,spin:0}); sfx('deposit',1+p.paid/p.cost*0.6); }
    } else { p.standT=0; p.carry=0; }
    if(p.paid>=p.cost&&(on||p.cost===0||p.doneT>=0)){ if(p.doneT<0) p.doneT=0.32; p.doneT-=dt;
      if(p.doneT<=0){ p.done=true; p.active=false; p.doneT=-1; p.g.visible=false; p.el.style.display='none'; buildStructure(p);
        if((p.kind==='aup'&&acadCanLevel(p.target))||((p.kind==='tup'||p.kind==='lvl2'||(p.kind==='fup'&&(p.level||1)<2))&&(p.level||1)<5)){ p.level=(p.level||1)+1; p.cost=Math.round(p.cost*1.5); p.paid=0; p.done=false; p.active=false; p.shown=-1; activatePad(p); } } }
  }

  // fences
  for(const k in G.fences){ const f=G.fences[k]; f.shake=Math.max(0,f.shake-dt);
    if(f.built){ for(const pl of f.planks){ if(pl.delay>0) pl.delay-=dt; else pl.h=Math.min(1,pl.h+dt*5); } if(U('spirit3')&&f.hp<f.max) f.hp=Math.min(f.max,f.hp+8*dt); if(LV('f_hp')&&f.hp<f.max) f.hp=Math.min(f.max,f.hp+2*LV('f_hp')*dt); if(PASS('onmyoji')&&f.hp<f.max) f.hp=Math.min(f.max,f.hp+6*dt); } }

  // mine & forge
  const richMul=1+0.25*LV('m_rich');
  if(G.mine){ G.mine.t-=dt; if(G.mine.t<=0){ G.mine.t=1.5/richMul/(G.paceEco||1);
    if(h.alive){ const d=Math.hypot(h.x-G.mine.x,h.z-G.mine.z); G.coins.push({kind:'gold',st:1,x:G.mine.x,y:0.8,z:G.mine.z,sx:G.mine.x,sy:0.8,sz:G.mine.z,t:0,spin:0,dur:clamp(d/22,0.25,0.9)}); G.mineOut=(G.mineOut||0)+1; }
    else { let near=0; for(const c of G.coins) if(c.st===0&&Math.abs(c.x-G.mine.x)<3&&Math.abs(c.z-G.mine.z)<3) near++;
      if(near<24){ const a=rand(0,Math.PI*2); G.coins.push({kind:'gold',st:0,x:G.mine.x,y:0.6,z:G.mine.z,vx:Math.cos(a)*1.4,vy:4.5,vz:Math.sin(a)*1.4,t:0,bounces:0,spin:0}); } } } }
  if(G.forge){ const F=G.forge; F.t-=dt; if(F.t<=0){ F.t=2.2/richMul/(G.paceEco||1); if(F.pile<20) F.pile++; if(Math.random()<0.7) spawnParticles(F.x,1.3,F.z,3,0xFF8A2A,1.6,0.7,0.8,2); }
    const nearF=Math.hypot(h.x-F.x,h.z-(F.z+1.6))<2.6;
    if(h.alive&&F.pile>0){ F.give-=dt; if(F.give<=0){ F.give=nearF?0.07:0.5; F.pile--; const y=0.4+F.pile*0.17, d=Math.hypot(h.x-F.x,h.z-F.z);
      G.coins.push({kind:'ingot',st:1,x:F.x+1.2,y,z:F.z+1.4,sx:F.x+1.2,sy:y,sz:F.z+1.4,t:0,spin:0,dur:clamp(d/22,0.24,0.9)}); } } }

  // waves
  const W=G.waves, rate=G.stack>80?1.35:1; if(!tutHoldClock()) G.clock+=dt*rate;
  while(G.waveIdx<W.length&&G.clock>=W[G.waveIdx].t){ for(const g of W[G.waveIdx].g) G.spawners.push({type:g[0],lane:g[1],left:g[2],interval:g[3],timer:rand(0,0.3)}); if(W[G.waveIdx].sig) sigAnnounce(W[G.waveIdx].sig); G.waveIdx++; Music.stinger('wave'); }
  for(const s of G.spawners){ s.timer-=dt; if(s.timer<=0&&s.left>0){ spawnEnemy(s.type,s.lane); s.left--; s.timer=s.interval; } }
  G.spawners=G.spawners.filter(s=>s.left>0);
  if(G.waveIdx>0&&G.waveIdx<W.length&&G.spawners.length===0&&G.enemies.length===0&&!G.breaks[G.waveIdx]){
    G.breaks[G.waveIdx]=true; const bonus=Math.round((5+G.waveIdx*2)*(1+0.2*G.si)*MOD('waveBonus')); G.stack+=bonus;
    if(G.si>0&&(G.si<5?[0.25,0.5,0.75].map(f=>Math.round(G.waves.length*f)):[3,6,9]).includes(G.waveIdx)&&!G.cardWaves[G.waveIdx]){ G.cardWaves[G.waveIdx]=true; setTimeout(offerCards,700); } G.bonusTotal+=bonus; G.lastBreakBonus=bonus;
    G.breakT=5; $('breakCard').classList.add('show'); sfx('waveclear'); popText(h.x,2.8,h.z,'+'+bonus+' wave bonus','gold'); }

  // particles, tweens, ambience
  G.ambT-=dt; if(G.ambT<=0){ G.ambT=0.12; const th=THEMES[G.st.theme];
    const ax=G.focus.x+rand(-10,10), az=G.focus.z+rand(-12,8);
    if(G.st.theme==='volcano'||G.st.theme==='grave'||G.st.theme==='swamp'||G.st.theme==='cave'||G.st.theme==='eclipse'||G.st.theme==='mist') pushPart({x:ax,y:0.2,z:az,vx:rand(-0.3,0.3),vy:rand(0.5,G.st.theme==='volcano'?2:1),vz:rand(-0.3,0.3),life:3,max:3,size:G.st.theme==='swamp'?0.35:0.6,col:th.amb,grav:G.st.theme==='volcano'?0.2:0,rx:0,ry:0});
    else if(G.st.theme==='storm'){ for(let r=0;r<3;r++) pushPart({x:ax+rand(-4,4),y:rand(7,10),z:az+rand(-4,4),vx:-1.5,vy:-14,vz:0.5,life:0.8,max:0.8,size:0.35,col:th.amb,grav:0,rx:0,ry:0}); if(Math.random()<0.035){ G.flashT=0.35; sfx('slam'); } }
    else pushPart({x:ax,y:rand(6,9),z:az,vx:rand(0.3,0.9),vy:-rand(0.6,1.1),vz:rand(-0.2,0.3),life:6,max:6,size:st_amb_size(),col:th.amb,grav:0,rx:rand(0,3),ry:rand(0,3)}); }
  if(G.flashT>0){ G.flashT-=dt; hemi.intensity=(0.62+Math.max(0,G.flashT)*3)*LK; } else if(G.st.theme==='storm') hemi.intensity=0.55*LK;
  for(const pt of G.parts){ pt.life-=dt; pt.vy+=pt.grav*dt; pt.x+=pt.vx*dt; pt.y+=pt.vy*dt; pt.z+=pt.vz*dt; if(pt.y<0.05){ pt.y=0.05; pt.vy*=-0.3; pt.vx*=0.6; pt.vz*=0.6; } }
  { const P=G.parts; let w=0; for(let r=0;r<P.length;r++){ const q=P[r]; if(q.life>0) P[w++]=q; else if(PART_POOL.length<1200) PART_POOL.push(q); } P.length=w; if(_partRing>=w) _partRing=0; }
  for(const tw of G.tweens){ if(tw.delay>0){ tw.delay-=dt; continue; } tw.t+=dt; const u=Math.min(1,tw.t/tw.dur);
    if(tw.rise){ const p=tw.obj.position; if(!tw.dust){ tw.dust=1; spawnParticles(p.x,0.3,p.z,22,0xD8C8A8,3.2,0.9,1.3,-1.5); spawnParticles(p.x,0.5,p.z,8,0xB98A5A,4.5,0.7,0.8,-9); }
      const yv=Math.max(0.01,easeOutBack(u)*tw.to), xz=tw.to*(0.82+0.18*Math.min(1,u*1.4)); tw.obj.scale.set(xz,yv,xz);
      if(u>0.55&&tw.dust===1){ tw.dust=2; spawnParticles(p.x,0.2,p.z,10,0xEDE3CF,2.2,0.6,1,-1); } }
    else tw.obj.scale.setScalar(Math.max(0.01,easeOutBack(u)*tw.to)); if(u>=1) tw.done=true; }
  G.tweens=G.tweens.filter(t=>!t.done);
  if(G.armOpen){ G.armRefresh=(G.armRefresh||0)-dt; if(G.armRefresh<=0){ G.armRefresh=0.3; refreshArmoryStates(); } }

  G.ultCd=Math.max(0,(G.ultCd||0)-dt); G.sky2Cd=Math.max(0,(G.sky2Cd||0)-dt); updateSky(dt);
  { const HD=G.heroDef, h=G.hero; if(HD&&HD.spark&&h.alive){ G.sparkT=(G.sparkT||0)-dt;
      if(G.sparkT<=0){ G.sparkT=0.03; const c=HD.spark[(Math.random()*2)|0], a=Math.random()*6.283, r=rand(0.5,1.1), y=rand(0.3,2.7);
        spawnParticles(h.x+Math.cos(a)*r,y,h.z+Math.sin(a)*r,3,c,3,0.18,1.2,0);
        if(Math.random()<0.18){ const a2=a+rand(0.5,1.2); for(let q=0;q<4;q++){ const t=q/3; spawnParticles(h.x+Math.cos(a+(a2-a)*t)*r,y+rand(-0.3,0.3),h.z+Math.sin(a+(a2-a)*t)*r,1,c,0.6,0.12,0.8,0); } }
        if(Math.random()<0.05) fx('fx_bolt',h.x,1.4,h.z,2.6,0.2,c,{grow:1.15}); } } } updateETowers(dt); updateEvents(dt); updateStatusFx(dt); heroAura(dt); updateDayNight(dt);
  if(G.keepHp<=0) endStage(false);
  else if(G.bossesDown&&G.bossesDown>=(G.st.boss2?2:1)&&G.state==='play'){
    /* the stage boss is down: the remaining horde breaks and flees */
    if(!(G.cine&&G.cine.kind==='finale')){ const b=G.lastBoss||G.hero;
      for(const e of G.enemies){ if(!e.dead&&e.cls!=='boss'){ spawnParticles(e.x,1,e.z,6,0xFFE9A8,4,0.5,1.1,-6); e.dead=true; } }
      G.spawners.length=0; toast('The boss has fallen!',2.0); finale(b.x,b.z); } }
  else if(G.waveIdx>=W.length&&G.spawners.length===0){
    const threats=G.enemies.filter(e=>!e.dead&&e.cls!=='etreasure');
    if(threats.length===0){ for(const e of G.enemies) if(e.cls==='etreasure') e.dead=true; if(!(G.cine&&G.cine.kind==='finale')) finale(G.hero.x,G.hero.z); }
    else {
      /* after the last wave: tunnellers surface, and anything lingering far out is drawn toward the castle */
      G.cleanupT=(G.cleanupT||0)+dt;
      for(const e of threats){ if(e.burrow){ e.burrow=false; spawnParticles(e.x,0.6,e.z,14,0x8A6A44,5,0.5,1.3,-8); }
        if(G.cleanupT>12&&e.cls!=='boss'){ e.direct=true; e.speed=Math.max(e.speed,3.2); } }
      if(G.cleanupT>45&&threats.every(e=>e.cls!=='boss')){ for(const e of threats){ e.hp=0; killEnemy(e,null); } }
    } }
}
const st_amb_size=()=>G.st.theme==='snow'?0.7:0.55;
/* v69: the squad forms rings that start outside the hero's own footprint, so the hero always stands clear in the middle */
function heroClear(){ const H=((G&&G.heroDef&&G.heroDef.h)||2.2)*((G&&G._heroK)||1); return clamp(0.3*H+0.85,1.6,3.1); }   /* v84: a bigger hero keeps the squad a step further out */
/* v84: the typical soldier's drawn height (median over all troop types) and how many times taller the hero stands */
const HERO_TROOP_X=2; let _tref=0;
const troopRefH=()=>_tref||(_tref=(()=>{ const a=Object.keys(CLS).map(c=>sprH(UNIT_SPR[c]||c)).sort((x,y)=>x-y); return a[a.length>>1]||1.7; })());
const heroTop=()=>Math.max(G.heroDef.h,(G._hvis||0)*0.95);   /* where the coin stack and health bar sit above the hero */
function slotOffset(i){ const sp=0.9, r0=heroClear(); let k=0,start=0,cap=Math.max(6,Math.floor(Math.PI*2*r0/sp));
  while(i>=start+cap){ start+=cap; k++; cap=Math.max(6,Math.floor(Math.PI*2*(r0+k*sp)/sp)); }
  const r=r0+k*sp, a=((i-start)/cap)*Math.PI*2+k*0.5; return {x:Math.cos(a)*r,z:Math.sin(a)*r,ring:k+1,r}; }
function fenceNear(x,z,pad){ for(const k in G.fences){ const f=G.fences[k]; if(!f.built||f.hp<=0) continue;
    for(const g of f.segs) if(pointSegDist(x,z,g[0],g[1],g[2],g[3])<pad) return f; } return null; }
function moveEnemy(e,mx,mz,dt,onBlocked){
  const reach=e.rad+0.5;
  const f=fenceBlocking(e.x,e.z,e.x+mx*reach,e.z+mz*reach); if(f){ onBlocked(f); e.moving=false; return; }
  const sp=MOD('enSpd')*e.speed*(e.slowT>0?1-e.slowF:1), nx=e.x+mx*sp*dt, nz=e.z+mz*sp*dt;
  const f2=fenceBlocking(e.x,e.z,nx,nz)||fenceNear(nx,nz,e.rad*0.5+0.35); if(f2){ onBlocked(f2); e.moving=false; return; }
  e.x=nx; e.z=nz; e.moving=true; e.rot=lerpAngle(e.rot,Math.atan2(mx,mz),1-Math.exp(-dt*9));
}
/* hard wall check: undo any movement (including crowd shoving and knockback) that crossed a standing fence */
function holdFenceLine(e){
  if(e.px===undefined){ e.px=e.x; e.pz=e.z; return; }
  if(e.cls==='boss'){ const bf=fenceBlocking(e.px,e.pz,e.x,e.z); if(bf){ e.x=e.px; e.z=e.pz; } e.px=e.x; e.pz=e.z; return; }
  const f=fenceBlocking(e.px,e.pz,e.x,e.z);
  if(f){ e.x=e.px; e.z=e.pz; return; }
  const near=fenceNear(e.x,e.z,e.rad*0.5+0.3);
  if(near){ let bx=0,bz=0,bd=1e9;
    for(const g of near.segs){ const d=pointSegDist(e.x,e.z,g[0],g[1],g[2],g[3]); if(d<bd){ bd=d; const vx=g[2]-g[0],vz=g[3]-g[1],l=vx*vx+vz*vz;
      let t=l?((e.x-g[0])*vx+(e.z-g[1])*vz)/l:0; t=clamp(t,0,1); bx=g[0]+vx*t; bz=g[1]+vz*t; } }
    const dx=e.x-bx, dz=e.z-bz, d=Math.hypot(dx,dz)||1, push=(e.rad*0.5+0.32)-d;
    if(push>0){ e.x+=dx/d*push; e.z+=dz/d*push; } }
  e.px=e.x; e.pz=e.z;
}
function laneDir(e){ if(e.direct){ const dx=KEEP.x-e.x, dz=KEEP.z-e.z, d=Math.hypot(dx,dz)||1; return {mx:dx/d,mz:dz/d}; }
  const lane=LAYOUT.lanes[e.lane]; let wp=lane[e.wp], dx=wp[0]-e.x, dz=wp[1]-e.z, d=Math.hypot(dx,dz);
  if(d<1.0&&e.wp<lane.length-1){ e.wp++; wp=lane[e.wp]; dx=wp[0]-e.x; dz=wp[1]-e.z; d=Math.hypot(dx,dz); } return {mx:d?dx/d:0,mz:d?dz/d:0}; }
function nearestStructure(x,z){ let best=null, bd=1e9;
  for(const k in G.fences){ const f=G.fences[k]; if(!f.built||f.hp<=0) continue; const m=f.mid||f.segs[0]; const px=Array.isArray(m)?m[0]:m.x, pz=Array.isArray(m)?m[1]:m.z; const d=(px-x)**2+(pz-z)**2; if(d<bd){ bd=d; best={x:px,z:pz,fence:f}; } }
  for(const t of (G.etowers||[])){ const d=(t.x-x)**2+(t.z-z)**2; if(d<bd){ bd=d; best={x:t.x,z:t.z,et:t}; } }
  return best; }
function updateSpecial(e,dt){
  const D=EN[e.cls], sp=MOD('enSpd')*e.speed*(e.slowT>0?1-e.slowF:1);
  const go=(tx,tz,stop)=>{ const dx=tx-e.x, dz=tz-e.z, d=Math.hypot(dx,dz); if(d>stop){ e.x+=dx/d*sp*dt; e.z+=dz/d*sp*dt; e.rot=lerpAngle(e.rot,Math.atan2(dx,dz),0.25); e.moving=true; } else e.moving=false; return d; };
  if(D.treasure){
    if(e.exitX===undefined){ const a=Math.atan2(e.x-KEEP.x,e.z-KEEP.z)+Math.PI+rand(-0.6,0.6); e.exitX=KEEP.x+Math.sin(a)*46; e.exitZ=KEEP.z+Math.cos(a)*46; }
    if(Math.random()<dt*3) spawnParticles(e.x,1,e.z,1,0xFFD34D,2,0.5,1,-6);
    if(go(e.exitX,e.exitZ,1.5)<=1.5){ e.dead=true; e.escaped=true; toast('The treasure oni escaped!',1.6); }
    return true; }
  if(D.sapper){
    const tg=nearestStructure(e.x,e.z)||{x:KEEP.x,z:KEEP.z};
    if(Math.random()<dt*6) spawnParticles(e.x,2.2,e.z,1,0xFFB13B,1.5,0.3,0.8,3);
    if(go(tg.x,tg.z,1.6)<=1.6){ const B=D.blast*(1+0.08*G.si)*(G.diffMul||1);
      if(tg.fence) damageFence(tg.fence,B*2); else if(tg.et){ tg.et.hp-=B; tg.et.flash=1; } else G.keepHp-=B*0.6;
      for(const u of G.units) if(Math.hypot(u.x-e.x,u.z-e.z)<3) damagePlayer(u,B*0.3);
      fx('fx_fire',e.x,1,e.z,5,0.5,0xFF8A2A,{grow:1.4}); spawnParticles(e.x,1,e.z,22,0xFFB13B,7,0.6,1.4,-5); G.shake=Math.max(G.shake,0.35); sfx('slam');
      e.hp=0; killEnemy(e,null); }
    return true; }
  if(D.flier){
    const kd=go(KEEP.x,KEEP.z,2.9+e.rad);
    if(kd<=2.9+e.rad&&e.cd<=0){ e.cd=D.cd; e.atk=1; G.keepHp-=e.dmg; sfx('hit'); }
    return true; }
  if(D.tunnel&&e.burrow!==false){
    if(e.burrow===undefined) e.burrow=true;
    if(Math.random()<dt*8) spawnParticles(e.x,0.2,e.z,1,0x8A6A44,1.5,0.4,1.2,-6);
    const kd=go(KEEP.x,KEEP.z,0);
    if(kd<9){ e.burrow=false; fx('fx_dust',e.x,0.8,e.z,4,0.5,0xA88A62,{grow:1.3}); spawnParticles(e.x,0.6,e.z,18,0x8A6A44,5,0.5,1.3,-8); sfx('slam'); toast('A tunneller broke through!',1.2); }
    return true; }
  return false; }
function updateGrunt(e,dt){
  { const ED=EN[e.cls]; if(ED&&(ED.sapper||ED.flier||ED.treasure||(ED.tunnel&&e.burrow!==false))){ if(updateSpecial(e,dt)) return; } }
  if(e.mut){
    if(e.rage&&!e.raged&&e.hp<e.max*0.5){ e.raged=true; e.speed*=1.5; e.dmg*=1.6; spawnParticles(e.x,1.2,e.z,12,0xFF6A4A,5,0.5,1.5,0); popText(e.x,2.2,e.z,'ENRAGED','crit'); }
    if(e.healer&&(e.healT=(e.healT||0)-dt)<=0){ e.healT=1.2;
      for(const o of G.enemies){ if(o.dead||o===e) continue; if(Math.hypot(o.x-e.x,o.z-e.z)<5.5&&o.hp<o.max){ o.hp=Math.min(o.max,o.hp+o.max*0.06); spawnParticles(o.x,1.4,o.z,2,0x8CFFB4,1.5,0.5,1,1.5); } } }
    eliteTick(e,dt);
    if((e.auraT=(e.auraT||0)-dt)<=0){ e.auraT=0.12; spawnParticles(e.x+rand(-0.4,0.4),0.3,e.z+rand(-0.4,0.4),1,e.mutCol,0.9,0.6,1.3,1.4); }
  }
  const D=EN[e.cls];
  e.rt-=dt; if(e.rt<=0){ e.rt=0.3; e.target=nearestPlayer(e.x,e.z,D.aggro); } if(e.target&&!e.target.alive) e.target=null;
  if(D.healer&&(e.hT=(e.hT==null?rand(0.5,2):e.hT)-dt)<=0){ e.hT=2.6; let healed=0;   /* tide priestess: mends nearby foes */
    eachEnemyNear(e.x,e.z,6,o=>{ if(o.dead||o===e||o.cls==='boss'||o.hp>=o.max) return; o.hp=Math.min(o.max,o.hp+o.max*0.06); healed++; if(healed<6) spawnParticles(o.x,1.5,o.z,2,0x5FFFD0,1.4,0.5,1.1,1.4); });
    if(healed){ fx('fx_splash',e.x,0.3,e.z,7,0.5,0x5FFFD0,{flat:true,grow:0.6}); } }
  if(D.dasher){ e.dashCd=(e.dashCd==null?rand(1,3):e.dashCd)-dt;   /* frost ronin: sudden lunge at your units */
    if(e.dashT>0){ e.dashT-=dt; const tg=e.target; if(tg&&tg.alive!==false){ const dx=tg.x-e.x, dz=tg.z-e.z, d=Math.hypot(dx,dz);
        if(d>0.9+e.rad){ const st=Math.min(d,e.speed*6*dt); e.x+=dx/d*st; e.z+=dz/d*st; e.rot=Math.atan2(dx,dz); } }
      e.moving=true; if(Math.random()<0.6) spawnParticles(e.x,0.8,e.z,1,0xBFEFFF,1.2,0.35,1.1,0); return; }
    if(e.target&&e.dashCd<=0&&e.freezeT<=0&&e.stunT<=0){ const d=Math.hypot(e.target.x-e.x,e.target.z-e.z); if(d>2.4&&d<9){ e.dashT=0.38; e.dashCd=rand(3.5,5); e.cd=Math.min(e.cd,0.15); sfx('dash'); } } }
  const kd=Math.hypot(e.x-KEEP.x,e.z-KEEP.z), reach=0.55+e.rad+(D.range||0);
  const hitFence=f=>{ if(e.cd<=0){ e.cd=D.cd; e.atk=1; damageFence(f,e.dmg*(2+0.03*G.si)*(e.mut?1.5:1)); sfx('hit'); } };
  const strike=(tx,tz,onHit)=>{ e.cd=D.cd; e.atk=1;
    if(D.proj){ const dd=Math.hypot(tx-e.x,tz-e.z); G.eshots.push({x:e.x,z:e.z,sx:e.x,sz:e.z,tx,tz,t:0,dur:Math.max(0.2,dd/(D.proj==='arrow'?18:11)),kind:D.proj,aoe:D.aoe||0,dmg:e.dmg,onHit}); sfx(D.proj==='arrow'?'bow':'magic'); }
    else { if(D.range){ const a=Math.atan2(tx-e.x,tz-e.z); for(let q=1;q<=5;q++) spawnParticles(e.x+Math.sin(a)*q*0.45,1.1,e.z+Math.cos(a)*q*0.45,1,0xDDE6F0,0.6,0.18,1,0); } onHit(); } };
  if(e.target){ const dx=e.target.x-e.x, dz=e.target.z-e.z, d=Math.hypot(dx,dz);
    if(d>reach) moveEnemy(e,dx/d,dz/d,dt,hitFence);
    else { e.moving=false; e.rot=lerpAngle(e.rot,Math.atan2(dx,dz),0.3); if(e.cd<=0){ const tg=e.target; strike(tg.x,tg.z,()=>{ if(tg.alive!==false) damagePlayer(tg,e.dmg); }); } } }
  else if(kd<2.9+(D.range||0)){ e.moving=false; e.rot=lerpAngle(e.rot,Math.atan2(KEEP.x-e.x,KEEP.z-e.z),0.3);
    if(e.cd<=0){ strike(KEEP.x,KEEP.z,()=>{ G.keepHp-=e.dmg; spawnParticles(lerp(e.x,KEEP.x,0.6),1.4,lerp(e.z,KEEP.z,0.6),3,0xCFC6B6,3,0.4,1,-8); sfx('hit'); }); } }
  else { const {mx,mz}=laneDir(e); moveEnemy(e,mx,mz,dt,hitFence); }
}
const PAT_RANGE={slam:3.2,dash:10,volley:10,line:12,donut:4.8,summon:99,blink:99};
function segDist(px,pz,s){ const ax=s[0],az=s[1],bx=s[2],bz=s[3], vx=bx-ax, vz=bz-az, l2=vx*vx+vz*vz||1; const t=clamp(((px-ax)*vx+(pz-az)*vz)/l2,0,1); return Math.hypot(px-(ax+vx*t),pz-(az+vz*t)); }
function nearFenceOf(x,z,r){ let best=null,bd=r; for(const k in G.fences){ const f=G.fences[k]; if(!f.built||f.hp<=0) continue; for(const sg of f.segs){ const d=segDist(x,z,sg); if(d<bd){ bd=d; best=f; } } } return best; }
function bossWatchdog(e,dt){
  if(e._ls!==e.st){ e._ls=e.st; e.stateT=0; } else e.stateT=(e.stateT||0)+dt;
  if(e.st==='cast'&&e.stateT>4){ e.st='move'; e.stateT=0; }          /* a spell that never resolved */
  if(e.st==='recover'&&e.stateT>3){ e.st='move'; e.stateT=0; }
  if(e._wx===undefined){ e._wx=e.x; e._wz=e.z; e._wt=0; e._hp=e.hp; }
  e._wt+=dt;
  if(e._wt>=2.2){ const moved=Math.hypot(e.x-e._wx,e.z-e._wz), kd=Math.hypot(e.x-KEEP.x,e.z-KEEP.z);
    if(moved<0.5&&kd>4.6&&e.st!=='dash'){                            /* standing still, not at the castle */
      const f=nearFenceOf(e.x,e.z,6);
      if(f){ damageFence(f,Math.max(e.dmg*4,f.max*0.34)); e.atk=1; G.shake=Math.max(G.shake,0.3); sfx('slam');
        fx('fx_dust',e.x+Math.sin(e.rot)*1.8,0.8,e.z+Math.cos(e.rot)*1.8,5,0.5,0xC8BBA6,{grow:1.2}); }
      else { const {mx,mz}=laneDir(e); if(!fenceBlocking(e.x,e.z,e.x+mx*1.4,e.z+mz*1.4)){ e.x+=mx*1.4; e.z+=mz*1.4; } }
      e.st='move'; e.atkT=Math.min(e.atkT,0.2); }
    e._wx=e.x; e._wz=e.z; e._wt=0; } }
function updateBoss(e,dt){
  bossWatchdog(e,dt);
  const D=BOSSES[e.kind], enr=(e.phase||0)>=1||e.hp<e.max*0.4;
  if(e.st==='cast'){ e.moving=false; return; }
  if(e.st==='recover'){ e.timer-=dt; e.moving=false; if(e.timer<=0) e.st='move'; return; }
  if(e.st==='dash'){ const dx=e.dx2-e.x, dz=e.dz2-e.z, d=Math.hypot(dx,dz); const step=22*dt;
    if(d<=step){ e.x=e.dx2; e.z=e.dz2; e.st='recover'; e.timer=0.8; } else { const bf=fenceBlocking(e.x,e.z,e.x+dx/d*step,e.z+dz/d*step); if(bf){ damageFence(bf,140); e.st='recover'; e.timer=0.8; return; } e.x+=dx/d*step; e.z+=dz/d*step; spawnParticles(e.x,1,e.z,1,0x2A2433,2,0.4,1.2,0); } return; }
  e.atkT-=dt;
  e.rt-=dt; if(e.rt<=0){ e.rt=0.3; e.target=nearestPlayer(e.x,e.z,9); } if(e.target&&!e.target.alive) e.target=null;
  const next=D.patterns[e.pi%D.patterns.length];
  let aim=null, blocked=null;
  const kd=Math.hypot(e.x-KEEP.x,e.z-KEEP.z);
  if(e.target){ const dx=e.target.x-e.x, dz=e.target.z-e.z, d=Math.hypot(dx,dz);
    if(d<=PAT_RANGE[next]&&e.atkT<=0) aim=[e.target.x,e.target.z];
    else if(d>2.4) moveEnemy(e,dx/d,dz/d,dt,f=>{ blocked=f; }); else e.moving=false; }
  else if(kd<4.4){ e.moving=false; aim=[KEEP.x,KEEP.z]; }
  else { const {mx,mz}=laneDir(e); moveEnemy(e,mx,mz,dt,f=>{ blocked=f; }); }
  if(blocked){ e.blockT=(e.blockT||0)+dt;
    // a blocked boss tears at the fence directly instead of waiting for its next spell
    e.fenceCd=(e.fenceCd||0)-dt;
    if(e.fenceCd<=0){ e.fenceCd=0.8; e.atk=1; damageFence(blocked,e.dmg*1.8); G.shake=Math.max(G.shake,0.18); sfx('slam');
      fx('fx_dust',e.x+Math.sin(e.rot)*1.6,0.8,e.z+Math.cos(e.rot)*1.6,4,0.45,0xC8BBA6,{grow:1.1});
      spawnParticles(e.x+Math.sin(e.rot)*1.6,1,e.z+Math.cos(e.rot)*1.6,8,0x94643F,4,0.4,1.2,-6); }
    if(!aim) aim=[e.x+Math.sin(e.rot)*2.2,e.z+Math.cos(e.rot)*2.2]; }
  else e.blockT=0;
  if(!aim&&(e.stallT=(e.stallT||0)+dt)>1.2){ aim=[e.x+Math.sin(e.rot)*2.2,e.z+Math.cos(e.rot)*2.2]; e.atkT=Math.min(e.atkT,0); }
  if(aim) e.stallT=0;
  if(aim&&e.atkT<=0){ let pat=next;
    if(blocked||e.blockT>0.5){ const wall=['slam','donut','line','summon']; if(!wall.includes(pat)) pat=wall[e.pi%wall.length]; }
    castPattern(e,pat,aim[0],aim[1],enr); e.pi++; e.atkT=bossCadence(e,enr); if((e.phase||0)>=2&&e.pi%2===0&&pat!=='summon') furyBarrage(e); }
}
/* v93 step B - attack feel: a rune circle spins up under a boss while it winds up, the landing hit throws a shockwave,
   a slash arc, a short freeze and a camera punch, and the hero's special opens with a full-screen splash card. */
const RUNE_COL={kitsune:0xFF7AC8,yuki:0xBFF0FF,raijin:0xFFF27A,ryujin:0x6FE3FF,shogun:0xFF7A2A,kane:0xD6FF5A,susanoo:0x8FD0FF,amaterasu:0xFFD36A,izanami:0xC58CFF,
  gokaryu:0xFF8A2A,mizuchi:0x5FE6FF,genbu:0x7BFF9A,yamata:0xFFD24A,otori:0x8FB6FF,hitotsume:0xFFE27A,odokuro:0xC58CFF,mekaryu:0x5FFFF0,shishi:0x7BFFB8,oshiro:0xFFC24A};
function bossRune(e,delay,enr){ const D=BOSSES[e.kind]||{}, col=RUNE_COL[e.kind]||(enr?0xFF4A6A:0xFFB04A), r=Math.max(3.2,(D.rad||2)*2.6);
  fx('fx_seal',e.x,0.07,e.z,r,delay+0.35,col,{flat:true,spin:enr?2.6:1.6,grow:1.18});
  fx('fx_glow',e.x,0.09,e.z,r*0.7,delay+0.2,col,{flat:true,grow:1.4});
  G.camPunch=Math.max(G.camPunch||0,0.03); }
function bossImpact(tg,col){ const x=tg.shape==='rect'?tg.x+tg.dx*tg.len*0.6:tg.x, z=tg.shape==='rect'?tg.z+tg.dz*tg.len*0.6:tg.z, r=tg.r||3;
  fx('fx_seal',x,0.1,z,r*1.5,0.45,col,{flat:true,spin:4,grow:2.2});
  fx('fx_slash',x,1.6,z,Math.min(7,r*1.6),0.28,0xFFFFFF,{rot:rand(-0.6,0.6)});
  fx('fx_dust',x,0.6,z,r*1.3,0.6,0xE8D8C0,{grow:1.8});
  G.hitStop=Math.max(G.hitStop||0,0.06); G.camPunch=Math.max(G.camPunch||0,0.07); }
function ultCard(HD,U){ const L=document.body;   /* own layer: the cine layer blends in screen mode and would hide the dark banner */
  const c=document.createElement('div'), hex='#'+(U.col||0xFFE27A).toString(16).padStart(6,'0');
  c.className='ucard'; c.style.setProperty('--uc',hex);
  c.innerHTML=`<div class="ulines"></div><img src="${ART[HD.sprite]||ART.hero}" alt=""><b>${U.name||'Special'}</b>`;
  L.appendChild(c); setTimeout(()=>c.remove(),1100); }
{ const st=document.createElement('style'); st.textContent=
  '.ucard{position:fixed;left:0;right:0;top:34%;height:23vh;pointer-events:none;z-index:25;overflow:hidden;animation:ucIn 1.05s cubic-bezier(.2,.9,.2,1) forwards}'+
  '.ucard .ulines{position:absolute;inset:0;background:repeating-linear-gradient(100deg,transparent 0 18px,rgba(255,255,255,.22) 18px 21px),linear-gradient(90deg,rgba(20,14,30,.92),var(--uc) 160%);animation:ucLines .35s linear infinite;transform:skewY(-6deg) scaleY(1.2)}'+
  '.ucard img{position:absolute;left:0;bottom:-6%;height:118%;-webkit-mask-image:linear-gradient(90deg,#000 62%,transparent);mask-image:linear-gradient(90deg,#000 62%,transparent);animation:ucHero 1.05s cubic-bezier(.2,.9,.2,1) forwards}'+
  '.ucard b{position:absolute;right:5%;top:50%;transform:translateY(-50%) skewX(-10deg);font:900 clamp(26px,8vw,54px) "Nunito Sans",sans-serif;color:#fff;letter-spacing:.02em;text-shadow:0 3px 0 rgba(0,0,0,.45),0 0 18px var(--uc);white-space:nowrap}'+
  '@keyframes ucIn{0%{clip-path:inset(50% 0 50% 0);opacity:1}14%{clip-path:inset(0 0 0 0)}82%{clip-path:inset(0 0 0 0);opacity:1}100%{clip-path:inset(50% 0 50% 0);opacity:0}}'+
  '@keyframes ucHero{0%{transform:translateX(-60%)}22%{transform:translateX(0)}82%{transform:translateX(6%)}100%{transform:translateX(30%)}}'+
  '@keyframes ucLines{to{background-position:42px 0,0 0}}';
  document.head.appendChild(st); }
function castPattern(e,p,ax,az,enr){
  const D=BOSSES[e.kind], dx0=ax-e.x, dz0=az-e.z, d0=Math.hypot(dx0,dz0)||1, ux=dx0/d0, uz=dz0/d0, dmg=e.dmg;
  e.rot=Math.atan2(ux,uz); e.castKind=p; e.castT=0;
  const fin=(rec=0.8)=>()=>{ e.st='recover'; e.timer=rec; };
  e.st='cast'; const delay=enr?0.7:0.95; bossRune(e,delay,enr);
  if(p==='slam'){ const off=Math.min(2,d0); addTg({shape:'circle',x:e.x+ux*off,z:e.z+uz*off,r:D.slamR,dur:delay,dmg:dmg*1.2,owner:e,onDone:fin(),col:e.kind==='yuki'?0xBFF0FF:0xE2C28C}); e.castDur=delay; }
  else if(p==='dash'){ const len=10; addTg({shape:'rect',x:e.x,z:e.z,dx:ux,dz:uz,len,w:2.4,dur:0.8,dmg,owner:e,shake:0.25,sound:'dash',col:0x2A2433,
      onDone:()=>{ let ex=e.x+ux*len, ez=e.z+uz*len; for(let s=0.5;s<=len;s+=0.5){ const f=fenceBlocking(e.x+ux*(s-0.5),e.z+uz*(s-0.5),e.x+ux*s,e.z+uz*s); if(f){ damageFence(f,130); ex=e.x+ux*(s-0.8); ez=e.z+uz*(s-0.8); break; } }
        const dk=Math.hypot(ex-KEEP.x,ez-KEEP.z); if(dk<2.8){ ex=KEEP.x+(ex-KEEP.x)/dk*2.8; ez=KEEP.z+(ez-KEEP.z)/dk*2.8; } e.dx2=ex; e.dz2=ez; e.st='dash'; }}); e.castDur=0.8; }
  else if(p==='volley'){ for(let k=0;k<5;k++){ const a=rand(0,Math.PI*2), r=k?rand(1.5,3.8):0; addTg({shape:'circle',x:ax+Math.cos(a)*r,z:az+Math.sin(a)*r,r:1.6,dur:0.9+k*0.12,dmg:dmg*0.8,owner:e,shake:0.15,sound:'fire',col:0x6FE3FF,keepDmg:8,fenceDmg:40,onDone:k===4?fin(0.5):null}); } e.castDur=1.4; }
  else if(p==='line'){ addTg({shape:'rect',x:e.x,z:e.z,dx:ux,dz:uz,len:13,w:2.2,dur:1.0,dmg:dmg*1.1,owner:e,sound:'ice',col:e.kind==='shogun'?0xFF7A2A:0xBFF0FF,onDone:fin()}); e.castDur=1.0; }
  else if(p==='donut'){ addTg({shape:'donut',x:e.x,z:e.z,r:7,dur:1.1,dmg:dmg*1.1,owner:e,col:0xFF7A2A,sound:'fire',onDone:fin()}); e.castDur=1.1; }
  else if(p==='summon'){ const [type,n0]=D.summon, wl=e.trait==='warlord', n=wl?Math.ceil(n0*1.5):n0; for(let k=0;k<n;k++){ const m=spawnEnemy(type,e.lane,e); if(wl&&k%4===0) forceMut(m); } spawnParticles(e.x,1,e.z,30,0xB04FD6,6,0.7,1.3,-4); sfx('magic'); toast('Minions summoned',1.2); e.st='recover'; e.timer=0.6; }
  else if(p==='blink'){ const h=G.hero; const bx=(h.alive?h.x:KEEP.x)+rand(-1,1)*6, bz=(h.alive?h.z:KEEP.z)+rand(-1,1)*6; spawnParticles(e.x,1.5,e.z,24,0xF5F5F5,5,0.6,1.2,-2);
    const dk=Math.hypot(bx-KEEP.x,bz-KEEP.z)||1; e.x=dk<3.5?KEEP.x+(bx-KEEP.x)/dk*3.5:bx; e.z=dk<3.5?KEEP.z+(bz-KEEP.z)/dk*3.5:bz; spawnParticles(e.x,1.5,e.z,24,0x6FE3FF,5,0.6,1.2,-2); sfx('magic'); e.st='recover'; e.timer=0.5; }
}

/* ================================================================ render */
const camQ=new T.Quaternion();
let QL=1, _fpsT=0, _fpsN=0, _fps=60, _lowS=0, _highS=0, _prLvl=0, _shF=0, _pt0=0, _perfGrace=3;
/* Quality ladder. Effects are trimmed first (particles, effect sprites, shadow refresh rate);
   the screen resolution is only softened as a last resort and never below 1.25x on sharp phone screens.
   Changes need 2 slow seconds in a row to step down and 3 fast seconds to step back up, so it never flickers. */
const DPR_MAX=Math.min(window.devicePixelRatio||1, isMobile?1.75:2);
function prFor(l){ return [DPR_MAX, Math.max(Math.min(DPR_MAX,1.25),DPR_MAX*0.86), Math.min(DPR_MAX,1.25), Math.min(DPR_MAX,1)][l]; }
function perfTick(dt){
  const now=performance.now(), real=_pt0?Math.min(0.25,(now-_pt0)/1000):dt; _pt0=now;
  _fpsT+=real; _fpsN++;
  if(_fpsT<1) return;
  _fps=_fpsN/_fpsT; _fpsT=0; _fpsN=0;
  if(document.hidden||!G||G.state!=='play'||G.paused||G.cine) return;
  if(_perfGrace>0){ _perfGrace--; return; }          /* the first seconds of a stage include one-off loading work */
  if(_fps<28){ _lowS++; _highS=0; } else if(_fps>52){ _highS++; _lowS=0; } else { _lowS=0; _highS=0; }
  if(_lowS>=2){ _lowS=0;
    if(QL>0.45) QL=Math.max(0.45,+(QL-0.2).toFixed(2));
    else if(_prLvl<2) _prLvl++;
    else if(_fps<20){ QL=0.3; _prLvl=3; } }
  if(_highS>=3){ _highS=0; if(_prLvl>0) _prLvl--; else if(QL<1) QL=Math.min(1,+(QL+0.2).toFixed(2)); }
  try{ const want=prFor(_prLvl); if(renderer&&Math.abs((renderer.getPixelRatio()||1)-want)>0.05) renderer.setPixelRatio(want); }catch(err){} }
function shadowTick(){ /* shadows refresh every frame at full quality, every 2nd or 3rd frame when trimming */
  const every=QL>=0.9?1:QL>=0.6?2:3; if(++_shF>=every){ _shF=0; renderer.shadowMap.needsUpdate=true; } }
const _edgeArrows=[];
function edgeArrows(){
  const left=G&&G.state==='play'&&G.waves&&G.waveIdx>=G.waves.length?G.enemies.filter(e=>!e.dead&&!e.burrow):[];
  const show=left.length>0&&left.length<=6;
  for(let i=0;i<6;i++){
    let el=_edgeArrows[i];
    if(!el){ el=document.createElement('div'); el.className='edgeArrow'; document.body.appendChild(el); _edgeArrows[i]=el; }
    const e=show?left[i]:null;
    if(!e){ el.style.display='none'; continue; }
    const v=new T.Vector3(e.x,1.2,e.z).project(camera), sx=(v.x*0.5+0.5)*innerWidth, sy=(-v.y*0.5+0.5)*innerHeight;
    const on=v.z<1&&sx>24&&sx<innerWidth-24&&sy>70&&sy<innerHeight-120;
    if(on){ el.style.display='none'; continue; }
    const cx=innerWidth/2, cy=innerHeight/2, a=Math.atan2(sy-cy,sx-cx);
    const px=Math.min(innerWidth-30,Math.max(30,cx+Math.cos(a)*innerWidth)), py=Math.min(innerHeight-140,Math.max(90,cy+Math.sin(a)*innerHeight));
    el.style.display='block'; el.style.left=px+'px'; el.style.top=py+'px'; el.style.transform=`translate(-50%,-50%) rotate(${a}rad)`;
  } }
function render(dt){ perfTick(dt); try{ edgeArrows(); }catch(err){}
  { const fr=Math.floor(TIME*11)%8; for(const k in TFLAME) TFLAME[k].offset.x=fr/8;
    if(G&&G.towers&&dt>0) for(const id in G.towers){ const tw=G.towers[id]; if(!tw.flame) continue; const s=1+Math.sin(TIME*9+tw.x)*0.04; tw.flame.scale.set(s,1+Math.sin(TIME*7+tw.z)*0.06,1);
      if(Math.random()<dt*5) spawnParticles(tw.x+rand(-0.25,0.25),5.4,tw.z+rand(-0.25,0.25),1,tw.branch==='frost'?0xBFEFFF:0xFFA040,0.6,0.8,0.7,2.2); } }
  const h=G.hero, t=TIME;
  const CN=G.cine&&G.cine.tx!=null?G.cine:null;
  const tx=CN?CN.tx:(h.alive?h.x+h.vx*0.16:0), tz=CN?CN.tz:(h.alive?h.z+h.vz*0.16:6), k=1-Math.exp(-dt*(CN?5:8));
  /* v88: a kaiju is taller than the screen, so the camera leans toward it and pulls back while it is near */
  const KJ=G.enemies.find(e=>e.cls==='boss'&&!e.dead&&BOSSES[e.kind]&&BOSSES[e.kind].kaiju&&Math.hypot(e.x-G.focus.x,e.z-G.focus.z)<28);
  G.focus.x+=(tx+(KJ?(KJ.x-tx)*0.32:0)-G.focus.x)*k; G.focus.z+=(tz+(KJ?(KJ.z-tz)*0.32:0)-G.focus.z)*k;
  const bossNear=G.enemies.some(e=>e.cls==='boss'&&Math.hypot(e.x-G.focus.x,e.z-G.focus.z)<15);
  G.zoom=lerp(G.zoom,(1+0.12*Math.min(1,G.units.length/30))*(KJ?1.5:bossNear?1.14:1),1-Math.exp(-dt*2));
  if(G.camPunch===undefined) G.camPunch=0; G.camPunch+=(0-G.camPunch)*(1-Math.exp(-dt*3.2));
  const uz=userZoom; const d=camDist*G.zoom*uz*(window.__zoomMul||1)*(1-(G.camPunch||0))*cineZoom();
  if(G.shadowZ!==uz){ G.shadowZ=uz; const ss=30*Math.max(1,uz*1.05); Object.assign(sun.shadow.camera,{left:-ss,right:ss,top:ss,bottom:-ss,far:90*Math.max(1,uz)}); sun.shadow.camera.updateProjectionMatrix(); scene.fog.near=70*Math.max(1,uz); scene.fog.far=150*Math.max(1,uz); } G.shake=Math.max(0,G.shake-dt*1.6); const sh=G.shake*G.shake*0.9;
  camera.position.set(G.focus.x+OFF.x*d+rand(-sh,sh),OFF.y*d+rand(-sh,sh),G.focus.z+OFF.z*d); camera.lookAt(G.focus.x,0.8,G.focus.z); camQ.copy(camera.quaternion);
  sun.position.set(G.focus.x-14,32,G.focus.z+12); sun.target.position.set(G.focus.x,0,G.focus.z);

  const bob=h.moving?Math.abs(Math.sin(t*13))*0.12:0;
  hero.g.position.set(h.x,bob,h.z); hero.g.rotation.y=h.rot; hero.g.rotation.z=h.moving?Math.sin(t*13)*0.05:0;
  for(const m of hero.mats) m.emissive.setScalar(h.flash*0.5);
  const n=G.units.length, rr=n?slotOffset(n-1).r+0.55:1.5, rc=h.alive?h:{x:0,z:6};
  hero.ring.position.set(rc.x,0.06,rc.z); hero.ring.scale.setScalar(lerp(hero.ring.scale.x,Math.max(1.5,rr),1-Math.exp(-dt*6)));

  hero.g.visible=false;
  Object.values(SB).forEach(bBegin); bBegin(B.badge); bBegin(BLOB); G._rdt=dt; cullTrees(dt,G._cullNow); G._cullNow=false; if(CH3()) CH3().begin(); if(_w3d) _w3d.tick(dt); baseTick(dt); if(PILOT) kayBegin();
  if(G.ally){ const a=G.ally, grow=Math.min(1,a.t/0.35), fade=Math.min(1,(a.dur-a.t)/0.4), aH=sprH(a.sprite,(5.4*(DIV_UP[a.sprite]||1)/(SPR_H[a.sprite]||6))*grow*Math.max(0.2,fade));
    if(!draw3D(a,a.sprite,a.x,0.25+Math.sin(TIME*2)*0.15,a.z,a.rot,{H:aH*0.92,moving:a.moving,atk:a.atk,style:HSTYLE[(HEROES[a.id]||{}).attack],wide:0.55})) drawSprite(a.sprite,a,a.x,0.25+Math.sin(TIME*2)*0.15,a.z,a.rot,0,a.moving,a.seed,false,a.atk,(5.4*(DIV_UP[a.sprite]||1)/(SPR_H[a.sprite]||6))*grow*Math.max(0.2,fade),false); }
  if(h.alive){ let hx=0.7*G.heroDef.h*(HERO_UP[G.heroDef.sprite]||1)/SPR_H[G.heroDef.sprite];
    /* v84: in the chibi and classic looks the hero stands at least HERO_TROOP_X times as tall as a typical soldier,
       so you can always pick out your hero in the crowd (anime style keeps its own 1.2x presence) */
    const anime=!PAINT_ALL&&!!(CH3()&&CH3().style()==='anime'), k=(anime?1:Math.max(1,HERO_TROOP_X*troopRefH()/sprH(G.heroDef.sprite,hx)))*(PAINT_ALL?1.3:1); hx*=k; G._heroK=k; G._hvis=sprH(G.heroDef.sprite,hx);
    if(!draw3D(h,G.heroDef.sprite,h.x,0,h.z,h.rot,{H:sprH(G.heroDef.sprite,hx)*(anime?0.92:1),moving:h.moving,atk:h.atk||0,flash:h.flash,style:HSTYLE[G.heroDef.attack],atkDur:Math.min(0.5,Math.max(0.24,(G.heroDef.cd||0.6)*0.9)),wide:0.5}))
      drawSprite(G.heroDef.sprite,h,h.x,0,h.z,h.rot,h.flash,h.moving,0,false,h.atk||0,hx,false); }
  const TR=troops3D(), tdt=Math.min(0.05,G._rdt||0.016)*(G.hitStop>0?0.1:1);
  /* troop ink outlines are the first thing trimmed: on at full quality for a squad up to about two dozen
     (with a little hysteresis so they do not flicker), off for bigger armies or a struggling device */
  if(TR){ const nU=G.units.length; G._tol=G._tol==null?true:G._tol?(nU<=28&&QL>=0.8):(nU<=20&&QL>=0.9); TR.setOutline(G._tol); }
  const drawTroop=(u,cls,x,y,z,sc)=>{ const k=UNIT_SPR[cls]||cls, H=sprH(k,sc)*0.92, ty=y+TH(x,z);
    if(PILOT&&KAY_TROOP[cls]&&crowdDraw(u,KAY_TROOP[cls],x,ty,z,u.rot,{H,atk:u.atk||0,flash:u.flash||0,moving:u.moving,atkDur:0.5})) return H;   /* v110 pilot troops */
    if(!TR||!TR.has(cls)||!TR.drive(u,cls,{x,y:ty,z,rot:u.rot,H,dt:tdt,moving:u.moving,atk:u.atk||0,flash:u.flash||0,atkDur:Math.min(0.5,Math.max(0.26,(CLS[cls]&&CLS[cls].cd||0.8)*0.6))})) return drawSprite(k,u,x,y,z,u.rot,u.flash,u.moving,u.seed||0,false,u.atk||0,sc,false);
    const W=H*0.5; bYaw(BLOB,x,0.04+ty,z,0,W*1.1,1,W*0.65,WHITE); return H; };
  for(const u of G.units){ const H=drawTroop(u,u.cls,u.x,0,u.z,1);
    if(u.cls==='oniw') bYaw(B.badge,u.x,H+0.12,u.z,t*2,1.3,1.3,1.3,C(0x5AD843));
    if(u.rank>0) bYaw(B.badge,u.x,H+0.25+Math.sin(t*3+u.seed)*0.05,u.z,t*2,1,1,1,RANKCOL[u.rank]); }
  for(const a of G.towerArchers){ if(a.hidden) continue; const tw=a.tower, ax=tw?tw.x+(a.x-tw.x)*0.72:a.x, az=tw?tw.z+(a.z-tw.z)*0.72:a.z; drawTroop(a,'archer',ax,a.y,az,PILOT?0.86:0.74); }
  for(const e of G.enemies){
    if(e.cls==='boss'){
      let sc=1, y=0;
      if(e.st==='cast'){ e.castT+=dt; const u=Math.min(1,e.castT/(e.castDur||1)); sc=1+0.1*u; y=0.25*u; }
      else if(e.st==='recover') sc=0.94+0.06*Math.min(1,(0.8-(e.timer||0))/0.8);
      if(e.kind==='kitsune'||e.kind==='raijin'||e.kind==='ryujin'||e.kind==='nurari'||e.kind==='umibozu'||e.kind==='hannya'||e.kind==='mikaboshi'||e.kind==='kirin'||e.kind==='susanoo'||e.kind==='karura'||e.kind==='izanami'||e.kind==='tsukuyomi'||e.kind==='kuzuryu'||e.kind==='onryo'||e.kind==='amaterasu'||e.kind==='raiju'||e.kind==='shachi'||e.kind==='fujin'||e.kind==='yukionna'||e.kind==='kagutsuchi'||e.kind==='izanagi') y+=0.45+Math.sin(t*2)*0.25;
      if(e.kind==='mao'&&Math.random()<dt*8) spawnParticles(e.x+rand(-1.5,1.5),rand(2,6),e.z,1,0xC58CFF,1,0.6,1,1);
      if(e.kind==='raijin'&&Math.random()<dt*5) spawnParticles(e.x+rand(-1.5,1.5),rand(2,5),e.z,1,0xFFF27A,2,0.3,0.9,0);
      if(e.kind==='gasha'&&Math.random()<dt*6) spawnParticles(e.x+rand(-1.2,1.2),rand(3,6),e.z,1,0xC58CFF,0.8,0.8,1,1.5);
      if(e.st==='dash') sc=1.05;
      if(PAINT_ALL&&!e.mini) sc*=Math.max(1,BOSS_MIN_H/sprH(e.kind));   /* v92: in Painted a boss stands at least ~2.5x a typical enemy */
      const SUP=BOSSES[e.kind]&&BOSSES[e.kind].super&&FRAMES(e.kind)>=5;
      const bf=SUP?(e.st==='cast'?4:(e.st==='dash'||(e.st==='recover'&&(e.timer||0)>0.45))?2:null)
                 :((e.st==='cast'||e.st==='dash'||(e.st==='recover'&&(e.timer||0)>0.45))?((ANIM_META[e.kind]||{}).atkF??2):null);
      { const rec=e.st==='recover', ck=e.st==='dash'?'dash':e.castKind;
        if(PILOT&&KAY_BOSS[e.kind]&&kayDraw(e,KAY_BOSS[e.kind],e.x,y+TH(e.x,e.z),e.z,e.rot,{H:sprH(e.kind,sc)*0.92,flash:e.flash,frozen:e.freezeT>0,stun:e.stunT>0,
            st:e.st,castKind:e.st==='dash'?'dash':e.castKind,castU:e.st==='cast'?Math.min(1,(e.castT||0)/(e.castDur||1)):1,castDur:e.castDur})){}   /* v105 pilot boss */
        else if(paintedBoss(e.kind)||!draw3D(e,e.kind,e.x,y,e.z,e.rot,{H:sprH(e.kind,sc)*0.92,scale:1,moving:e.moving,flash:e.flash,frozen:e.slowT>0.8||e.freezeT>0,burn:e.burnT>0,stun:e.stunT>0,
            cast:e.st==='cast'||e.st==='dash',castKind:ck,castU:e.st==='cast'?Math.min(1,(e.castT||0)/(e.castDur||1)):1,atk:Math.max(e.atk||0,rec?0.9*Math.max(0,Math.min(1,(e.timer||0)/0.8)):0),atkDur:0.6,style:null,wide:0.6}))
          drawSprite(e.kind,e,e.x,y,e.z,e.rot,e.flash,e.moving,e.seed,e.slowT>0.8,0,sc,e.burnT>0,bf); }
      if(e.kind==='shogun'&&Math.random()<dt*10) spawnParticles(e.x+rand(-1,1),5.2,e.z,1,0xFF7A2A,1,0.6,1,3);
      if(e.kind==='kitsune'&&Math.random()<dt*6) spawnParticles(e.x+rand(-1.5,1.5),rand(1.5,4),e.z,1,0x6FE3FF,0.6,0.7,0.9,1);
      continue; }
    if(e.burrow) continue;
    if(e.kx||e.kz){ const kd=Math.exp(-(G._rdt||0.016)*11); e.kx*=kd; e.kz*=kd; if(Math.abs(e.kx)+Math.abs(e.kz)<0.01) e.kx=e.kz=0; }
    if(PILOT&&KAY_ENEMY[e.cls]&&crowdDraw(e,KAY_ENEMY[e.cls],e.x+(e.kx||0),TH(e.x,e.z)+((EN[e.cls]&&EN[e.cls].flier)?1.1+Math.sin(TIME*3+e.seed)*0.2:0),e.z+(e.kz||0),e.rot,{gy:TH(e.x,e.z),frozen:e.freezeT>0||e.stunT>0,glow:e.freezeT>0||e.slowT>0.8?0x3A9BFF:e.burnT>0?0xFF5A1A:e.mut?e.mutCol:0,glowK:e.freezeT>0?0.45:e.mut&&!(e.burnT>0||e.slowT>0.8)?0.26+Math.sin(TIME*4+(e.seed||0))*0.1:0.2,H:sprH(e.cls,e.mut?1.18:1)*0.92,atk:e.atk,flash:Math.max(e.flash,0),atkDur:0.5})) continue;   /* v102 pilot */
    drawSprite(e.cls,e,e.x+(e.kx||0),(EN[e.cls]&&EN[e.cls].flier)?1.7+Math.sin(TIME*3+e.seed)*0.25:0,e.z+(e.kz||0),e.rot,Math.max(e.flash,e.mut?0.42+Math.sin(TIME*4+e.seed)*0.12:0),e.moving,e.seed,e.freezeT>0||e.slowT>0.8,e.atk,e.mut?1.18:1,e.burnT>0);
  }
  if(CH3()){ CH3().troops.end(); CH3().end(); }
  if(PILOT) kayEnd();
  SPR_U.uTime.value=TIME; Object.values(SB).forEach(b=>{ bEnd(b); b.fa.needsUpdate=true; if(b.ma) b.ma.needsUpdate=true; }); bEnd(B.badge); bEnd(BLOB);

  bBegin(B.coin); bBegin(B.ingot);
  for(const c of G.coins){ if(c.st===2&&c.t<0) continue;
    if(c.kind==='ingot') bEuler(B.ingot,c.x,c.y,c.z,c.st?c.spin*0.4:0,c.spin,0,1,C(0x4A9BE6));
    else bEuler(B.coin,c.x,c.y+(c.st===0&&c.vy===0?Math.sin(t*3+c.spin)*0.05:0),c.z,c.st===0?0:c.spin*0.5,c.spin,c.st===2?0.4:0,1,C(0xF5B820)); }
  if(h.alive){
    const cnt=Math.min(G.stack,CFG.stackShow), H=cnt*CFG.coinStep, Hc=Math.min(H,28), baseY=heroTop()+0.2+bob;
    for(let i=0;i<cnt;i++){ const hh=i*CFG.coinStep, u=H>0?hh/H:0, bend=(G.lean.x+G.wob.x*Math.sin(u*5-t*9)*0.6)*u*u*Hc*0.34;
      bEuler(B.coin,h.x+RIGHT.x*bend,baseY+hh,h.z+RIGHT.z*bend,0,i*0.35,0,1,C(0xF5B820)); }
    const Hi=G.ingots*CFG.ingotStep;
    for(let i=0;i<Math.min(G.ingots,CFG.ingotShow);i++){ const hh=i*CFG.ingotStep, u=Hi>0?hh/Hi:0, bend=G.lean.x*u*u*Math.min(Hi,10)*0.3;
      bEuler(B.ingot,h.x+RIGHT.x*(0.62+bend),1.55+bob+hh,h.z+RIGHT.z*(0.62+bend),0,h.rot+(i%2)*0.2,0,1,C(0x4A9BE6)); }
  }
  if(G.mine) for(let i=0;i<14;i++){ const a=i*2.4; bEuler(B.coin,G.mine.x-2+Math.cos(a)*0.4*(i%3),0.1+(i%5)*0.1,G.mine.z-0.6+Math.sin(a)*0.4*(i%3),0,a,0,1,C(0xF5B820)); }
  if(G.forge) for(let i=0;i<G.forge.pile;i++) bEuler(B.ingot,G.forge.x+1.2,0.1+i*0.17,G.forge.z+1.4,0,(i%2)*1.5708,0,1,C(0x4A9BE6));
  bEnd(B.coin); bEnd(B.ingot);

  bBegin(B.arrow);
  if(G.ghosts&&G.ghosts.length){ const gdt=Math.min(0.05,G._rdt||0.016);
    for(const g of G.ghosts){ g.t+=gdt; const e=g.e, k=Math.min(1,g.t/0.9);
      if(k<1){ draw3D(e,e.kind,e.x,0,e.z,e.rot,{H:sprH(e.kind,1)*0.92,scale:1,dt:0,dissolve:Math.max(0.001,k),wide:0.6,style:null});
        if(Math.random()<gdt*40) spawnParticles(e.x+rand(-1.4,1.4),rand(0.4,4.2)*(1-k*0.6),e.z+rand(-1,1),1,Math.random()<0.5?0xFFC24A:0xFF5A2A,1.2,0.6,1,2.2); } }
    G.ghosts=G.ghosts.filter(g=>g.t<0.9); }
  for(const ar of G.arrows){ const tg=ar.target, u=ar.t/ar.dur, ex=tg.x, ez=tg.z, ey=tg.cls==='boss'?2.2:0.8;
    bYaw(B.arrow,lerp(ar.sx,ex,u),lerp(ar.sy,ey,u)+Math.sin(u*Math.PI)*0.4,lerp(ar.sz,ez,u),Math.atan2(ex-ar.sx,ez-ar.sz),1,1,1,C(ar.el?ELCOL[ar.el]:0xEAF6FF)); }
  bEnd(B.arrow);
  bBegin(B.talis); if(!B.ball) B.ball=makeBatch(new T.SphereGeometry(0.3,12,9),40,{mat:toon(0x34343C)}); bBegin(B.ball);
  for(const o of G.orbs){ const u=o.t/o.dur, ox=lerp(o.sx,o.tx,u), oy=lerp(o.sy,0.5,u)+Math.sin(u*Math.PI)*(o.ball?3:2), oz=lerp(o.sz,o.tz,u);
    if(o.ball){ bEuler(B.ball,ox,oy,oz,t*6,t*4,0,1,WHITE); if(Math.random()<0.7) spawnParticles(ox,oy,oz,1,0x8A8A8A,0.4,0.45,1.1,0.8); continue; }
    bEuler(B.talis,ox,oy,oz,0,t*12,0.3,1,C(0xFFF6D8));
    if(Math.random()<0.5) spawnParticles(ox,oy,oz,1,o.col||0xC58CFF,0.5,0.3,0.7,0); if(o.col&&Math.random()<0.7) fx('fx_glow',ox,oy,oz,0.9,0.16,o.col,{grow:0.3}); }
  bEnd(B.talis); bEnd(B.ball);
  bBegin(B.part); for(const p of G.parts){ const s=p.size*Math.max(0.05,Math.min(1,p.life/p.max*1.5)); bEuler(B.part,p.x,p.y,p.z,p.rx+t*4,p.ry+t*3,0,s,C(p.col)); } bEnd(B.part);
  if(!BS.fb&&BS.tp.f_wood_0&&BS.tp.f_iron_0&&BS.tp.f_stone_0){ let ok=true; for(const k in BASE3D) if(/^f_/.test(k)&&!BS.tp[k]) ok=false;
    if(ok){ BS.fb={}; for(const k in BASE3D) if(/^f_/.test(k)){ const e=baseGeos(k)[0]; BS.fb[k]=makeBatch(e.g,700,{mat:e.mat,receive:true}); } if(window._fb3) for(const k in window._fb3) for(const bt of window._fb3[k]){ bBegin(bt); bEnd(bt); } } }
  if(BS.fb){ for(const k in BS.fb) bBegin(BS.fb[k]);   /* each piece wears at its own moment: sound, cracked, broken */
    for(const k2 in G.fences){ const f=G.fences[k2]; if(!f.built) continue; const jit=f.shake>0?0.06:0, tier=f.tier||1, kind=tier===1?'f_wood_':tier===2?'f_iron_':'f_stone_', hp=f.hp/f.max, col=f.shake>0?C(0xFFB8A8):WHITE;
      for(const pl of f.planks){ if(pl.h<=0) continue; const q=hp>=0.97?1:hp+pl.wr, d=q>0.66?0:q>0.33?1:2; bYaw(BS.fb[kind+d],pl.x+rand(-jit,jit),0,pl.z,pl.rot,pl.w*1.01,Math.max(0.01,easeOutBack(pl.h)*(tier===1?pl.tall:1)),1,col); } }
    for(const k in BS.fb) bEnd(BS.fb[k]); }
  if(_w3d&&!BS.fb&&!window._fb3){ window._fb3={}; for(const k of ['f_wood','f_iron','f_stone']){ const g=_w3d.geo(k); window._fb3[k]=[makeBatch(g.toon,1400,{mat:_w3d.mats.toon,receive:true}),makeBatch(g.ol,1400,{mat:_w3d.mats.ol,shadow:false})]; } }
  const FB=BS.fb||window._fb3; if(FB&&!BS.fb){ for(const k in FB) for(const bt of FB[k]) bBegin(bt);
    for(const k2 in G.fences){ const f=G.fences[k2]; if(!f.built) continue; const jit=f.shake>0?0.06:0, tier=f.tier||1, kind=tier===1?'f_wood':tier===2?'f_iron':'f_stone', sx=tier===3?0.78:1;
      for(const pl of f.planks){ if(pl.h<=0) continue; const sy=Math.max(0.01,easeOutBack(pl.h)*pl.tall), x=pl.x+rand(-jit,jit); for(const bt of FB[kind]) bYaw(bt,x,0,pl.z,pl.rot,sx,sy,1,f.shake>0?C(0xFFB0A0):WHITE); } }
    for(const k in FB) for(const bt of FB[k]) bEnd(bt); }
  bBegin(B.plank);
  if(!FB) for(const k2 in G.fences){ const f=G.fences[k2]; if(!f.built) continue; const jit=f.shake>0?0.06:0;
    const tier=f.tier||1, tall=tier===1?1:tier===2?1.22:1.42, wide=tier===3?1.35:1, body=tier===1?0x94643F:tier===2?0x6B4626:0x9C9A94;
    for(const pl of f.planks){ if(pl.h<=0) continue; const s=easeOutBack(pl.h), hgt=Math.max(0.01,s*pl.tall*tall), x=pl.x+rand(-jit,jit);
      bYaw(B.plank,x,0.75*hgt,pl.z,pl.rot,wide,hgt,wide,C(body));
      if(tier>=2){ bYaw(B.plank,x,1.5*hgt*0.58,pl.z,pl.rot,wide*1.12,0.09,wide*1.12,C(tier===2?0x4A5560:0x6E6C66));
        bYaw(B.plank,x,1.5*hgt-0.06,pl.z,pl.rot,wide*1.18,0.12,wide*1.18,C(tier===2?0xB8C2CC:0xF5C542)); } } }
  bEnd(B.plank);

  bBegin(B.hpBg); bBegin(B.hpFg);
  const rightV=_v.set(1,0,0).applyQuaternion(camQ); const rx=rightV.x, ry=rightV.y, rz=rightV.z;
  const bar=(x,y,z,w,f,col)=>{ bQuat(B.hpBg,x,y,z,camQ,w+0.12,1.75,1,C(0x140C0C)); const fw=w*clamp(f,0,1); bQuat(B.hpFg,x-rx*(w-fw)/2,y-ry*(w-fw)/2,z-rz*(w-fw)/2,camQ,Math.max(0.001,fw),1.2,1,col); };
  const hpCol=f=>f>0.6?C(0x5CE04A):f>0.3?C(0xFFC928):C(0xFF4436);
  for(const t of (G.etowers||[])){ if(t.hp<t.max) bar(t.x,(t.g.userData.top||3)+0.9,t.z,1.4,t.hp/t.max,C(0x5CE04A)); }
  for(const e of G.enemies){ if(e.burrow) continue; if(!e.dead&&e.hp<e.max&&e!==G.boss){ const f=e.hp/e.max; bar(e.x,e.cls==='boss'?BOSSES[e.kind].h+0.4:(e.cls==='oni'?2.95:e.cls==='eshield'?4.6:e.cls==='egolem'?4.6:e.cls==='eronin'?3.6:e.cls==='epriest'?3.7:e.cls==='kcrab'?3.6:e.cls==='kwyrm'?3.9:e.cls==='kspit'?3.6:e.cls==='kspawn'?2.5:e.cls==='eshaman'?4.0:e.cls==='earcher'?3.7:e.cls==='espear'?2.9:2.3),e.z,e.cls==='boss'?2.6:(e.cls==='oni'||e.cls==='eshield'||e.cls==='egolem'?1.6:1.35),f,hpCol(f)); } }
  if(h.alive&&h.hp<h.max) bar(h.x,Math.max(2.6,(G._hvis||0)+0.35),h.z,1.1,h.hp/h.max,C(0x5AD843));
  for(const u of G.units) if(u.hp<u.max*0.98&&MELEE_CLS.includes(u.cls)) bar(u.x,1.95,u.z,0.7,u.hp/u.max,C(0x5AD843));
  for(const k2 in G.fences){ const f=G.fences[k2]; if(f.built&&f.hp<f.max) bar(f.mid[0],2.2,f.mid[1],2,f.hp/f.max,C(0x5AD843)); }
  bEnd(B.hpBg); bEnd(B.hpFg);

  // telegraphs
  TG_POOL.forEach(p=>{ p.disc.visible=p.ring.visible=p.donut.visible=p.rect.visible=p.rectE.visible=false; });
  G.tgs.slice(0,TG_POOL.length).forEach((tg,i)=>{ const P=TG_POOL[i], u=Math.min(1,tg.t/tg.dur), pulse=0.55+0.25*Math.sin(t*20);
    if(tg.shape==='circle'){ P.ring.visible=P.disc.visible=true; P.ring.position.set(tg.x,0.07,tg.z); P.ring.scale.setScalar(tg.r); P.disc.position.set(tg.x,0.06,tg.z); P.disc.scale.setScalar(Math.max(0.01,tg.r*u)); P.ring.material.opacity=pulse; }
    else if(tg.shape==='donut'){ P.donut.visible=true; P.donut.position.set(tg.x,0.07,tg.z); P.donut.scale.setScalar(tg.r); P.donut.material.opacity=0.2+0.35*u; }
    else { const yaw=Math.atan2(tg.dx,tg.dz); P.rectE.visible=P.rect.visible=true; P.rectE.position.set(tg.x,0.06,tg.z); P.rectE.rotation.y=yaw; P.rectE.scale.set(tg.w,1,tg.len);
      P.rect.position.set(tg.x,0.07,tg.z); P.rect.rotation.y=yaw; P.rect.scale.set(tg.w,1,Math.max(0.01,tg.len*u)); P.rect.material.opacity=0.3; } });

  // guidance
  bBegin(B.chev);
  if(h.alive&&!G.armOpen){ let gt=null;
    const boss=G.enemies.find(e=>e.cls==='boss'&&Math.hypot(e.x-KEEP.x,e.z-KEEP.z)<20), tt=tutTarget(); if(tt) gt=tt; else if(boss) gt=boss;
    else { let best=null,bc=1e9; for(const p of G.pads){ if(!p.active||p.done) continue; const need=p.cost-p.paid, have=p.cur==='ingot'?G.ingots:G.stack;
        if(need<=have||p.cost===0){ const dd=Math.hypot(p.x-h.x,p.z-h.z)+need*0.2; if(dd<bc){ bc=dd; best=p; } } }
      if(best) gt=best; else if(G.forge&&G.forge.pile>=3&&(G.pads.some(p=>p.active&&!p.done&&p.cur==='ingot')||G.armory)) gt={x:G.forge.x,z:G.forge.z+1.6}; }
    if(gt){ const dx=gt.x-h.x, dz=gt.z-h.z, dist=Math.hypot(dx,dz);
      if(dist>3.2){ const ux=dx/dist, uz=dz/dist, yaw=Math.atan2(-dx,-dz), off=(t*1.6)%0.75;
        for(let s=1.6+off;s<Math.min(dist-1.4,22);s+=0.75){ const fade=Math.min(1,(s-1.2)/1.2,(dist-1.4-s)/1.2); bYaw(B.chev,h.x+ux*s,0.08,h.z+uz*s,yaw,Math.max(0.2,fade),1,Math.max(0.2,fade),C(0x3FDDF5)); } } } }
  bEnd(B.chev);

  for(const p of G.pads){ if(!p.active||p.done) continue;
    const pr=p.cost?p.paid/p.cost:0; p.fill.scale.set(Math.max(0.001,pr),1,Math.max(0.001,pr));
    _v.set(p.x,0.3,p.z).project(camera); const sx=(_v.x+1)/2*cw, sy=(1-_v.y)/2*ch;
    if(_v.z>1||sx<-60||sx>cw+60||sy<-60||sy>ch+60){ p.el.style.display='none'; continue; }
    p.el.style.display='flex'; const left=p.cost-p.paid; if(left!==p.shown){ p.shown=left; p.numEl.textContent=left; }
    p.el.classList.toggle('off',(p.cur==='ingot'?G.ingots:G.stack)<=0&&left>0);
    { const w=p.el.offsetWidth, h=p.el.offsetHeight, lx=sx-w/2, ly=sy-h-6;
      if(!G._hz||TIME-(G._hzT||0)>0.5){ G._hzT=TIME; G._hz=['callWave','ultBtn','sky2Btn','armBtn','etBtn','spdBtn','pauseBtn','zoom'].map(id=>{ const e=$(id); if(!e) return null; const r=e.getBoundingClientRect(); return (r.width&&getComputedStyle(e).display!=='none')?[r.left-10,r.top-10,r.right+10,r.bottom+10]:null; }).filter(Boolean); }
      let under=false; for(const z of G._hz){ if(lx<z[2]&&lx+w>z[0]&&ly<z[3]&&ly+h>z[1]){ under=true; break; } }
      if(under!==!!p.under){ p.under=under; p.el.classList.toggle('under',under); }
      p.el.style.transform=`translate(${lx}px,${ly}px)`; } }
  for(const nn of numPool){ if(!nn.active) continue; nn.t+=dt; if(nn.t>0.85){ nn.active=false; nn.el.style.display='none'; continue; }
    const u=nn.t/0.85; _v.set(nn.x,nn.y+u*1.3,nn.z).project(camera); const sx=(_v.x+1)/2*cw, sy=(1-_v.y)/2*ch, sc=nn.t<0.1?1.45-nn.t*4.5:1;
    nn.el.style.opacity=u>0.65?String(1-(u-0.65)/0.35):'1'; nn.el.style.transform=`translate(${sx-16}px,${sy-14}px) scale(${sc})`; }
  fxUpdate(dt);
  if(G.ultFx>0){ G.ultFx+=dt; const u=Math.min(1,G.ultFx/0.65), r=0.6+u*(G.ultR||7.6);
    ultRing.visible=true; ultRing.position.set(h.x,0.12,h.z); ultRing.rotation.z=(G.ultKind==='void'?-1:1)*u*2;
    ultRing.scale.set(r,r,r); ultRing.material.color.setHex(G.ultCol||0xFFFFFF); ultRing.material.opacity=0.9*(1-u);
    if(u>=1){ G.ultFx=0; ultRing.visible=false; } } else ultRing.visible=false;
  
  shadowTick(); renderer.render(scene,camera); if(window.GK_EFX) window.GK_EFX.frame(dt,camera,renderer); perfHudTick();
}

/* ================================================================ call wave, zoom */
function callBonus(){ const W=G.waves; if(G.waveIdx>=W.length) return 0; const left=W[G.waveIdx].t-G.clock; return left<1?0:Math.ceil(left*0.6*(1+0.2*G.si)*(PASS('tengu')?1.5:1)); }
function callWave(){ if(!G||G.state!=='play') return; const b=callBonus(); if(b<=0) return;
  G.clock=G.waves[G.waveIdx].t; G.stack+=b; G.bonusTotal+=b; G.breakT=0; $('breakCard').classList.remove('show');
  popText(G.hero.x,2.8,G.hero.z,'+'+b+' early call','gold'); sfx('horn'); toast(`Wave called early: +${b} coins`); tutEvent('call'); }
onTap($('sumBtn'),()=>{ audioInit(); castSummon(); });
onTap($('callWave'),()=>{ audioInit(); callWave(); });
onTap($('ultBtn'),()=>{ audioInit(); castUlt(); });
onTap($('sky2Btn'),()=>{ audioInit(); castSky(); });
function syncSpeed(){ const b=$('spdBtn'); if(!b) return; const v=SAVE.speed||1; $('spdTxt').textContent=v+'\u00d7'; b.classList.toggle('fast',v>1); }
onTap($('spdBtn'),()=>{ audioInit(); SAVE.speed=(SAVE.speed||1)>1?1:2; persist(); syncSpeed(); toast('Game speed '+SAVE.speed+'\u00d7',1.1); });
setTimeout(syncSpeed,0);
onTap($('etBtn'),()=>{ audioInit(); if(G&&G.state==='play') openETowers(); });
$('cardRow').addEventListener('click',e=>{
  const tk=e.target.closest('[data-twkind]'); if(tk){ chooseTowerKind(tk.dataset.twkind); return; }
  const br=e.target.closest('[data-branch]'); if(br){ chooseBranch(br.dataset.branch); return; }
  const eb=e.target.closest('[data-etbuy]'); if(eb){ placeETower(eb.dataset.etbuy); return; }
  const eu=e.target.closest('[data-etup]'); if(eu){ upgradeETower(+eu.dataset.etup); return; }
  if(e.target.closest('[data-etclose]')){ closeETowers(); return; }
  const mc=e.target.closest('[data-merch]'); if(mc){ const o=G.merchPick[+mc.dataset.merch], c=merchCost(o);
    if(G.stack<c){ toast('Not enough carried gold',1.3); return; } G.stack-=c; o.act(); sfx('rank'); toast(o.name+'!',1.6); $('cardPick').classList.remove('show'); G.cardOpen=false; return; }
  if(e.target.closest('[data-merchno]')){ $('cardPick').classList.remove('show'); G.cardOpen=false; return; }
  const smp=e.target.closest('[data-summonpick]'); if(smp){ SAVE.summon=smp.dataset.summonpick; persist(); sfx('click'); openLoadout(window.__loadSi); return; }
  const hp=e.target.closest('[data-heropick]');
  if(hp){ SAVE.hero=hp.dataset.heropick; persist(); sfx('rank'); openLoadout(window.__loadSi); return; }
  if(e.target.closest('[data-loadback]')){ $('cardPick').classList.remove('show'); window.__skipDiff=false; renderHome(); showScreen('map'); return; }
  const go=e.target.closest('[data-loadgo]');
  if(go){ const si=window.__loadSi; $('cardPick').classList.remove('show'); window.__skipDiff=false; startStage(si); showScreen('hud'); return; }
  const b=e.target.closest('.battlecard'); if(!b||b.disabled) return;
  if(b.dataset.skypick){ SAVE.sky2=b.dataset.skypick; persist(); sfx('click'); openLoadout(window.__loadSi); return; }
  if(b.dataset.d!==undefined){ window.__pendDiff=+b.dataset.d; sfx('click'); openLoadout(window.__loadSi); return; }
  chooseCard(+b.dataset.c); });
function cardList(){ return (G&&G.cards||[]).map(id=>{ const c=CARDS.find(x=>x.id===id); return c?c.name:id; }).join(' · '); }
function setPause(v){ if(!G||G.state!=='play') return; G.paused=v; $('pausedTag').classList.toggle('show',!!v&&!G.armOpen); $('pauseBtn').textContent=v?'▶':'⏸'; if(v) toast(G&&G.cards&&G.cards.length?('Paused · cards: '+cardList()):'Paused — tap ▶ to continue',2.2); }
onTap($('pauseBtn'),()=>{ audioInit(); if(G&&G.armOpen){ closeArmory(); return; } setPause(!(G&&G.paused)); });
let userZoom=clamp(+SAVE.zoom||1,0.5,2.2);
function setZoom(z){ userZoom=clamp(z,0.5,2.2); SAVE.zoom=+userZoom.toFixed(2); persist(); }
onTap($('zIn'),()=>setZoom(userZoom/1.2));
onTap($('audioBtn'),()=>{ audioInit(); Music.start(); cycleAudio(); });
$('audioBtn').textContent=['🔇','🔔','🎵'][AUDIO_MODE];
onTap($('zOut'),()=>setZoom(userZoom*1.2));
addEventListener('wheel',e=>{ if(e.target.closest&&e.target.closest('#armory,.screen')) return; setZoom(userZoom*(e.deltaY>0?1.1:1/1.1)); },{passive:true});
addEventListener('keydown',e=>{ const k=e.key; if(k==='+'||k==='=') setZoom(userZoom/1.2); else if(k==='-'||k==='_') setZoom(userZoom*1.2); else if(k==='p'||k==='P'||k==='Escape'){ if(G&&G.armOpen) closeArmory(); else setPause(!(G&&G.paused)); }
  else if(k==='e'||k==='E') callWave(); else if(k===' '||k==='q'||k==='Q'){ e.preventDefault(); castUlt(); } });

/* ================================================================ HUD & screens */
function updateHud(force){ try{ syncSumBtn(); }catch(err){}
  const W=G.waves, wave=Math.min(G.waveIdx,W.length), next=G.waveIdx<W.length?Math.max(0,Math.ceil(W[G.waveIdx].t-G.clock)):null;
  const title=`Stage ${G.si+1}: ${G.st.name}`, sub=`Wave ${wave} of ${W.length}`+(next!==null?`, next in ${next}s`:(G.enemies.length?', final wave':''));
  if($('wave').dataset.t!==title+sub){ $('wave').dataset.t=title+sub; $('waveTitle').textContent=title; $('waveNext').textContent=sub; }
  $('keepFill').style.transform=`scaleX(${clamp(G.keepHp/G.keepMax,0,1)})`;
  if(G.boss){ $('bossFill').style.transform=`scaleX(${clamp(G.boss.hp/G.boss.max,0,1)})`; bossUi(G.boss); }
  if(force||G.stack!==G.lastStack){ const pill=$('coinPill'); $('coinTxt').textContent=G.stack;
    if(!force){ pill.classList.toggle('up',G.stack>G.lastStack); pill.classList.toggle('down',G.stack<G.lastStack); if(G.pillT<=0){ pill.classList.remove('punch'); void pill.offsetWidth; pill.classList.add('punch'); G.pillT=0.12; } G.pillColT=0.3; }
    G.lastStack=G.stack; }
  if(force||G.ingots!==G.lastIng){ $('ingTxt').textContent=G.ingots; G.lastIng=G.ingots; }
  { const ub=$('ultBtn'), cd=G.ultCd||0, pct=Math.round(100-cd/ultMax()*100), key=pct+(cd<=0?'R':'');
  { const b2=$('sky2Btn'); if(b2){ const on=hasSky();
      if(b2.classList.contains('show')!==on) b2.classList.toggle('show',on);
      if(on){ const c2=G.sky2Cd||0, p2=Math.round(100-c2/sky2Max()*100), S=sky2Def();
        const hex='#'+S.col.toString(16).padStart(6,'0');
        if(b2.dataset.col!==hex){ b2.dataset.col=hex; b2.style.setProperty('--c',hex); b2.style.setProperty('--c2',hex+'70'); }
        b2.style.setProperty('--p',p2+'%');
        b2.style.setProperty('--glow',c2>0?'rgba(0,0,0,0)':hex+'cc');
        b2.classList.toggle('ready',c2<=0); b2.disabled=c2>0;
        { const im=document.getElementById('skyImg'), src=ART['sky_'+S.id]; if(im&&src&&im.dataset.k!==S.id){ im.dataset.k=S.id; im.src=src; } }
        const lab=b2.querySelector('small'), want=c2>0?Math.ceil(c2)+'s':'SKY'; if(lab.textContent!==want) lab.textContent=want; } } }
    ub.style.display=G.state==='play'&&!G.armOpen?'block':'none';
    if(G.ultPct!==key){ G.ultPct=key; ub.style.setProperty('--p',pct+'%'); ub.classList.toggle('ready',cd<=0); ub.querySelector('small').textContent=cd<=0?'READY':Math.ceil(cd)+'s'; }
    if(G.ultHero!==G.heroDef.id){ G.ultHero=G.heroDef.id; ub.querySelector('img').src=ART[G.heroDef.sprite]||ART.hero; } }
  { const pb=$('pauseBtn'); pb.style.display=G.state==='play'?'block':'none'; pb.textContent=(G.paused||G.armOpen)?'▶':'⏸'; $('pausedTag').classList.toggle('show',!!G.paused&&!G.armOpen); }
  { const ab=$('armBtn'), show=G.state==='play'&&!G.armOpen; ab.style.display=show?'block':'none'; ab.classList.toggle('dim',!G.armory); }
  const sq=`${cpUsed()}/${G.cpCap}`; if($('sqTxt').textContent!==sq) $('sqTxt').textContent=sq;
  const counts={}; for(const u of G.units) counts[u.cls]=(counts[u.cls]||0)+1;
  const rk=Object.keys(CLS).filter(c=>counts[c]).map(c=>c+counts[c]).join(',');
  if(G.rosterKey!==rk){ G.rosterKey=rk; $('roster').innerHTML=Object.keys(CLS).filter(c=>counts[c]).map(c=>`<span title="${CLS[c].name}"><img src="${ART[UNIT_SPR[c]]}" alt="${CLS[c].name}"><b>${counts[c]}</b></span>`).join(''); }
  const cb=G.state==='play'?callBonus():0, cbKey=cb?`${G.waveIdx+1}|${cb}`:'';
  if(G.cbKey!==cbKey){ G.cbKey=cbKey; const btn=$('callWave'); if(cb){ btn.style.display='block'; btn.firstChild.nodeValue=`Call wave ${G.waveIdx+1}`; btn.querySelector('small').textContent=`+${cb} bonus coins`; } else btn.style.display='none'; }
  if(G.breakT>0){ const nx=G.waveIdx<W.length?W[G.waveIdx]:null; const types=nx?[...new Set(nx.g.map(g=>/^(boss|mini|div):/.test(g[0])?g[0].slice(g[0].indexOf(':')+1):g[0]))]:[];
    const html=`<h4>Wave ${G.waveIdx} of ${W.length} cleared</h4><div class="coins"><span><i></i>+${G.lastBreakBonus} bonus</span><span><i></i>${G.stack} carried</span></div>`+
      (nx?`<div class="foes">Next wave in ${Math.max(0,Math.ceil(nx.t-G.clock))}s: ${types.map(t=>`<img src="${ART[t==='brute'?'oni':t]||ART.bandit}" alt="${t}">`).join('')}</div>`:'');
    if(G.breakHtml!==html){ G.breakHtml=html; $('breakCard').innerHTML=html; } }
}
function showScreen(id){ if(id!=='hud'){ const g=$('grade'), v=$('vig'); if(g) g.style.opacity='0'; if(v) v.style.opacity='0'; for(const k of ['todfx','todwarm']){ const t=$(k); if(t) t.style.opacity='0'; } }
 ['title','map','end'].forEach(s=>$(s).classList.toggle('hide',s!==id)); }
let _sprStyle=null;
function buildSprCss(){ if(!_sprStyle){ _sprStyle=document.createElement('style'); document.head.appendChild(_sprStyle); }
  const anim=Object.keys(ANIM).map(k=>{ const n=FRAMES(k); return n===3?`.spr-${k}{background-image:url(${ANIM[k]});background-size:300% 100%;aspect-ratio:${(ANIM_META[k]||{ar:1}).ar};animation:sprwalk 1.05s steps(3) infinite;}`:`.spr-${k}{background-image:url(${ANIM[k]});background-size:${n*100}% 100%;background-position:0 0;aspect-ratio:${(ANIM_META[k]||{ar:1}).ar};animation:${n===5?'spr5 1.5s step-end infinite':'none'};}`; });
  const still=Object.keys(ART).filter(k=>!ANIM[k]).map(k=>`.spr-${k}{background-image:url(${ART[k]});background-size:cover;aspect-ratio:1;animation:none;}`);
  const kf='@keyframes spr5{0%{background-position:0% 0}25%{background-position:25% 0}50%{background-position:0% 0}75%{background-position:75% 0}}\n@keyframes spr5c{0%{background-position:0% 100%}25%{background-position:25% 100%}50%{background-position:0% 100%}75%{background-position:75% 100%}}';
  _sprStyle.textContent=[kf].concat(anim,still).join('\n'); }
buildSprCss();
const PACKS=window.GKA_ALL?{core:1,ui:1,chars:1,world:1,bosses:1}:{core:true}; const packWaiters=[];
window.PACKS=PACKS;
window.GK_PACK=function(name){ PACKS[name]=true; buildSprCss();
  if(typeof renderHome==='function'&&document.getElementById('map')&&!document.getElementById('map').classList.contains('hide')) renderHome();
  for(let i=packWaiters.length-1;i>=0;i--) if(packWaiters[i].test()){ const w=packWaiters.splice(i,1)[0]; w.go(); }
  const el=document.getElementById('streamTag');
  if(el){ if(allPacks()){ el.style.display='none'; } else { el.textContent='Loading art… '+Object.keys(PACKS).length+'/5'; } } };
function allPacks(){ return !!(PACKS.core&&PACKS.ui&&PACKS.chars&&PACKS.world&&PACKS.bosses); }
window.allPacks=allPacks;
function whenPacks(test,go){ if(test()) go(); else { packWaiters.push({test,go}); const el=document.getElementById('streamTag'); if(el){ el.style.display='block'; el.textContent='Preparing battlefield…'; } } }
let homeTab='stages';
function statBars(d){ const dps=d.dmg/d.cd; return `<div class="stat">HP<i style="--v:${Math.round(d.hp/950*100)}%"></i></div><div class="stat">DMG<i style="--v:${Math.round(Math.min(1,dps/70)*100)}%"></i></div><div class="stat">SPD<i style="--v:${Math.round(d.speed/7*100)}%"></i></div>`; }
function priceTag(d){ return `🪙 ${d.price}${d.jade?`<br>💠 ${d.jade}`:''}`; }
function canAfford(d){ return SAVE.honor>=d.price&&(SAVE.jade||0)>=(d.jade||0); }
function renderHome(){
  if(PILOT) kayPreload(Math.min(STAGES.length-1,Math.max(0,(SAVE.unlocked||1)-1)));   /* the stage you'll most likely play next */
  restoreFused(); buildSprCss&&buildSprCss();
  if(!SAVE.giftShop){ SAVE.giftShop=true; SAVE.honor+=300; SAVE.jade=(SAVE.jade||0)+5; persist(); homeMsg('Welcome gift: 🪙 300 coins and 💠 5 Spirit Jade to spend on heroes and recruits'); }
  const HD=HEROES[SAVE.hero]||HEROES.ronin;
  $('homeHeroSpr').className='spr spr-'+HD.sprite; $('homeHeroSpr').setAttribute('style',heroGlow(HD)); $('homeHeroName').textContent=HD.name; $('walCoins').textContent=SAVE.honor; $('walJade').textContent=SAVE.jade||0;
  $('titleHero').src=ART[HD.sprite]||ART.hero;
  renderMap();
  $('heroList').innerHTML=Object.entries(HEROES).map(([id,d])=>{
    const owned=SAVE.heroes.includes(id), eq=SAVE.hero===id, locked=d.req!=null&&!(SAVE.stars[d.req]>0);
    if(d.rarity==='Fused'&&!owned) return '';
    const btn=eq?'<button class="hbtn eqd" disabled>Equipped</button>':owned?`<button class="hbtn equip" data-equip="${id}">Equip</button>`:locked?`<button class="hbtn lock" disabled>Stage ${d.req+1}</button>`:`<button class="hbtn buy${canAfford(d)?'':' poor'}" data-buyhero="${id}">${priceTag(d)}</button>`;
    return `<div class="hcard${eq?' eq':''}${HERO_UP[d.sprite]?' div':''}"><span class="rdot ${d.rarity.replace(/ /g,'')}"></span><div class="spr${CROP[d.sprite]?' crop':''} spr-${d.sprite}"${d.spark?` style="${heroGlow(d)}"`:''}></div><b>${d.name}</b><span class="rtag ${d.rarity.replace(/ /g,'')}">${d.rarity}</span><small class="atk">${d.desc}</small><small class="pas">Passive: ${d.passive}</small><small class="nums">${Math.round(d.hp)}hp · ${d.dmg}dmg · ${d.range>=7?'long':d.range>=3?'reach':'close'}</small>${heroPowerTag(d)}${btn}</div>`; }).join('');
  $('unitList').innerHTML=Object.entries(RECRUITS).map(([id,d])=>{
    const owned=d.starter||SAVE.units.includes(id), locked=d.req!=null&&!(SAVE.stars[d.req]>0), c=CLS[id], dd=unitDeal(id,d);
    const btn=owned?`<button class="hbtn own" disabled>${d.starter?'Starter':'Unlocked'}</button>`:locked?`<button class="hbtn lock" disabled>Stage ${d.req+1}</button>`:`<button class="hbtn buy${canAfford(dd)?'':' poor'}" data-buyunit="${id}">${dd.deal?'<span class="deal">Trial deal -30%</span>':''}${priceTag(dd)}</button>`;
    const rng=c.range>=7?'long range':c.range>=3?'medium reach':'close combat';
    return `<div class="hcard"><div class="spr spr-${d.sprite}"></div><b>${d.name}</b><small class="atk">${d.desc}</small><small class="pas">${rng} · ${c.cp} squad cost</small><small class="nums">${c.hp}hp · ${c.dmg}dmg</small>${btn}</div>`; }).join('');
  if(homeTab==='fusion'||homeTab==='specials') renderFusion();
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.tab===homeTab));
  document.querySelectorAll('.tabpane').forEach(p=>p.classList.toggle('hide',p.id!=='tab-'+homeTab));
}
function renderFusion(){
  restoreFused();
  const ICON={meteor:'\u2604',glacier:'\u2744',thunder:'\u26a1',moonbeam:'\u263d',cataclysm:'\u2600'};
  const hex=c=>'#'+(c||0xFFFFFF).toString(16).padStart(6,'0');
  const jade=SAVE.jade||0;
  /* ---------------- Specials tab */
  const own=SAVE.sky2own||[];
  const skyCards=SKY2.map(k=>{
    const o=own.includes(k.id), lv=SAVE.sky2Lv[k.id]||1, eq=SAVE.sky2===k.id, L=Math.min(2,lv-1), maxed=lv>=3, up=maxed?0:k.up[lv-1];
    const pips=[1,2,3].map(n=>`<i class="${o&&n<=lv?'on':''}"></i>`).join('');
    const act=!o
      ? `<button class="gk-btn gold${jade>=k.cost?'':' dim'}" data-sky="${k.id}">Buy · ${k.cost}<span class="gk-jade"></span></button>`
      : `<div class="gk-btnstack">${eq?'<button class="gk-btn ghost" disabled>Equipped</button>':`<button class="gk-btn blue" data-skyeq="${k.id}">Equip</button>`}`+
        `${maxed?'<button class="gk-btn ghost" disabled>Max level</button>':`<button class="gk-btn gold${jade>=up?'':' dim'}" data-skyup="${k.id}">Upgrade to Lv ${lv+1} · ${up}<span class="gk-jade"></span></button>`}</div>`;
    return `<div class="gk-card sky${eq?' eq':''}" style="--c:${hex(k.col)}">${eq?'<span class="gk-ribbon">Equipped</span>':''}
      <div class="gk-icon">${ART['sky_'+k.id]?`<img src="${ART['sky_'+k.id]}" alt="">`:ICON[k.id]}</div>
      <div class="gk-name">${k.name}</div>
      <div class="gk-lv">${pips}</div>
      <div class="gk-desc">${k.desc}</div>
      <div class="gk-stat"><span>${k.n[L]} strike${k.n[L]>1?'s':''}</span><span>${k.dmg[L]}× power</span></div>
      ${act}</div>`; }).join('');
  $('skyShop').innerHTML=`<div class="gk-panel">
      <div class="gk-head"><div><div class="gk-title">Special Attack II</div><div class="gk-sub">A second special, called down from the sky. Buy with Spirit Jade, upgrade to level 3, equip one at a time.</div></div>
      <div class="gk-wallet"><span class="gk-jade"></span>${jade}</div></div>
      <div class="gk-grid wide">${skyCards}</div></div>`;
  /* ---------------- Fusion tab */
  const heroes=(SAVE.heroes||[]).filter(h=>HEROES[h]);
  const sel=window.__fuseSel=(window.__fuseSel||[]).filter(h=>heroes.includes(h));
  const tintStyle=H=>H.spark?`style="${heroGlow(H)}"`:'';
  const heroCard=h=>{ const H=HEROES[h], n=sel.indexOf(h);
    return `<button class="gk-card pick${n>=0?' on':''}${H.rarity==='Fused'?' fused':''}" data-fuse="${h}">${n>=0?`<span class="gk-badge">${n+1}</span>`:''}${H.rarity==='Fused'?'<span class="gk-ribbon">Fused</span>':''}
      <div class="spr spr-${H.sprite}" ${tintStyle(H)}></div><div class="gk-name">${H.name}</div><div class="gk-tag">${ATKN[H.attack]||H.attack} · ${H.dmg} dmg</div></button>`; };
  let preview=`<div class="gk-empty">Select two heroes above to see the result.</div>`;
  if(sel.length===2){
    const A=HEROES[sel[0]], B=HEROES[sel[1]], uA=ULTS[sel[0]]||ULTS.ronin, uB=ULTS[sel[1]]||ULTS.ronin;
    const keep=(uA.mult||0)>=(uB.mult||0)?sel[0]:sel[1], pair=sparkPair(sel[0],sel[1]), base=(A.price>=B.price?A:B);
    preview=`<div class="gk-preview">
        <div class="gk-mini"><div class="spr spr-${A.sprite}" ${tintStyle(A)}></div><span>${A.name}</span></div><b class="gk-op">+</b>
        <div class="gk-mini"><div class="spr spr-${B.sprite}" ${tintStyle(B)}></div><span>${B.name}</span></div><b class="gk-op">=</b>
        <div class="gk-mini result"><div class="spr spr-${base.sprite}" style="${sparkCss(pair)}"></div><span>${fuseName(A.name,B.name)}</span></div></div>
      <div class="gk-table">
        <span>Health</span><b>${Math.round(Math.max(A.hp,B.hp)*1.25)}</b>
        <span>Damage</span><b>${Math.round(Math.max(A.dmg,B.dmg)*1.3)}</b>
        <span>Special Attack I</span><b>${(ULTS[keep]||ULTS.ronin).name}</b>
        <span>Inherited from</span><b>${HEROES[keep].name}</b>
        <span>Attack</span><b>${ATKN[fuseState(A,B).atk]}</b>
        <span>Element</span><b>${EL_NAME[fuseState(A,B).el]||'None'}</b>
        <span>Fusion spark</span><b><i class="gk-swatch" style="background:${hex(pair[0])}"></i><i class="gk-swatch" style="background:${hex(pair[1])}"></i>Combined</b></div>
      ${fuseChooser(A,B,jade)}
      <div class="gk-note">Costs 150 <span class="gk-jade"></span> · both heroes are consumed</div>`;
  }
  const fused=(SAVE.fused||[]).filter(f=>HEROES[f.id]);
  $('fuseBox').innerHTML=`<div class="gk-panel">
      <div class="gk-head"><div><div class="gk-title">Hero Fusion</div><div class="gk-sub">Merge two heroes into a stronger new one with its own colour.</div></div>
      <div class="gk-wallet"><span class="gk-jade"></span>${jade}</div></div>
      <div class="gk-steps"><span><b>1</b>Pick two heroes</span><span><b>2</b>Pick attack and element</span><span><b>3</b>Fuse for 150 jade</span></div>
    </div>
    <div class="gk-panel"><div class="gk-row"><div class="gk-title sm">Choose two heroes</div><div class="gk-count">${sel.length}/2 selected</div></div>
      <div class="gk-grid">${heroes.map(heroCard).join('')}</div></div>
    <div class="gk-panel"><div class="gk-title sm">Result</div>${preview}</div>
    ${fused.length?`<div class="gk-panel"><div class="gk-title sm">Your fused heroes</div><div class="gk-grid">${fused.map(f=>`<div class="gk-card fused${SAVE.hero===f.id?' on':''}"><span class="gk-ribbon">Fused</span>
        <div class="spr spr-${f.sprite}" ${tintStyle(f)}></div><div class="gk-name">${f.name}</div><div class="gk-tag">${ATKN[f.attack]||f.attack}${f.el?' · '+(EL_NAME[f.el]||f.el):''}${f.ultName?' · '+f.ultName:''}</div>
        ${SAVE.hero===f.id?'<button class="gk-btn ghost" disabled>Equipped</button>':`<button class="gk-btn blue" data-equip="${f.id}">Equip</button>`}</div>`).join('')}</div></div>`:''}`;
}
/* ---- fused names: the opening of the first hero + the ending of the second, e.g. Tsukuyomi + Kagutsuchi = Tsukutsuchi */
function sylls(w){ const m=String(w).match(/[^aeiou]*[aeiou]+(?:n(?![aeiou]))?/gi)||[w];
  const rest=String(w).slice(m.join('').length); if(rest) m[m.length-1]+=rest; return m; }
function fuseName(a,b){
  const A=String(a).split(/[\s-]+/)[0], B=String(b).split(/[\s-]+/)[0];
  const sa=sylls(A), sb=sylls(B);
  let head=sa.slice(0,Math.max(1,Math.ceil(sa.length/2))).join(''), tail=sb.slice(Math.floor(sb.length/2)).join('');
  if(tail.length<2) tail=sb.slice(-2).join('');
  let n=(head+tail.toLowerCase());
  if(n.length>12) n=head+tail.slice(-Math.max(3,12-head.length)).toLowerCase();
  if(n.toLowerCase()===A.toLowerCase()||n.toLowerCase()===B.toLowerCase()) n=head+sb.slice(-1)[0].toLowerCase()+'ra';
  return n.charAt(0).toUpperCase()+n.slice(1); }
/* ---- fused colour: a bold hue as far as possible from both parents, so it never looks like either */
function hueOf(c){ const r=((c>>16)&255)/255,g=((c>>8)&255)/255,b=(c&255)/255, mx=Math.max(r,g,b), mn=Math.min(r,g,b); if(mx===mn) return -1;
  const d=mx-mn; let h=mx===r?((g-b)/d+(g<b?6:0)):mx===g?((b-r)/d+2):((r-g)/d+4); return h*60; }
function boldTint(a,b){
  const ca=(ULTS[a]||ULTS.ronin).col, cb=(ULTS[b]||ULTS.ronin).col;
  const ha=hueOf(ca), hb=hueOf(cb), dist=(x,y)=>{ if(y<0) return 180; const d=Math.abs(x-y)%360; return Math.min(d,360-d); };
  let best=0, bestScore=-1;
  for(let h=0;h<360;h+=6){ const sc=Math.min(dist(h,ha),dist(h,hb)); if(sc>bestScore){ bestScore=sc; best=h; } }
  const col=new T.Color().setHSL(best/360,0.92,0.56); return col.getHex(); }
function mixTint(a,b){ return boldTint(a,b); }
function mixTintOld(a,b){ const ca=(ULTS[a]||ULTS.ronin).col, cb=(ULTS[b]||ULTS.ronin).col;
  const r=Math.min(255,(((ca>>16)&255)+((cb>>16)&255))>>1), g=Math.min(255,(((ca>>8)&255)+((cb>>8)&255))>>1), bl=Math.min(255,((ca&255)+(cb&255))>>1);
  return (r<<16)|(g<<8)|bl; }
function parentCol(id){ const f=(SAVE.fused||[]).find(x=>x.id===id); if(f&&f.spark) return f.spark[0]; return (ULTS[id]||ULTS.ronin).col; }
function sparkPair(a,b){ return [parentCol(a),parentCol(b)]; }
function sparkCss(pair){ if(!pair) return ''; const h=c=>'#'+c.toString(16).padStart(6,'0');
  return `--sa:${h(pair[0])};--sb:${h(pair[1])};animation:gkSpark .55s steps(2,jump-none) infinite`; }
function heroGlow(H){ return H&&H.spark?sparkCss(H.spark):''; }
function tintFilter(t){ if(!t) return ''; const hue=tintHue(t);
  const c='#'+t.toString(16).padStart(6,'0');
  return `filter:saturate(1.45) brightness(1.06) drop-shadow(0 0 1.5px ${c}) drop-shadow(0 0 2px ${c}) drop-shadow(0 0 10px ${c})`; }
function tintHue(t){ const r=((t>>16)&255)/255,g=((t>>8)&255)/255,b=(t&255)/255, mx=Math.max(r,g,b), mn=Math.min(r,g,b); let h=0;
  if(mx!==mn){ const d=mx-mn; h=mx===r?((g-b)/d+(g<b?6:0)):mx===g?((b-r)/d+2):((r-g)/d+4); h*=60; }
  return Math.round(h); }
function fuseState(A,B){ const all=FUSE_LONG.concat(FUSE_SHORT); let atk=window.__fuseAtk; if(!all.some(o=>o.k===atk)) atk='orb';
  const opts=[]; for(const e of [ATK_NAT[atk],heroVel(A),heroVel(B)]) if(e&&!opts.includes(e)) opts.push(e);
  let el=window.__fuseEl; if(!opts.includes(el)) el=opts[0]||null; return {atk,el,opts}; }
function fuseChooser(A,B,jade){ const st=fuseState(A,B), hx=c=>'#'+c.toString(16).padStart(6,'0');
  const optBtn=o=>`<button class="gk-opt${st.atk===o.k?' on':''}" data-fuseatk="${o.k}" style="--c:${hx(HCOL[o.k]||0xFFD34D)}"><b>${o.n}</b><small>${o.d}</small></button>`;
  const elBtn=e=>`<button class="gk-opt${st.el===e?' on':''}" data-fuseel="${e}" style="--c:${hx(ELCOL[e]||0xFFFFFF)}"><b><i></i>${EL_NAME[e]||e}</b></button>`;
  const nm=(FUSE_LONG.concat(FUSE_SHORT).find(o=>o.k===st.atk)||{}).n;
  return `<div class="gk-sub2">Long range</div><div class="gk-opts">${FUSE_LONG.map(optBtn).join('')}</div>
      <div class="gk-sub2">Reach, close combat</div><div class="gk-opts">${FUSE_SHORT.map(optBtn).join('')}</div>
      <div class="gk-sub2">Element</div><div class="gk-opts">${st.opts.map(elBtn).join('')}</div>
      <div class="gk-btnrow" style="margin-top:12px"><button class="gk-btn gold big${jade>=150?'':' dim'}" style="width:100%" data-fusego="go">Fuse with ${nm}<small>${EL_NAME[st.el]||'No element'} element</small></button></div>`; }
function buyFused(style){
  const sel=window.__fuseSel||[]; if(sel.length!==2) return;
  if((SAVE.jade||0)<150){ homeMsg('You need 150 Spirit Jade to fuse.'); return; }
  const A=HEROES[sel[0]], B=HEROES[sel[1]], FS=fuseState(A,B);
  const id='fx_'+sel[0]+'_'+sel[1];
  if(HEROES[id]){ homeMsg('You have already fused these two.'); return; }
  SAVE.jade-=150;
  const uA=ULTS[sel[0]]||ULTS.ronin, uB=ULTS[sel[1]]||ULTS.ronin, keepId=(uA.mult||0)>=(uB.mult||0)?sel[0]:sel[1];
  const def={ id, name:fuseName(A.name,B.name), sprite:(A.price>=B.price?A.sprite:B.sprite), tint:0, spark:sparkPair(sel[0],sel[1]), ultFrom:keepId, ultName:(ULTS[keepId]||ULTS.ronin).name,
    rarity:'Fused', price:0, jade:0, req:0,
    hp:Math.round(Math.max(A.hp,B.hp)*1.25), speed:+(Math.max(A.speed,B.speed)*1.1).toFixed(2),
    h:Math.max(A.h,B.h), dmg:Math.round(Math.max(A.dmg,B.dmg)*1.3),
    cd:+(Math.min(A.cd,B.cd)*0.95).toFixed(2),
    attack:FS.atk, el:FS.el, range:FUSE_RANGE[FS.atk]||12.5,
    desc:(FUSE_LONG.concat(FUSE_SHORT).find(o=>o.k===FS.atk)||{}).d||'Fused power',
    passive:'Inherits '+A.name+' and '+B.name, fuseOf:[sel[0],sel[1]], style:FUSE_LONG.some(o=>o.k===FS.atk)?'long':'reach' };
  HEROES[id]=def; ULTS[id]=Object.assign({},ULTS[keepId],{name:def.name+' '+(ULTS[keepId].name.split(' ').pop()),col:def.spark[0],mult:(uA.mult+uB.mult)*0.62});
  ULT_FX[id]=ULT_FX[keepId]||'slash';
  SAVE.fused.push(def);
  SAVE.heroes=SAVE.heroes.filter(h=>h!==sel[0]&&h!==sel[1]); SAVE.heroes.push(id);
  if(SAVE.hero===sel[0]||SAVE.hero===sel[1]) SAVE.hero=id;
  window.__fuseSel=[]; window.__fuseAtk=null; window.__fuseEl=null; persist(); renderHome(); homeMsg(def.name+' created. Equip it in Heroes.');
}
function restoreFused(){ for(const f of (SAVE.fused||[])){
    if(f.fuseOf&&f.fuseOf.length===2&&!f.v2){ const A=HEROES[f.fuseOf[0]]||(SAVE.fused||[]).find(x=>x.id===f.fuseOf[0]), B=HEROES[f.fuseOf[1]]||(SAVE.fused||[]).find(x=>x.id===f.fuseOf[1]);
      if(A&&B){ f.name=fuseName(A.name,B.name); }
      f.v2=true; try{ persist(); }catch(e){} }
    if(f.fuseOf&&!f.spark){ f.spark=sparkPair(f.fuseOf[0],f.fuseOf[1]); f.tint=0; try{ persist(); }catch(e){} }
    if(!HEROES[f.id]){ HEROES[f.id]=f;
  const src=ULTS[f.ultFrom]||ULTS[(f.fuseOf||[])[0]]||ULTS.ronin;
  ULTS[f.id]=Object.assign({},src,{name:f.ultName||f.name+' Unleashed',col:(f.spark&&f.spark[0])||src.col}); ULT_FX[f.id]=ULT_FX[f.ultFrom]||ULT_FX[(f.fuseOf||[])[0]]||'slash'; } } }
let homeMsgT=null;
function homeMsg(t){ $('homeMsg').textContent=t; clearTimeout(homeMsgT); homeMsgT=setTimeout(()=>{ $('homeMsg').textContent=''; },4000); }
document.querySelector('.tabs').addEventListener('click',e=>{ const t=e.target.closest('.tab'); if(!t) return; homeTab=t.dataset.tab; renderHome(); });
$('map').addEventListener('click',e=>{
  const b=e.target.closest('[data-buyhero],[data-buyunit],[data-equip],[data-sky],[data-skyeq],[data-skyup],[data-fuse],[data-fusego],[data-fuseatk],[data-fuseel]'); if(!b) return;
  if(b.dataset.sky){ const k=SKY2.find(x=>x.id===b.dataset.sky);
    if((SAVE.jade||0)<k.cost){ homeMsg('Need '+(k.cost-(SAVE.jade||0))+' more Spirit Jade.'); return; }
    SAVE.jade-=k.cost; SAVE.sky2own.push(k.id); SAVE.sky2Lv[k.id]=1; if(!SAVE.sky2) SAVE.sky2=k.id; persist(); sfx('rank'); homeMsg(k.name+' purchased'); renderHome(); return; }
  if(b.dataset.skyeq){ SAVE.sky2=b.dataset.skyeq; persist(); sfx('rank'); homeMsg(SKY2.find(x=>x.id===SAVE.sky2).name+' equipped'); renderHome(); return; }
  if(b.dataset.skyup){ const k=SKY2.find(x=>x.id===b.dataset.skyup), lv=SAVE.sky2Lv[k.id]||1; if(lv>=3) return;
    const c=k.up[lv-1]; if((SAVE.jade||0)<c){ homeMsg('Need '+(c-(SAVE.jade||0))+' more Spirit Jade.'); return; }
    SAVE.jade-=c; SAVE.sky2Lv[k.id]=lv+1; persist(); sfx('rank'); homeMsg(k.name+' is now level '+(lv+1)); renderHome(); return; }
  if(b.dataset.fuse){ const id=b.dataset.fuse, sel=window.__fuseSel=window.__fuseSel||[];
    const i2=sel.indexOf(id); if(i2>=0) sel.splice(i2,1); else { if(sel.length>=2) sel.shift(); sel.push(id); } renderHome(); return; }
  if(b.dataset.fuseatk){ window.__fuseAtk=b.dataset.fuseatk; window.__fuseEl=null; sfx('rank'); renderHome(); return; }
  if(b.dataset.fuseel){ window.__fuseEl=b.dataset.fuseel; sfx('rank'); renderHome(); return; }
  if(b.dataset.fusego){ buyFused(b.dataset.fusego); return; }
  if(b.dataset.equip){ SAVE.hero=b.dataset.equip; persist(); sfx('rank'); homeMsg(`${HEROES[SAVE.hero].name} equipped`); renderHome(); return; }
  const isHero=!!b.dataset.buyhero, id=b.dataset.buyhero||b.dataset.buyunit, d=isHero?HEROES[id]:unitDeal(id,RECRUITS[id]);
  if(!canAfford(d)){ b.animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:250}); homeMsg(`Need 🪙 ${Math.max(0,d.price-SAVE.honor)} more coins${d.jade&&(SAVE.jade||0)<d.jade?` and 💠 ${d.jade-(SAVE.jade||0)} more jade`:''}. Win stages to earn them.`); return; }
  SAVE.honor-=d.price; SAVE.jade=(SAVE.jade||0)-(d.jade||0);
  if(isHero){ SAVE.heroes.push(id); SAVE.hero=id; homeMsg(`${d.name} joined and is now your hero!`); }
  else { SAVE.units.push(id); if(SAVE.trialDisc) delete SAVE.trialDisc[id]; homeMsg(`${d.name} unlocked: trains at ${ACAD[ACAD_OF(id)]?ACAD[ACAD_OF(id)].name:'its hall'} in every stage`); }
  persist(); sfx('build'); renderHome();
});
/* the few pictures the stage-select overview opens with (three per category, plus the hero): fetched before the rest */
window.GK_CAT_ART=function(){ var o=[ART[(HEROES[SAVE.hero]||HEROES.ronin).art]]; STAGE_CATS.forEach(function(c){ var S=catStats(c); if(S.b>=S.a) [S.a,Math.floor((S.a+S.b)/2),S.b].forEach(function(i){ o.push(BOSS_THUMB(ART[STAGES[i].boss])); }); }); return o.filter(Boolean); };
window.GK_STAGE_ART=function(){ return STAGES.map(function(s){ return BOSS_THUMB(ART[s.boss]); }).filter(Boolean); };
/* v99: stage select is grouped by boss category - an overview of category cards, tap one to see only its stages */
const STAGE_CATS=[
  {id:'oni',name:'Oni & Yokai',blurb:'The first demons of the realm',icon:'👹',from:0,to:14},
  {id:'lords',name:'Yokai Lords',blurb:'Sea, wind and wrath: the great horrors',icon:'🌊',from:15,to:29},
  {id:'twin',name:'Twin Bosses',blurb:'Two bosses on one battlefield',icon:'⚔️',from:30,to:39},
  {id:'kami',name:'Divine Sovereigns',blurb:'The gods of the High Heavens descend',icon:'⛩️',from:40,to:54},
  {id:'tsukumo',name:'Hundred Objects',blurb:'Lanterns, bells and masks awaken',icon:'🏮',from:55,to:64},
  {id:'kaiju',name:'Kaiju Gods',blurb:'Colossal titans, with Divine guardians in tow',icon:'🦖',from:65,to:1e9}];
let mapCat=null;
(function(){ const st=document.createElement('style'); st.textContent=`
.catgrid{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
@media (min-width:700px){ .catgrid{ grid-template-columns:repeat(3,minmax(0,1fr)); } }
.cat{ position:relative; display:flex; flex-direction:column; gap:6px; text-align:left; border:0; border-radius:16px; padding:10px; cursor:pointer; color:#2A2433; background:#fff; box-shadow:0 4px 0 rgba(0,0,0,.25); font-family:"Nunito Sans",sans-serif; overflow:hidden; }
.cat,.cat *{ text-shadow:none !important; }
.cat:focus-visible{ outline:4px solid #fff; outline-offset:3px; }
.cat .pics{ display:flex; justify-content:center; }
.cat .pics img{ width:50px; height:50px; border-radius:50%; object-fit:cover; border:3px solid #fff; background:#E2D6C2; margin-left:-10px; box-shadow:0 2px 0 rgba(0,0,0,.2); }
.cat .pics img:first-child{ margin-left:0; }
.cat h3{ margin:0; font-family:"Lilita One",sans-serif; font-weight:400; font-size:16px; line-height:1.1; }
.cat p{ margin:0; font-size:11.5px; line-height:1.25; opacity:.75; }
.cat .prog{ display:flex; align-items:center; justify-content:space-between; gap:6px; font-size:12px; font-weight:800; }
.cat .bar{ height:7px; border-radius:6px; background:#EADFCB; overflow:hidden; } .cat .bar i{ display:block; height:100%; background:#F5B820; }
.cat .badge{ position:absolute; right:8px; top:8px; font-size:10px; font-weight:900; letter-spacing:.04em; background:#2B3D8F; color:#fff; border-radius:8px; padding:2px 6px; }
.cat.locked{ opacity:.55; cursor:default; } .cat .lockmsg{ font-size:11px; font-weight:800; color:#8A3030; }
.catbar{ display:flex; align-items:center; gap:8px; margin:0 0 8px; }
.catbar button{ border:0; border-radius:12px; padding:8px 12px; font-family:"Lilita One",sans-serif; font-size:14px; color:#fff; background:#2B3D8F; box-shadow:0 3px 0 rgba(0,0,0,.25); cursor:pointer; }
.catbar b{ font-family:"Lilita One",sans-serif; font-weight:400; font-size:17px; flex:1; color:#fff; text-shadow:0 2px 0 rgba(0,0,0,.35); line-height:1.1; }
.catbar span{ font-size:12px; font-weight:800; color:#fff; text-shadow:0 1px 0 rgba(0,0,0,.4); white-space:nowrap; }
`; document.head.appendChild(st); })();
function catRange(c){ return [c.from, Math.min(c.to,STAGES.length-1)]; }
function catStats(c){ const [a,b]=catRange(c); let done=0,stars=0; for(let i=a;i<=b;i++){ if((SAVE.stars[i]||0)>0) done++; stars+=SAVE.stars[i]||0; } return {a,b,n:b-a+1,done,stars}; }
function renderMap(){
  const L=$('stageList'); let html='';
  if(mapCat===null){
    const cur=Math.min(Math.max(0,SAVE.unlocked-1),STAGES.length-1);
    STAGE_CATS.forEach(c=>{ const S=catStats(c); if(S.b<S.a) return; const locked=S.a>=SAVE.unlocked, here=cur>=S.a&&cur<=S.b&&!locked&&S.done<S.n;
      const pic=[S.a,Math.floor((S.a+S.b)/2),S.b].map(i=>BOSS_THUMB(ART[STAGES[i].boss])).filter(Boolean);
      html+=`<button class="cat${locked?' locked':''}" data-cat="${c.id}" aria-label="${c.name}"><div class="pics">${pic.map(u=>`<img src="${u}" alt="" loading="lazy" decoding="async">`).join('')}</div>`+
        `<h3>${c.icon} ${c.name}</h3><p>${c.blurb}</p>`+
        (locked?`<span class="lockmsg">🔒 Clear stage ${S.a} to unlock</span>`:`<div class="prog"><span>${S.done}/${S.n} cleared</span><span style="color:#F5B820">★ ${S.stars}/${S.n*3}</span></div><div class="bar"><i style="width:${Math.round(100*S.done/S.n)}%"></i></div>`)+
        `${here?'<span class="badge">CONTINUE</span>':''}</button>`; });
    L.className='catgrid'; L.innerHTML=html; }
  else {
    const c=STAGE_CATS.find(x=>x.id===mapCat)||STAGE_CATS[0], S=catStats(c);
    html=`<div class="catbar"><button data-back="1" aria-label="Back to categories">← All</button><b>${c.icon} ${c.name}</b><span>${S.done}/${S.n} cleared</span></div>`;
    html+=`<div class="stagegrid">`;
    for(let i=S.a;i<=S.b;i++){ const s=STAGES[i], locked=i>=SAVE.unlocked, stars=SAVE.stars[i]||0, th=THEMES[s.theme];
      html+=`<button class="stage${locked?' locked':''}" data-i="${i}" title="${locked?'Locked':s.name+' — '+BOSSES[s.boss].name}"><span class="no" style="background:${th.stageCol}">${i+1}</span><img src="${BOSS_THUMB(ART[s.boss])}" alt="" loading="lazy" decoding="async"><b>${s.name}</b><span class="stars">${'★'.repeat(stars)}${'☆'.repeat(3-stars)}</span>${stageRule(i)&&!locked?`<span class="v65r" title="${RULES[stageRule(i)].name}">${RULES[stageRule(i)].icon}</span>`:''}</button>`; }
    html+=`</div>`; L.className=''; L.innerHTML=html; }
  renderShops(); if($('walCoins')){ $('walCoins').textContent=SAVE.honor; $('walJade').textContent=SAVE.jade||0; }
}
$('stageList').addEventListener('click',e=>{ const c=e.target.closest('.cat'), bk=e.target.closest('[data-back]');
  if(c){ if(c.classList.contains('locked')){ c.animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:250}); return; } mapCat=c.dataset.cat; sfx('build'); renderMap(); const t=$('tab-stages'); if(t&&t.scrollIntoView) t.scrollIntoView({block:'start'}); return; }
  if(bk){ mapCat=null; sfx('build'); renderMap(); } });
/* after a stage, land back in the category that contains it */
function mapFocus(i){ const c=STAGE_CATS.find(x=>i>=x.from&&i<=x.to); if(c) mapCat=c.id; }
function renderShops(){
  const h=PERKS.map(p=>{ const lv=PK(p.id), max=lv>=pmax(p);
    return `<button class="perk${max?' max':''}" data-p="${p.id}"><b>${p.name}</b><em>Lv ${lv}/${pmax(p)}</em><small>${p.desc} per level</small><small class="now">Now: ${p.at?p.at(lv):'+'+lv+' levels'}</small><span>${max?'Max':'🪙 '+perkCost(p,lv)}</span></button>`; }).join('');
  $('perkList').innerHTML=h; $('endShop').innerHTML=h; $('honorTxt').textContent=SAVE.honor; $('endTreas').textContent=SAVE.honor;
}
$('acctBtn').addEventListener('click',async()=>{ if(Cloud.user){ await Cloud.signOut(); renderHome(); } else { authMsg(Cloud.enabled?'':'Accounts are not configured for this site yet.'); showAuth(true); } });
$('stageList').addEventListener('click',e=>{ const b=e.target.closest('.stage'); if(!b) return; const i=+b.dataset.i; if(i>=SAVE.unlocked) return;
  if(!(PACKS.chars&&PACKS.world&&PACKS.bosses)){ whenPacks(()=>PACKS.chars&&PACKS.world&&PACKS.bosses,()=>{ const el=document.getElementById('streamTag'); if(el) el.style.display='none'; if((SAVE.stars[i]||0)>0&&!window.__skipDiff){ openDiff(i); return; } window.__skipDiff=false; startStage(i); showScreen('hud'); }); return; }
  audioInit(); if(!window.__skipDiff){ window.__pendDiff=0; openLoadout(i); return; } window.__skipDiff=false; startStage(i); });
function buyPerk(e){ const b=e.target.closest('.perk'); if(!b) return; const p=PERKS.find(x=>x.id===b.dataset.p), lv=PK(p.id), c=perkCost(p,lv);
  if(lv>=pmax(p)||SAVE.honor<c){ b.animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:250}); return; }
  SAVE.honor-=c; SAVE.perks[p.id]=(SAVE.perks[p.id]||0)+1; persist(); sfx('buy'); renderShops(); if($('walCoins')) $('walCoins').textContent=SAVE.honor; }
$('perkList').addEventListener('click',buyPerk); $('endShop').addEventListener('click',buyPerk);
function endStage(won){
  if(G.state!=='play') return; G.state=won?'win':'lose'; gsDrive(G); closeArmory(); joy.style.display='none'; inp.active=false; inp.x=inp.y=0;
  const f=G.keepHp/G.keepMax, stars=won?1+(f>=0.5?1:0)+(f>=0.85?1:0):0;
  const carried=G.stack, ingVal=G.ingots*5, starB=won?stars*25:0, bounty=G.bossBounty||0;
  const starMul=(won?(stars>=3?2.5:stars===2?1.5:1):1)*(G.diffReward||1);
  if(won&&G.diff>(SAVE.tier[G.si]||0)) SAVE.tier[G.si]=G.diff;
  const honor=won?Math.round((carried+ingVal+starB+bounty)*starMul):Math.floor((carried+ingVal)/2);
  const prevBest=SAVE.stars[G.si]||0, firstClear=won&&!(SAVE.stars[G.si]>0), jadeMul=stars>=3?3:stars===2?2.5:2, jade=won?Math.round(((G.si+1)*2+stars+(firstClear?5:0))*jadeMul):0;   /* jade x2 / x2.5 / x3 by stars */
  SAVE.honor+=honor; SAVE.jade=(SAVE.jade||0)+jade; if(won) v65Win();
  if(TUT.on||G.si===0){ if(won) SAVE.tut=1; TUT.on=false; tutPulse(null); const tb=$('tutBox'); if(tb) tb.classList.remove('show'); persist(); }
  $('endCoins').innerHTML=`<div><span>Gold still carried</span><span>🪙 ${carried}</span></div><div><span>Ingots (×5)</span><span>🪙 ${ingVal}</span></div>`+
    (won?`<div><span>Star bonus (${stars}★)</span><span>🪙 ${starB}</span></div><div><span>Boss bounty</span><span>🪙 ${bounty}</span></div>`:`<div><span>Retreat penalty</span><span>half kept</span></div>`)+
    `<div><span>Wave and early-call bonuses earned</span><span>🪙 ${G.bonusTotal}</span></div>${won?`<div><span>Star multiplier (${stars}★)</span><span>×${starMul}</span></div>`:''}<div class="tot"><span>Banked to treasury</span><span>🪙 +${honor}</span></div>`+(jade?`<div class="tot"><span>Spirit Jade earned (${stars}★ ×${jadeMul}${firstClear?', first clear':''})</span><span>💠 +${jade}</span></div>`:'')+`<div><span>Treasury total</span><span>🪙 ${SAVE.honor} · 💠 ${SAVE.jade}</span></div>`; if(won){ SAVE.stars[G.si]=Math.max(SAVE.stars[G.si]||0,stars); SAVE.unlocked=Math.max(SAVE.unlocked,Math.min(STAGES.length,G.si+2)); } persist();
  $('endTitle').textContent=won?(G.si===STAGES.length-1?'The oni are vanquished':'Castle held'):'The castle fell';
  $('endStars').innerHTML=won?'★'.repeat(stars)+`<span class="dim">${'★'.repeat(3-stars)}</span>`:'';
  const m=Math.floor(G.time/60), s=String(Math.floor(G.time%60)).padStart(2,'0');
  $('endStats').innerHTML=`Time ${m}:${s}<br>Foes defeated ${G.kills}<br>Structures built ${G.built}<br>Element combos ${G.combos||0}`; renderShops();
  $('nextBtn').style.display=won&&G.si<STAGES.length-1?'inline-block':'none';
  Music.stinger(won?'win':'lose');
  setTimeout(()=>{ showScreen('end'); try{ revealRewards(stars,prevBest,won); }catch(e){ console.error('reveal failed',e&&e.message); } },won?300:900);
}
$('startBtn').addEventListener('click',()=>{ audioInit(); Music.start();
  /* v100: a brand-new player goes straight into the guided first battle instead of a menu full of tabs */
  if(!SAVE.tut&&!((SAVE.stars||[])[0]>0)){ window.__pendDiff=0; startStage(0); showScreen('hud'); return; }
  renderHome(); showScreen('map'); });
$('nextBtn').addEventListener('click',()=>{ audioInit(); const n=G.si+1; renderHome(); showScreen('map'); G.state='title'; window.__pendDiff=0; openLoadout(n); });
$('retryBtn').addEventListener('click',()=>{ audioInit(); const n=G.si; renderHome(); showScreen('map'); G.state='title'; window.__pendDiff=G.diff||0; openLoadout(n); });
$('mapBtn').addEventListener('click',()=>{ renderHome(); showScreen('map'); G.state='title'; });

/* ================================================================ loop */
let last=performance.now();
function frame(now){
  requestAnimationFrame(frame);
  const dt=Math.min((now-last)/1000,0.05); last=now; TIME+=dt;
  if(!G) return;
  cineTick(dt);
  const frozen=G.state==='play'&&(G.paused||G.armOpen||G.cardOpen||(G.cine&&G.cine.freeze));
  if(G.state==='play'&&!frozen){ let sd=dt*cineSlow(); if(G.hitStop>0){ G.hitStop-=dt; sd=dt*0.08; }
    const steps=(window.__fast||1)*(G.cine?1:(SAVE.speed||1)); for(let i=0;i<steps&&G.state==='play';i++) update(sd);
    G.pillT-=dt; if(G.pillColT>0){ G.pillColT-=dt; if(G.pillColT<=0) $('coinPill').classList.remove('up','down'); }
    updateHud(false); }
  else if(frozen) updateHud(false);
  Music.update(G,dt);
  if(toastTimer>0){ toastTimer-=dt; if(toastTimer<=0) $('toast').classList.remove('show'); }
  if(G&&G.breakT>0){ G.breakT-=dt; if(G.breakT<=0) $('breakCard').classList.remove('show'); }
  if(introTimer>0){ introTimer-=dt; if(introTimer<=0) $('intro').classList.remove('show'); }
  render(frozen&&!G.cine?0:dt);
}
['title','map','end'].forEach(id=>{ const el=$(id);
  el.style.backgroundImage=`linear-gradient(180deg, rgba(255,240,248,.06) 0%, rgba(31,28,40,.38) 55%, rgba(31,28,40,.78) 100%), url(./assets/art/title-bg-v114.webp), url(${ART.keyart})`;
  el.style.backgroundSize='cover'; el.style.backgroundPosition='center top'; });
$('avatar').src=ART.hero; $('titleHero').src=ART[(HEROES[SAVE.hero]||HEROES.ronin).sprite]||ART.hero;
(async()=>{ let guest=false; try{ guest=localStorage.getItem('gk-guest')==='1'; }catch(e){}
  const signed=await Cloud.init();
  document.getElementById('auth').style.backgroundImage=`linear-gradient(180deg, rgba(255,240,248,.10) 0%, rgba(31,28,40,.62) 55%, rgba(31,28,40,.88) 100%), url(./assets/art/title-bg-v114.webp), url(${ART.keyart})`;
  if(Cloud.recovery){ showResetMode(); return; }
  if(AUTH_LINK_ERR){ showAuth(true); authMsg('That reset link has expired or was already used. Type your email and tap "Forgot password?" for a new one.'); try{ history.replaceState(null,'',location.pathname+location.search); }catch(e){} return; }
  if(Cloud.enabled&&!signed&&!guest) showAuth(true);
})();
startStage(0); G.state='title'; showScreen('title'); $('toast').classList.remove('show'); toastTimer=0;
requestAnimationFrame(frame);
window.__T={ base:()=>[Object.keys(BS.tp).length,Object.keys(BASE3D).length], crw:()=>({n:CRW.inst.size,lo:CRW.lo,types:Object.keys(CRW.tp).length,loReady:Object.values(CRW.tp).filter(c=>c&&c.loM).length}), pilot:()=>PILOT, ucard:()=>ultCard(G.heroDef||HEROES.ronin,ULTS[(G.heroDef||{}).id]||ULTS.ronin), fxn:()=>Object.fromEntries(Object.entries(FX).map(([k,v])=>[k,v.items.length])), bst:()=>G.boss&&{st:G.boss.st,ck:G.boss.castKind}, kill:e=>killEnemy(e,null), themes:()=>STAGES.map(x=>x.theme), unit:(c,n)=>{ for(let i=0;i<(n||1);i++) spawnUnit(c,G.hero.x+rand(-3,3),G.hero.z+rand(-3,3)); return G.units.length; }, w3:()=>!!_w3d, th:(x,z)=>TH(x,z), ch3:()=>CH3()&&CH3().stats(), ch3keys:()=>CH3()?CH3().keys():[], acad:()=>G&&G.acad, twKind:k=>chooseTowerKind(k), offerTw:id=>offerTowerKind(G.towers[id]), rdr:()=>renderer, scn:()=>scene, gfx:()=>GFX, models3d:MODELS3D, kit3d:()=>load3DKit().then(()=>true), perf:()=>perfStats(), three:()=>T.REVISION, lay:(si,units)=>{ if(units) SAVE.units=units; const L=genLayout(si); return {keep:KEEP,lanes:STAGES[si].lanes.length,pads:L.pads.map(p=>({k:p.kind,id:p.id,x:p.x,z:p.z,a:angOf(p.x,p.z)}))}; }, tod:()=>G&&G.tod&&Object.assign(todState(G.tod.t),{t:G.tod.t}), setTod:t=>{ if(G&&G.tod){ G.tod.t=t; G.tod.k=0; } }, ult:()=>{ G.ultCd=0; castUlt(); }, sky:()=>{ G.sky2Cd=0; castSky(); }, nst:()=>STAGES.length, summon:()=>castSummon(), ally:()=>G&&G.ally&&{id:G.ally.id,t:G.ally.t,x:G.ally.x}, combo:(e,el,d)=>hitEnemy(e,d||10,G.hero,el,1), sky:()=>({has:hasSky(),cd:Math.round(G.sky2Cd||0),max:sky2Max(),falling:(G.skyFall||[]).length}), castSky:()=>castSky(), diff:()=>({diff:G.diff,mul:G.diffMul,reward:G.diffReward,tiers:SAVE.tier}), ql:()=>({quality:QL,fps:Math.round(_fps)}), muts:()=>G.enemies.filter(e=>e.mut).map(e=>({m:e.mut,hp:Math.round(e.hp),max:Math.round(e.max),ward:Math.round(e.ward||0)})), cards:()=>({taken:G.cards,mods:G.mods}), offer:()=>offerCards(), spawn:(t,l)=>spawnEnemy(t,l||0), snd:()=>SND.dbg(), hpn:()=>B.hpBg.n, gs:()=>gsState, camQ:()=>camQ.toArray(), camBill:()=>camBill.toArray(), frames:k=>FRAMES(k), sb:k=>SB[k], packs:()=>PACKS, fx:()=>FX, layout:()=>LAYOUT, home:()=>{ renderHome(); showScreen('map'); }, music:()=>Music.dbg(), ac:()=>AC&&AC.state, build:id=>{ const p=G.pads.find(x=>x.id===id); if(p){ p.done=true; p.active=false; p.g.visible=false; p.el.style.display='none'; buildStructure(p); } }, step:(n,dt)=>{ for(let i=0;i<n;i++){ TIME+=dt; update(dt); } }, towers:()=>Object.values(G.towers).map(t=>({tier:t.tier,cannon:!!t.cannon,d3:!!(t.obj&&t.obj.userData.model3d),gun:!!(t.obj&&t.obj.userData.gun),aim:t.obj&&t.obj.userData.gun?+t.obj.userData.gun.rotation.y.toFixed(2):null})), et:k=>{ G.stack+=9999; placeETower(k); return G.etowers.length; }, fence:()=>Object.values(G.fences).map(f=>[f.built,Math.round(f.max),f.tier||1]), boss:()=>{ const e=G&&G.boss; return e&&{kind:e.kind,trait:e.trait,phase:e.phase,hp:e.hp,max:e.max,guard:e.guard,guardMax:e.guardMax,broke:e.brokeT,inv:e.invT,st:e.st}; }, troopMul:c=>troopMul(c), troopHp:c=>troopHpMul(c), buy:id=>{ const u=UPG.find(x=>x.id===id); if(u.rep) G.lvls[id]=(G.lvls[id]||0)+1; else G.up.add(id); if(id==='oni1'||/^d_/.test(id)) rescaleHp(); }, forceMut:(e,id)=>forceMut(e,id), spawnBoss:k=>{ const e=spawnEnemy('boss:'+k,0); e.x=G.hero.x; e.z=G.hero.z-4.5; e.atkT=999; e.speed=0; return 1; }, G:()=>G, start:i=>startStage(i), save:()=>SAVE, clock:t=>{ G.clock=t; }, give:(g,i)=>{ G.stack+=g; G.ingots+=i; } };
})();
