(()=>{const host=document.getElementById("laptop"),root=host.attachShadow({mode:"open"});root.innerHTML="<style>\n*{box-sizing:border-box}.desk{margin:0;background:#070e18;color:#f5f8ff;font:16px/1.35 \"Segoe UI\",Arial,sans-serif;display:grid;place-items:center;min-height:0}#room{width:100%;aspect-ratio:1672/941;position:relative;container-type:inline-size;background:#181825 center/100% 100%}\nbutton{color:inherit;background:transparent;border:none;cursor:pointer;font:inherit;font-weight:600;transition:background .15s;border-radius:.6em;padding:.6em .85em;display:inline-flex;gap:.55em;align-items:center;justify-content:center}button:hover,button:focus-visible{background:#26435a;outline:2px solid #6dfcdb}button:active{transform:translateY(1px)}svg{width:1.28em;height:1.28em;flex:none;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}\n#glass{position:absolute;inset:6.62% 13.14% 17.45% 13.55%;overflow:clip;isolation:isolate;z-index:2;border-radius:.45cqw}#screen{position:absolute;inset:0;background:radial-gradient(ellipse at 70% 0%,#173052,transparent 58%),linear-gradient(130deg,#08101b,#101f31);border-radius:.32em;display:grid;grid-template-rows:16% 74% 10%;font-size:1.45cqw;padding:0 1.15em;overflow:hidden;--mint:#66fbd9;--muted:#b3c9df}\nheader,footer,.row{display:flex;align-items:center;gap:.7em}header{border-bottom:2px solid var(--mint);font-size:1.15em}header b{font-size:1.9em;letter-spacing:-.04em}header svg{color:var(--mint);width:2.6em;height:2.6em}header span,footer button:last-child,.row strong{margin-left:auto}header button,kbd{border:1px solid #b2c8dc;padding:.1em .45em;border-radius:.32em}header button{font-size:1.3em}footer{font-size:.8em;color:var(--muted);justify-content:space-between}footer button{padding:.35em .6em}kbd{font:inherit}\nmain{display:grid;grid-template-columns:24% 76%;min-height:0}nav{padding:1em .8em 0 0;border-right:1px solid #41647c;display:flex;flex-direction:column;gap:.32em}nav button{justify-content:flex-start;padding:.72em .55em;font-size:.97em}nav button[aria-current]{background:linear-gradient(110deg,#124148,#256560);box-shadow:inset 0 0 0 1px #5feace;color:#ecfffa}\narticle{min-width:0;overflow:auto;scrollbar-color:#466481 transparent;padding:.95em .15em .35em 1.3em}h1,h2,p{margin:0}h1{font-size:1.69em;letter-spacing:-.035em;margin-bottom:.48em}h2{font-size:1.18em;margin-bottom:.25em}p{color:var(--muted);font-size:.9em;margin:.4em 0 .85em}.cols{display:grid;grid-template-columns:1.93fr 1fr;gap:1em}.card{background:linear-gradient(130deg,#1b3148aa,#101b2caa);border:1px solid #43586b;border-radius:.85em;padding:.75em 1em;min-width:0}.row{padding:.54em 0;border-bottom:1px solid #42546a;font-variant-numeric:tabular-nums}.row:last-child{border:0}.row strong{white-space:nowrap} .plus{color:#72f999;font-weight:700}.loss{color:#ffb98e}.mint{color:var(--mint)}.poster{background:#153348 81.6% 40%/570% auto;display:flex;align-items:end;padding:.65em;min-height:11em}.poster button{width:100%;padding:.69em .2em;font-size:.95em}.primary{background:var(--mint);color:#082328;font-weight:750}.primary:hover,.primary:focus-visible{background:#b4ffed;color:#071d2c}.secondary{background:#223d55;box-shadow:inset 0 0 0 1px #55718b}.actions{display:flex;gap:.55em;align-items:center;flex-wrap:wrap;margin-top:.7em;font-size:.9em}.list{display:grid;gap:.55em}.entry{display:flex;align-items:center;text-align:left;width:100%;justify-content:space-between}.entry small{display:block;color:var(--muted);font-weight:400;margin-top:.25em}.entry span:last-child{color:var(--mint)}.compact{font-size:.89em}.paper{background:#f8f3e8;color:#182a39;border-radius:.55em;padding:.84em 1.15em;border-left:.38em solid #4ee2c0}.paper p{color:#293e4f}.paper small{color:#365563}.paper h2{margin:.25em 0}.cover{height:100%;display:grid;place-content:center;text-align:center;justify-items:center;gap:.8em}.cover svg{font-size:3em;color:var(--mint)}#screen:has(.cover){display:block}#status{color:var(--mint);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tabs{display:flex;gap:.45em;font-size:.85em;margin-bottom:.65em}.tabs button{padding:.45em .7em}.dot{background:#75f7c4;border-radius:100%;width:.42em;height:.42em;margin-left:auto}\n@container desk (max-width:0px){.desk{display:block}#room{width:100%;aspect-ratio:auto;background-size:cover;background-position:left center;min-height:660px;padding:clamp(74px,23cqw,100px) 2cqw 3cqw;background-size:820% auto;background-position:left 31%;position:relative;isolation:isolate}#room:before{content:\"\";position:absolute;inset:0;background:inherit;background-position:right 31%;clip-path:polygon(55% 0,100% 0,100% 100%,55% 100%);z-index:-1}#screen{position:relative;inset:auto;border:5px solid #29272b;border-radius:1em;font-size:clamp(12px,4.2cqw,19px);grid-template-rows:auto 1fr auto;min-height:calc(660px - 3cqw - clamp(74px,23cqw,100px));padding:0 .8em}header{padding:.7em 0;font-size:.88em}header b{font-size:1.5em}header svg{width:2em;height:2em}main{display:block}nav{display:grid;grid-template-columns:repeat(3,1fr);border:0;padding:.6em 0;gap:.25em}nav button{font-size:.81em;flex-direction:column;gap:.3em;padding:.6em 0;position:relative}.dot{position:absolute;right:13%;top:12%}article{padding:.65em .1em;overflow:visible}.cols{grid-template-columns:1fr}.poster{background:#16334a;min-height:0;background-image:none!important}.poster button{min-height:3em}footer{padding:.6em 0;flex-wrap:wrap}#status{white-space:normal;flex:1}h1{font-size:1.5em}.actions button{min-height:3em}.entry{gap:.4em}.row{gap:.4em}.card{padding:.65em .72em}#screen:has(.cover){display:grid;grid-template-rows:1fr}}\n.file{font-size:.92em}.pager,.decide{display:flex;align-items:center;gap:.55em}.pager b{flex:1;text-align:center}.file button{padding:.44em .8em}.pager button:nth-child(n+3){font-size:1.28em;padding:.2em .75em}.count{text-align:center;color:var(--mint);font-weight:bold;padding:.34em}.sheet{background:linear-gradient(115deg,#fffdf5,#f8f2e5);color:#152536;padding:.85em 1em;display:flow-root;line-height:1.36;min-height:12.4em}.sheet>svg,.entry svg{float:right;width:5.7em;height:auto;stroke:none;fill:initial;margin:0 0 .4em .8em}.entry svg{float:none;margin:0 .8em 0 0;width:2.55em}.entry span:first-of-type{flex:1}.sheet p{color:inherit;margin:.42em 0;font-size:1em}.meta{margin:.4em 0;font-size:.94em}.ink{display:inline-block;font-size:1.35em;position:relative;font-style:italic;line-height:1.3;margin:0 .4em .15em}.ink svg{position:absolute;width:115%;height:.5em;left:-5%;bottom:-.18em;stroke-width:1.1}.decide{margin-top:.55em}.decide button:nth-child(2){flex:1}\n@container desk (max-width:0px){.file{font-size:1em}.file button{padding:.65em .4em}.sheet>svg{width:4.5em}.meta{line-height:1.5}.decide{flex-wrap:wrap;gap:.35em}.decide button{flex:auto}.pager button:nth-child(n+3){padding:.3em .55em}.sheet{padding:.8em}.entry{padding:.6em}.entry svg{width:2em}.entry span:last-child{text-align:right;max-width:28%}}.bank{font-size:.94em;line-height:1.28}.banktop{display:flex;align-items:center;gap:.55em;margin-bottom:.65em}.banktop strong{font-size:1.36em;letter-spacing:-.03em}.banktop svg{color:#ffce7e;font-size:1.45em}.banktop button,.banktop small{margin-left:auto;font-size:.88em;padding:.35em .6em}.banktop small{color:#ffce7e}.signin{display:grid;grid-template-columns:42% 1fr;border:1px solid #41647c;border-radius:.85em;overflow:hidden;background:#102338}.welcome{background:radial-gradient(circle at 30% 100%,#e39652,#8e3e5a 34%,#272857 79%);padding:1em;position:relative;overflow:hidden}.welcome svg{position:absolute;width:12em;height:12em;bottom:-2em;left:1em;color:#ffdf9a;stroke-width:.52}.welcome b{font-size:1.24em}.credentials{padding:.8em 1em}.bank label{display:block;font-weight:600;font-size:.94em}.bank input{display:block;width:100%;margin:.25em 0 .58em;border:1px solid #547089;border-radius:.45em;background:#081827;color:white;font:inherit;padding:.45em .7em;outline-color:var(--mint)}.bank button{padding:.52em .7em}.credentials button{width:100%}.bank p{margin:.47em 0}.bank .err{color:#ffb59a}.bankwait{display:grid;place-items:center;padding:3em 0;gap:1em}.bankwait progress{width:70%;accent-color:var(--mint)}.accounts{display:grid;grid-template-columns:1fr 1fr;gap:.7em}.accounts .card:first-child{background:linear-gradient(125deg,#13575c,#143543)}.accounts b{display:block;font-size:1.45em;margin-top:.17em}.bank .row{padding:.45em 0}.bank .actions{margin-top:.65em}.bank .card{padding:.77em}.bank .money{max-width:15em}.bank .demo{background:transparent;color:var(--mint);padding:.3em 0;text-decoration:underline;font-size:.9em}.bank .signnote{font-size:.85em;color:#d5e4fa}.bank .log{max-height:13em;overflow:auto}\n@container desk (max-width:0px){.signin{display:block}.welcome{padding:.85em}.welcome svg{width:6em;height:6em;left:auto;right:0}.banktop strong{font-size:1.15em}.banktop small{padding:0}.accounts{grid-template-columns:1fr}.bank button{min-height:2.7em}.bank .actions{font-size:1em}.bank .row{gap:.42em;flex-wrap:wrap}.bank .row strong{white-space:normal}}.startdesk,.boot{grid-row:1/-1;display:grid;align-content:center;justify-items:center;gap:1em;background:radial-gradient(ellipse at 10% 110%,#854b60,transparent 58%),radial-gradient(ellipse at 92% 10%,#146069,transparent 60%);margin:0 -1.15em;position:relative;overflow:hidden}.startdesk>svg,.boot>svg{position:absolute;width:24em;height:24em;right:-5em;bottom:-6em;opacity:.13;stroke-width:.35;pointer-events:none}.dock{display:grid;grid-template-columns:repeat(3,1fr);gap:.66em;width:84%}.dock button{flex-direction:column;background:#091828a6;border:1px solid #ffffff36;padding:.78em .2em;position:relative}.dock button:hover{background:#234e62}.dock svg,.avatar{font-size:1.55em;background:var(--tile,#3b86ba);border-radius:.5em;width:2em;height:2em;padding:.35em}.dock .dot{position:absolute;top:.7em;right:.7em}.deskbar{display:flex;align-items:center;width:84%;gap:.6em}.deskbar strong{font-size:1.5em}.deskbar span{margin-left:auto}.deskbar button{background:#0b1b2fa8;padding:.35em .6em}.avatar{display:grid;place-items:center;border-radius:50%;background:#146575;border:1px solid var(--mint);width:3em;height:3em}.boot b{font-size:1.6em}.boot progress{width:42%;accent-color:var(--mint)}.boot small,.startdesk small{color:#d9ebff}.boot button{position:absolute;bottom:.6em;right:1em}.homekey{font-size:.78em}.homekey svg{width:1.25em;height:1.25em}\n@container desk (max-width:0px){.dock{grid-template-columns:repeat(2,1fr);width:90%}.startdesk,.boot{min-height:545px;margin:0 -.8em}.deskbar{width:90%;flex-wrap:wrap}.deskbar strong{font-size:1.2em}.deskbar button{font-size:.9em}header b{font-size:1.15em}header{gap:.35em}.homekey{font-size:.9em}.homekey svg{display:none}}.autofield{height:2.22em;background:#081827;border:1px solid #547089;padding:.43em .65em;margin:.2em 0 .55em;border-radius:.42em}.credentials progress{width:100%;accent-color:var(--mint)}.credentials p{margin-bottom:0;color:var(--mint)}.deskbar .company{font-size:1.28em;padding:.2em .45em;max-width:60%;overflow-wrap:anywhere;text-align:left}.company:after{content:\" ✎\";color:var(--mint)}.boot .company:after{content:none}.boot .company{max-width:90%;overflow-wrap:anywhere}.naming{width:85%;overflow-wrap:anywhere}.naming input{font:inherit;width:100%;padding:.55em;border-radius:.5em;border:1px solid var(--mint);background:#102338;color:white}.autofield{height:auto;min-height:2.22em;overflow-wrap:anywhere}.deskbar{flex-wrap:wrap}@container desk (max-width:0px){.deskbar .company{font-size:1em;max-width:100%}}.dock button:last-child{grid-column:1/-1;flex-direction:row;padding:.38em}.badge{background:#ffcb86;color:#142231;border-radius:1em;font-size:.81em;padding:.1em .45em;margin-left:auto}.dock .badge{margin:0}nav button{padding:.51em .5em}.post{font-size:.94em}.posthead,.folders{display:flex;align-items:center;gap:.45em;margin-bottom:.6em}.posthead b{font-size:1.28em}.posthead span{margin-left:auto;color:var(--mint);overflow-wrap:anywhere;font-size:.9em}.folders{flex-wrap:wrap;font-size:.9em}.folders button,.post .actions button{padding:.51em .65em}.folders button:last-child{margin-left:auto}.messages,.letterbox{overflow:auto;max-height:15em;scrollbar-color:#466481 transparent}.post .message{display:grid;grid-template-columns:30% 1fr auto;width:100%;text-align:left;background:#132638;padding:.68em .7em;border-bottom:1px solid #36506b;border-radius:.22em;font-size:.95em;color:#bed1e3}.message strong,.message span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.message small{color:#c3d6e8}.post .fresh{border-left:.25em solid var(--mint);background:#19384b;color:white}.post .fresh span,.letterbox small{color:var(--mint)}.post button.message:hover{background:#24526a;outline-offset:-2px}.letterbox{padding:1em;background:#142b40;border-radius:.65em;overflow-wrap:anywhere;max-height:12.4em}.letterbox h2{margin:.4em 0}.letterbox p{white-space:pre-wrap;color:#e5f1ff;font-size:1em}.post input,.post select,.post textarea{width:100%;display:block;background:#0a1a29;color:white;border:1px solid #4e6f84;border-radius:.45em;padding:.44em .65em;margin:.2em 0 .45em;font:inherit}.post textarea{height:5em;resize:none}.post small{color:#99e4db}\n#screen .notice{position:absolute;bottom:.6em;right:.8em;width:min(22em,94%);display:flex;align-items:center;gap:.55em;background:#13283b;border:1px solid #5ae9cf;border-radius:.7em;box-shadow:0 .6em 2em #0009;padding:.3em;z-index:5;font-size:.89em}.notice button:first-child{text-align:left;justify-content:start;flex:1;min-width:0}.notice svg,.notice small{color:var(--mint)}.notice small{display:block;margin-bottom:.2em}.notice button{padding:.45em}\n@container desk (max-width:0px){.dock button{padding:.5em .2em}.dock button:last-child{padding:.46em}.post .message{grid-template-columns:1fr auto}.message strong{grid-row:2;grid-column:1/-1}.posthead{flex-wrap:wrap}.folders button{padding:.65em .5em}.messages{max-height:20em}nav button:last-child{grid-column:1/-1;flex-direction:row}.badge{margin-left:0}#screen .notice{bottom:1em;right:3%;font-size:1em}.letterbox{max-height:20em}}#screen:has(.notice) .startdesk>small{visibility:hidden}#screen:has(.cover){background:#060a11}.cover svg{color:#70f9d9}.boot.power{background:radial-gradient(ellipse at center,#102c43,#030913 72%)}.startup svg{width:5em;height:5em;color:var(--mint);stroke-width:1;animation:poweron 1.5s ease-out both}@keyframes poweron{from{opacity:0;transform:scale(.75)}to{opacity:1;transform:scale(1)}}@media(prefers-reduced-motion:reduce){.startup svg{animation:none}}\n#room>.fairwheel{position:absolute;left:0;top:0;width:12.38%;height:38%;pointer-events:none;stroke:none;fill:none;overflow:hidden;clip-path:polygon(48% 0,100% 0,100% 82%,84% 84%,64% 91%,24% 85%,5% 69%,16% 53%);filter:blur(.128cqw)}\n.fw-spin,.fw-car{transform-origin:0 0;animation:turnwheel 32s linear infinite}\n.fw-car{animation-direction:reverse}\n@keyframes turnwheel{to{transform:rotate(360deg)}}\n:host([data-paused]) .fw-spin,:host([data-paused]) .fw-car,:host([data-paused]) .crowd g{animation-play-state:paused}\n@container desk (max-width:0px){.fairwheel{display:none}}\n\n#room>.crowd{position:absolute;top:37%;left:0;width:12.38%;height:11%;pointer-events:none;stroke:none;fill:none;overflow:hidden;clip-path:polygon(0 0,100% 0,100% 88%,18% 100%,9% 93%,0 66%);filter:blur(.103cqw)}\n.crowd .passing{animation:passby var(--time) linear var(--offset) infinite}\n.crowd .backwards{animation-direction:reverse}\n.crowd .stride,.crowd .swing,.crowd .knee,.crowd .bodywalk{transform-origin:0 0;animation:stride var(--pace) ease-in-out infinite}\n.crowd .swing{animation-name:swing}\n.crowd .knee{animation-name:knee}\n.crowd .bodywalk{animation-name:bob}\n.crowd .other,.crowd .other .knee{animation-delay:calc(-.5 * var(--pace))}\n@keyframes passby{from{transform:translateX(-15px)}to{transform:translateX(128px)}}\n@keyframes stride{0%,100%{transform:rotate(-25deg)}50%{transform:rotate(25deg)}}\n@keyframes swing{0%,100%{transform:rotate(24deg)}50%{transform:rotate(-24deg)}}\n@keyframes knee{0%,100%{transform:rotate(5deg)}48%{transform:rotate(3deg)}72%{transform:rotate(48deg)}}\n@keyframes bob{0%,50%,100%{transform:translateY(.45px)}25%,75%{transform:translateY(-.45px)}}\n\n@container desk (max-width:0px){.crowd{display:none}}\n#screen:has(.window){display:block;padding:0}.window{display:grid;height:100%;grid-template-rows:11% minmax(0,1fr);background:#101f31;min-width:0}.winbar{display:flex;align-items:center;padding:0 .7em;gap:.6em;background:#081727;border-bottom:1px solid #446080}.winbar>svg{color:var(--mint)}.winbar span{margin-left:auto;color:#bed3e5;font-size:.81em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.winbar button{font-size:.86em;padding:.35em .6em}.winbar button:last-child{font-size:1.28em;padding:.1em .45em}.window article{padding:1em 1.4em;position:relative}.window article:has(.post){padding:0;overflow:hidden}.window .actions button,.window .tabs button{padding:.53em .75em}.window .actions{margin-top:.7em}.flash{position:absolute;bottom:.4em;left:1em;font-size:.82em;color:var(--mint);background:#081627;padding:.35em .62em;border-radius:.35em;pointer-events:none}\n.post{display:grid;grid-template-columns:20% 33% 47%;height:100%;color:#122b42;background:#fff;font-size:.88em;line-height:1.32}.post>*{min-width:0;overflow:auto;scrollbar-width:thin}.post button{border-radius:.45em;font-size:.96em;padding:.63em .7em}.post button:hover,.post button:focus-visible{background:#d9ecfb;color:#113e65;outline:0}.rail{background:#132942;color:#d5e5fa;padding:.8em .48em}.rail button{width:100%;justify-content:flex-start;padding:.8em .5em;font-size:.92em;gap:.43em}.rail button small{margin-left:auto}.rail .chosen{background:#294b6d;color:#fff}.post .compose{background:#2277c5;color:white;justify-content:center}.rail .compose{margin-bottom:1em}.inlist{background:#f4f7fc;display:flex;flex-direction:column;border-right:1px solid #d5dfeb}.inlist label{display:flex;align-items:center;gap:.4em;margin:.6em;background:#fff;border:1px solid #d1dce8;border-radius:.48em;padding:.45em .55em}.post input,.post select,.post textarea{background:white;color:#182f42;font:inherit;min-width:0;width:100%;border:0}.results{overflow:auto;scrollbar-width:thin}.results p,.reader p{color:#264053;font-size:1em;white-space:pre-wrap;overflow-wrap:anywhere;margin:1em 0;line-height:1.52}.results p{margin:1em}.results .letterrow{width:100%;display:grid;grid-template-columns:1fr auto;gap:.12em;text-align:left;border-bottom:1px solid #d9e3ed;border-radius:0;padding:.74em .85em;font-weight:400}.letterrow b,.letterrow em{grid-column:1/-1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.letterrow b{font-weight:500}.letterrow em,.post small{color:#5d7189;font-size:.87em;font-style:normal}.letterrow.unread b,.letterrow.unread span{font-weight:700}.letterrow.unread span:before{content:'● ';color:#1676cc;font-size:.8em}.letterrow.current{background:#d9ebff;box-shadow:inset .26em 0 #2582ce}.rail small{color:#b4d9ff}.reader,.composebox{padding:1em 1.15em;overflow-wrap:anywhere}.reader h2{margin:.75em 0;font-size:1.35em}.tools{display:flex;align-items:center;border-bottom:1px solid #dbe3eb;padding-bottom:.6em;gap:.1em}.tools button{font-size:.84em;color:#3e5874;padding:.45em}.tools button:last-child{margin-left:auto}.tools button span{display:none}.tools .star{font-size:1.35em;color:#ad6d00;padding:.12em}.sender{display:flex;align-items:center;font-size:.84em;gap:.6em;color:#506379}.sender strong{color:#162e46}.sender>b{background:#d0f0ea;color:#086457;border-radius:50%;width:2.6em;height:2.6em;display:grid;place-items:center;flex:none}.sender small{margin-left:auto;white-space:nowrap}.reader details,.reply{border:1px solid #d4dfeb;background:#f3f7fa;border-radius:.6em;padding:.62em;margin-bottom:.6em}.reader summary{cursor:pointer;color:#1663a0}.reader .reply{color:#1561a4}.blank{display:grid;place-content:center;justify-items:center;gap:.6em;color:#748599}.blank svg{font-size:2em}.composebox{grid-column:2/-1;display:grid;grid-template-rows:auto auto auto 1fr auto auto;gap:.48em}.composebox label{display:flex;gap:.8em}.composebox input,.composebox label,.composebox textarea{padding:.45em;border-bottom:1px solid #dbe4eb}.composebox textarea{resize:none}\n.panelgrid{display:grid;grid-template-columns:1fr 1fr;gap:1em;margin-top:1em}.panelgrid .card{padding:1.2em}.panelgrid h2,.ledger h2{margin:.65em 0}.panelgrid strong{display:block;font-size:1.68em;margin:.5em 0}.panelgrid meter{width:100%;height:1.5em}.panelgrid .actions{flex-wrap:nowrap}.panelgrid button{font-size:.95em}.businessid{font-size:.8em;letter-spacing:.1em;color:var(--mint)}.window .bank{max-width:48em;margin:auto}.banktop{border-bottom:1px solid #796a4d;padding-bottom:.55em}.window .bank .accounts .card:first-child{background:linear-gradient(115deg,#145d59,#104344)}.window .bank .primary{background:#ffd48b}.window .bank .row{padding:.52em 0}.window .signin{min-height:17em}.window .credentials{padding:1.55em}.window .welcome{padding:1.5em}.banktop strong{color:#ffe0a2}.window .ledger{padding:.25em 1em}.window .ledger h1{font-size:1.38em}.window .ledger .row{padding:.42em 0}.window .sheet{min-height:12.8em}.window .entry{padding:.6em 1em}.window .cover{height:100%}\n@container desk (max-width:0px){.window{min-height:535px;grid-template-rows:auto 1fr}.winbar{min-height:3em}.window article{padding:.8em}.post{display:flex;flex-direction:column;height:auto}.rail{display:flex;flex-wrap:wrap}.rail button{width:auto}.rail .compose{margin:0}.results{max-height:12em}.panelgrid{grid-template-columns:1fr}.window .credentials{padding:1em}.composebox textarea{height:9em}}\n#screen:has(.exited){display:grid;grid-template-rows:1fr;background:#050b13}.exited{display:grid;place-items:center}\n#screen:has(.window) .notice{font-size:.76em}.window .card{overflow-wrap:anywhere}.window article:has(.sheet){padding:.55em 1.2em}\n#screen .deskbar{width:90%;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1.14fr) auto auto;gap:.45em;align-items:center}\n#screen .deskbar .company{max-width:100%;font-size:1.04em;justify-content:start;line-height:1.25}\n.deskbar .wxTile{display:flex;align-items:center;gap:.46em;min-width:0;text-align:left;justify-content:start;border:1px solid #65f4d43d}\n.wxTile b{font-size:1.6em}.wxTile div{min-width:0}.wxTile strong,.wxTile small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.deskbar .wxTile strong{font-size:.98em}\n.deskbar .wxTile small,.deskbar time small{font-size:.77em;font-weight:400}.deskbar time{text-align:right;font-size:1.15em;font-weight:600;line-height:1.25;font-variant-numeric:tabular-nums}.deskbar time small{display:block}\n.deskbar button[data-act=close]{font-size:.83em;max-width:8.9em;color:#ffe1cf}\n@container desk (max-width:0px){#screen .deskbar{grid-template-columns:1fr 1fr}.deskbar button[data-act=close]{justify-self:end}}\n#room:after{content:\"\";position:absolute;inset:0;pointer-events:none;z-index:1;backdrop-filter:var(--roomlight,brightness(1));background:linear-gradient(115deg,rgba(166,220,255,var(--sky,0)),transparent 68%),linear-gradient(90deg,rgba(255,131,44,var(--amber,0)),transparent),rgba(7,22,69,var(--night,0));transition:background .75s,backdrop-filter .75s}#screen{z-index:2}.startdesk:before{content:\"\";inset:0;position:absolute;pointer-events:none;background:rgba(143,216,251,var(--desktopglow,0))}\n.window article:has(.file){min-height:0;overflow:hidden}\n.window .file{height:100%;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto;min-width:0}\n.window .sheet{min-height:0;overflow:auto;scrollbar-color:#73899c #efe9dd;overscroll-behavior:contain}\n.window .sheet p{line-height:1.45;margin:.7em 0}\n.window .sheet strong{color:#145960}\n.file button.moretext{font-size:.92em;padding:.22em .55em;margin-left:.5em;color:#e3f8ff}.reader .sender+.reply{margin-top:.65em}#screen:has(.powerButton){padding:0;display:block;background:#030406}.powerButton,.powerButton:hover,.powerButton:active{width:100%;height:100%;position:absolute;inset:0;display:block;border-radius:0;background:#030406;transform:none;outline:none}.powerButton:focus-visible{outline:3px solid #65f4d4;outline-offset:-4px}@container desk (max-width:0px){#screen:has(.powerButton){min-height:0;aspect-ratio:16/10;width:100%}.desk:has(.powerButton) #room{min-height:0;padding-bottom:14%}}.dock button:last-child{grid-column:auto;flex-direction:column;padding:.46em}.dock button[data-act=plan]{--tile:#157b66}.dock button[data-act=market]{--tile:#a24c33}.dock button{padding:.44em}.startdesk{gap:.7em}</style><div class=\"desk\"><div id=\"room\"><div id=\"glass\"><div id=\"screen\"></div><slot></slot></div></div></div>";
const art='url("wohnwagen.png")';root.getElementById('room').style.backgroundImage=art;
root.getElementById('room').insertAdjacentHTML('afterbegin',"<svg aria-hidden=\"true\" class=\"fairwheel\" viewBox=\"0 0 113 195\" preserveAspectRatio=\"none\"><defs><radialGradient id=\"night\"><stop stop-color=\"#17234b\"/><stop offset=\".81\" stop-color=\"#211e47\"/><stop offset=\"1\" stop-color=\"#1b2342\" stop-opacity=\"0\"/></radialGradient></defs><ellipse cx=\"76\" cy=\"111\" rx=\"61\" ry=\"70\" fill=\"url(#night)\"/><g transform=\"translate(78 110) matrix(.865 .07 .11 1 0 0)\"><circle r=\"53\" stroke=\"#a053ae\" stroke-width=\"3\"/><g class=\"fw-spin\"><g transform=\"rotate(0)\"><path d=\"M0 0H53\" stroke=\"#f959b5\" stroke-width=\"2.1\"/><path d=\"M5 0H23\" stroke=\"#92edff\" stroke-width=\"3\"/><path d=\"M31 0H49\" stroke=\"#c8c0ff\" stroke-width=\"1.7\" stroke-dasharray=\"2 4\"/></g><g transform=\"rotate(22.5)\"><path d=\"M0 0H53\" stroke=\"#3ccaff\" stroke-width=\"2.1\"/><path d=\"M5 0H23\" stroke=\"#92edff\" stroke-width=\"3\"/><path d=\"M31 0H49\" stroke=\"#c8c0ff\" stroke-width=\"1.7\" stroke-dasharray=\"2 4\"/></g><g transform=\"rotate(45)\"><path d=\"M0 0H53\" stroke=\"#3ccaff\" stroke-width=\"2.1\"/><path d=\"M5 0H23\" stroke=\"#92edff\" stroke-width=\"3\"/><path d=\"M31 0H49\" stroke=\"#c8c0ff\" stroke-width=\"1.7\" stroke-dasharray=\"2 4\"/></g><g transform=\"rotate(67.5)\"><path d=\"M0 0H53\" stroke=\"#f959b5\" stroke-width=\"2.1\"/><path d=\"M5 0H23\" stroke=\"#92edff\" stroke-width=\"3\"/><path d=\"M31 0H49\" stroke=\"#c8c0ff\" stroke-width=\"1.7\" stroke-dasharray=\"2 4\"/></g><g transform=\"rotate(90)\"><path d=\"M0 0H53\" stroke=\"#3ccaff\" stroke-width=\"2.1\"/><path d=\"M5 0H23\" stroke=\"#92edff\" stroke-width=\"3\"/><path d=\"M31 0H49\" stroke=\"#c8c0ff\" stroke-width=\"1.7\" stroke-dasharray=\"2 4\"/></g><g transform=\"rotate(112.5)\"><path d=\"M0 0H53\" stroke=\"#3ccaff\" stroke-width=\"2.1\"/><path d=\"M5 0H23\" stroke=\"#92edff\" stroke-width=\"3\"/><path d=\"M31 0H49\" stroke=\"#c8c0ff\" stroke-width=\"1.7\" stroke-dasharray=\"2 4\"/></g><g transform=\"rotate(135)\"><path d=\"M0 0H53\" stroke=\"#f959b5\" stroke-width=\"2.1\"/><path d=\"M5 0H23\" stroke=\"#92edff\" stroke-width=\"3\"/><path d=\"M31 0H49\" stroke=\"#c8c0ff\" stroke-width=\"1.7\" stroke-dasharray=\"2 4\"/></g><g transform=\"rotate(157.5)\"><path d=\"M0 0H53\" stroke=\"#3ccaff\" stroke-width=\"2.1\"/><path d=\"M5 0H23\" stroke=\"#92edff\" stroke-width=\"3\"/><path d=\"M31 0H49\" stroke=\"#c8c0ff\" stroke-width=\"1.7\" stroke-dasharray=\"2 4\"/></g><g transform=\"rotate(180)\"><path d=\"M0 0H53\" stroke=\"#3ccaff\" stroke-width=\"2.1\"/><path d=\"M5 0H23\" stroke=\"#92edff\" stroke-width=\"3\"/><path d=\"M31 0H49\" stroke=\"#c8c0ff\" stroke-width=\"1.7\" stroke-dasharray=\"2 4\"/></g><g transform=\"rotate(202.5)\"><path d=\"M0 0H53\" stroke=\"#f959b5\" stroke-width=\"2.1\"/><path d=\"M5 0H23\" stroke=\"#92edff\" stroke-width=\"3\"/><path d=\"M31 0H49\" stroke=\"#c8c0ff\" stroke-width=\"1.7\" stroke-dasharray=\"2 4\"/></g><g transform=\"rotate(225)\"><path d=\"M0 0H53\" stroke=\"#3ccaff\" stroke-width=\"2.1\"/><path d=\"M5 0H23\" stroke=\"#92edff\" stroke-width=\"3\"/><path d=\"M31 0H49\" stroke=\"#c8c0ff\" stroke-width=\"1.7\" stroke-dasharray=\"2 4\"/></g><g transform=\"rotate(247.5)\"><path d=\"M0 0H53\" stroke=\"#3ccaff\" stroke-width=\"2.1\"/><path d=\"M5 0H23\" stroke=\"#92edff\" stroke-width=\"3\"/><path d=\"M31 0H49\" stroke=\"#c8c0ff\" stroke-width=\"1.7\" stroke-dasharray=\"2 4\"/></g><g transform=\"rotate(270)\"><path d=\"M0 0H53\" stroke=\"#f959b5\" stroke-width=\"2.1\"/><path d=\"M5 0H23\" stroke=\"#92edff\" stroke-width=\"3\"/><path d=\"M31 0H49\" stroke=\"#c8c0ff\" stroke-width=\"1.7\" stroke-dasharray=\"2 4\"/></g><g transform=\"rotate(292.5)\"><path d=\"M0 0H53\" stroke=\"#3ccaff\" stroke-width=\"2.1\"/><path d=\"M5 0H23\" stroke=\"#92edff\" stroke-width=\"3\"/><path d=\"M31 0H49\" stroke=\"#c8c0ff\" stroke-width=\"1.7\" stroke-dasharray=\"2 4\"/></g><g transform=\"rotate(315)\"><path d=\"M0 0H53\" stroke=\"#3ccaff\" stroke-width=\"2.1\"/><path d=\"M5 0H23\" stroke=\"#92edff\" stroke-width=\"3\"/><path d=\"M31 0H49\" stroke=\"#c8c0ff\" stroke-width=\"1.7\" stroke-dasharray=\"2 4\"/></g><g transform=\"rotate(337.5)\"><path d=\"M0 0H53\" stroke=\"#f959b5\" stroke-width=\"2.1\"/><path d=\"M5 0H23\" stroke=\"#92edff\" stroke-width=\"3\"/><path d=\"M31 0H49\" stroke=\"#c8c0ff\" stroke-width=\"1.7\" stroke-dasharray=\"2 4\"/></g><circle r=\"53\" stroke=\"#ffa6e6\" stroke-dasharray=\"2 4\" stroke-width=\"2\"/><g transform=\"translate(53.000 0.000)\"><g class=\"fw-car\"><path d=\"M-5 5L0 0 5 5\" stroke=\"#ff64d1\" stroke-width=\"2\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#ff64d1\"/><path d=\"M-4 5H4\" stroke=\"#fff1cd\" stroke-width=\"2.5\"/><circle r=\"2\" fill=\"#fff\"/></g></g><g transform=\"translate(48.966 20.282)\"><g class=\"fw-car\"><path d=\"M-5 5L0 0 5 5\" stroke=\"#ffbc48\" stroke-width=\"2\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#ffbc48\"/><path d=\"M-4 5H4\" stroke=\"#fff1cd\" stroke-width=\"2.5\"/><circle r=\"2\" fill=\"#fff\"/></g></g><g transform=\"translate(37.477 37.477)\"><g class=\"fw-car\"><path d=\"M-5 5L0 0 5 5\" stroke=\"#62e6ff\" stroke-width=\"2\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#62e6ff\"/><path d=\"M-4 5H4\" stroke=\"#fff1cd\" stroke-width=\"2.5\"/><circle r=\"2\" fill=\"#fff\"/></g></g><g transform=\"translate(20.282 48.966)\"><g class=\"fw-car\"><path d=\"M-5 5L0 0 5 5\" stroke=\"#ff875b\" stroke-width=\"2\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#ff875b\"/><path d=\"M-4 5H4\" stroke=\"#fff1cd\" stroke-width=\"2.5\"/><circle r=\"2\" fill=\"#fff\"/></g></g><g transform=\"translate(0.000 53.000)\"><g class=\"fw-car\"><path d=\"M-5 5L0 0 5 5\" stroke=\"#ff64d1\" stroke-width=\"2\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#ff64d1\"/><path d=\"M-4 5H4\" stroke=\"#fff1cd\" stroke-width=\"2.5\"/><circle r=\"2\" fill=\"#fff\"/></g></g><g transform=\"translate(-20.282 48.966)\"><g class=\"fw-car\"><path d=\"M-5 5L0 0 5 5\" stroke=\"#ffbc48\" stroke-width=\"2\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#ffbc48\"/><path d=\"M-4 5H4\" stroke=\"#fff1cd\" stroke-width=\"2.5\"/><circle r=\"2\" fill=\"#fff\"/></g></g><g transform=\"translate(-37.477 37.477)\"><g class=\"fw-car\"><path d=\"M-5 5L0 0 5 5\" stroke=\"#62e6ff\" stroke-width=\"2\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#62e6ff\"/><path d=\"M-4 5H4\" stroke=\"#fff1cd\" stroke-width=\"2.5\"/><circle r=\"2\" fill=\"#fff\"/></g></g><g transform=\"translate(-48.966 20.282)\"><g class=\"fw-car\"><path d=\"M-5 5L0 0 5 5\" stroke=\"#ff875b\" stroke-width=\"2\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#ff875b\"/><path d=\"M-4 5H4\" stroke=\"#fff1cd\" stroke-width=\"2.5\"/><circle r=\"2\" fill=\"#fff\"/></g></g><g transform=\"translate(-53.000 0.000)\"><g class=\"fw-car\"><path d=\"M-5 5L0 0 5 5\" stroke=\"#ff64d1\" stroke-width=\"2\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#ff64d1\"/><path d=\"M-4 5H4\" stroke=\"#fff1cd\" stroke-width=\"2.5\"/><circle r=\"2\" fill=\"#fff\"/></g></g><g transform=\"translate(-48.966 -20.282)\"><g class=\"fw-car\"><path d=\"M-5 5L0 0 5 5\" stroke=\"#ffbc48\" stroke-width=\"2\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#ffbc48\"/><path d=\"M-4 5H4\" stroke=\"#fff1cd\" stroke-width=\"2.5\"/><circle r=\"2\" fill=\"#fff\"/></g></g><g transform=\"translate(-37.477 -37.477)\"><g class=\"fw-car\"><path d=\"M-5 5L0 0 5 5\" stroke=\"#62e6ff\" stroke-width=\"2\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#62e6ff\"/><path d=\"M-4 5H4\" stroke=\"#fff1cd\" stroke-width=\"2.5\"/><circle r=\"2\" fill=\"#fff\"/></g></g><g transform=\"translate(-20.282 -48.966)\"><g class=\"fw-car\"><path d=\"M-5 5L0 0 5 5\" stroke=\"#ff875b\" stroke-width=\"2\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#ff875b\"/><path d=\"M-4 5H4\" stroke=\"#fff1cd\" stroke-width=\"2.5\"/><circle r=\"2\" fill=\"#fff\"/></g></g><g transform=\"translate(-0.000 -53.000)\"><g class=\"fw-car\"><path d=\"M-5 5L0 0 5 5\" stroke=\"#ff64d1\" stroke-width=\"2\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#ff64d1\"/><path d=\"M-4 5H4\" stroke=\"#fff1cd\" stroke-width=\"2.5\"/><circle r=\"2\" fill=\"#fff\"/></g></g><g transform=\"translate(20.282 -48.966)\"><g class=\"fw-car\"><path d=\"M-5 5L0 0 5 5\" stroke=\"#ffbc48\" stroke-width=\"2\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#ffbc48\"/><path d=\"M-4 5H4\" stroke=\"#fff1cd\" stroke-width=\"2.5\"/><circle r=\"2\" fill=\"#fff\"/></g></g><g transform=\"translate(37.477 -37.477)\"><g class=\"fw-car\"><path d=\"M-5 5L0 0 5 5\" stroke=\"#62e6ff\" stroke-width=\"2\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#62e6ff\"/><path d=\"M-4 5H4\" stroke=\"#fff1cd\" stroke-width=\"2.5\"/><circle r=\"2\" fill=\"#fff\"/></g></g><g transform=\"translate(48.966 -20.282)\"><g class=\"fw-car\"><path d=\"M-5 5L0 0 5 5\" stroke=\"#ff875b\" stroke-width=\"2\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#ff875b\"/><path d=\"M-4 5H4\" stroke=\"#fff1cd\" stroke-width=\"2.5\"/><circle r=\"2\" fill=\"#fff\"/></g></g></g></g><path d=\"M54 185L82 112L107 173\" stroke=\"#ff9867\" stroke-width=\"4\"/><path d=\"M58 185L82 112L109 172\" stroke=\"#ffdf91\" stroke-width=\"1.7\"/><ellipse cx=\"82\" cy=\"112\" rx=\"6\" ry=\"7\" fill=\"#ff82bf\"/><circle cx=\"82\" cy=\"112\" r=\"4\" fill=\"#fff1eb\"/></svg>")
root.getElementById('room').insertAdjacentHTML('beforeend',"<svg class=\"crowd\" viewBox=\"0 0 113 56\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><g class=\"passing backwards\" style=\"--time:10s;--offset:-1.3s;--pace:0.94s\"><g transform=\"translate(0 28.92) scale(-0.63 0.63)\"><ellipse cy=\"16\" rx=\"8\" ry=\"1.5\" fill=\"#14132977\"/><g class=\"bodywalk\"><g transform=\"translate(0 -11)\"><path class=\"swing other\" d=\"M0 0L-.6 6 1 11\" stroke=\"#201b32\" stroke-width=\"2.6\"/></g><g class=\"stride other\" stroke=\"#17152a\" stroke-width=\"3.1\"><path d=\"M0 0V7.5\"/><g transform=\"translate(0 7.5)\"><g class=\"knee\"><path d=\"M0 0V7L2 7.5\"/></g></g></g><g class=\"stride \" stroke=\"#242039\" stroke-width=\"3.1\"><path d=\"M0 0V7.5\"/><g transform=\"translate(0 7.5)\"><g class=\"knee\"><path d=\"M0 0V7L2 7.5\"/></g></g></g><path d=\"M-4 1L-3.5 -10Q-2 -15 3 -12L4 1Z\" fill=\"#482b42\"/><ellipse cy=\"-16\" rx=\"3.1\" ry=\"3.9\" fill=\"#2a1c2a\"/><path d=\"M-3 -17Q-1 -22 3 -18M-3 -12L-4 -9\" stroke=\"#f59a63\" stroke-width=\".9\"/><g transform=\"translate(0 -11)\"><path class=\"swing \" d=\"M0 0L-.6 6 1 11\" stroke=\"#482b42\" stroke-width=\"2.6\"/></g></g></g></g><g class=\"passing backwards\" style=\"--time:10s;--offset:-2.1s;--pace:1.005s\"><g transform=\"translate(0 29.119999999999997) scale(-0.68 0.68)\"><ellipse cy=\"16\" rx=\"8\" ry=\"1.5\" fill=\"#14132977\"/><g class=\"bodywalk\"><g transform=\"translate(0 -11)\"><path class=\"swing other\" d=\"M0 0L-.6 6 1 11\" stroke=\"#201b32\" stroke-width=\"2.6\"/></g><g class=\"stride other\" stroke=\"#17152a\" stroke-width=\"3.1\"><path d=\"M0 0V7.5\"/><g transform=\"translate(0 7.5)\"><g class=\"knee\"><path d=\"M0 0V7L2 7.5\"/></g></g></g><g class=\"stride \" stroke=\"#242039\" stroke-width=\"3.1\"><path d=\"M0 0V7.5\"/><g transform=\"translate(0 7.5)\"><g class=\"knee\"><path d=\"M0 0V7L2 7.5\"/></g></g></g><path d=\"M-4 1L-3.5 -10Q-2 -15 3 -12L4 1Z\" fill=\"#25436b\"/><ellipse cy=\"-16\" rx=\"3.1\" ry=\"3.9\" fill=\"#2a1c2a\"/><path d=\"M-3 -17Q-1 -22 3 -18M-3 -12L-4 -9\" stroke=\"#f59a63\" stroke-width=\".9\"/><g transform=\"translate(0 -11)\"><path class=\"swing \" d=\"M0 0L-.6 6 1 11\" stroke=\"#25436b\" stroke-width=\"2.6\"/></g></g></g></g><g class=\"passing \" style=\"--time:9s;--offset:-6.1s;--pace:1.0699999999999998s\"><g transform=\"translate(0 29.96) scale(0.69 0.69)\"><ellipse cy=\"16\" rx=\"8\" ry=\"1.5\" fill=\"#14132977\"/><g class=\"bodywalk\"><g transform=\"translate(0 -11)\"><path class=\"swing other\" d=\"M0 0L-.6 6 1 11\" stroke=\"#201b32\" stroke-width=\"2.6\"/></g><g class=\"stride other\" stroke=\"#17152a\" stroke-width=\"3.1\"><path d=\"M0 0V7.5\"/><g transform=\"translate(0 7.5)\"><g class=\"knee\"><path d=\"M0 0V7L2 7.5\"/></g></g></g><g class=\"stride \" stroke=\"#242039\" stroke-width=\"3.1\"><path d=\"M0 0V7.5\"/><g transform=\"translate(0 7.5)\"><g class=\"knee\"><path d=\"M0 0V7L2 7.5\"/></g></g></g><path d=\"M-4 1L-3.5 -10Q-2 -15 3 -12L4 1Z\" fill=\"#2b2239\"/><ellipse cy=\"-16\" rx=\"3.1\" ry=\"3.9\" fill=\"#2a1c2a\"/><path d=\"M-3 -17Q-1 -22 3 -18M-3 -12L-4 -9\" stroke=\"#f59a63\" stroke-width=\".9\"/><g transform=\"translate(0 -11)\"><path class=\"swing \" d=\"M0 0L-.6 6 1 11\" stroke=\"#2b2239\" stroke-width=\"2.6\"/></g></g></g></g><g class=\"passing \" style=\"--time:8s;--offset:-2.5s;--pace:0.94s\"><g transform=\"translate(0 31.16) scale(0.74 0.74)\"><ellipse cy=\"16\" rx=\"8\" ry=\"1.5\" fill=\"#14132977\"/><g class=\"bodywalk\"><g transform=\"translate(0 -11)\"><path class=\"swing other\" d=\"M0 0L-.6 6 1 11\" stroke=\"#201b32\" stroke-width=\"2.6\"/></g><g class=\"stride other\" stroke=\"#17152a\" stroke-width=\"3.1\"><path d=\"M0 0V7.5\"/><g transform=\"translate(0 7.5)\"><g class=\"knee\"><path d=\"M0 0V7L2 7.5\"/></g></g></g><g class=\"stride \" stroke=\"#242039\" stroke-width=\"3.1\"><path d=\"M0 0V7.5\"/><g transform=\"translate(0 7.5)\"><g class=\"knee\"><path d=\"M0 0V7L2 7.5\"/></g></g></g><path d=\"M-4 1L-3.5 -10Q-2 -15 3 -12L4 1Z\" fill=\"#784345\"/><ellipse cy=\"-16\" rx=\"3.1\" ry=\"3.9\" fill=\"#2a1c2a\"/><path d=\"M-3 -17Q-1 -22 3 -18M-3 -12L-4 -9\" stroke=\"#f59a63\" stroke-width=\".9\"/><g transform=\"translate(0 -11)\"><path class=\"swing \" d=\"M0 0L-.6 6 1 11\" stroke=\"#784345\" stroke-width=\"2.6\"/></g></g></g></g><g class=\"passing backwards\" style=\"--time:7s;--offset:-5.9s;--pace:1.005s\"><g transform=\"translate(0 32.04) scale(-0.81 0.81)\"><ellipse cy=\"16\" rx=\"8\" ry=\"1.5\" fill=\"#14132977\"/><g class=\"bodywalk\"><g transform=\"translate(0 -11)\"><path class=\"swing other\" d=\"M0 0L-.6 6 1 11\" stroke=\"#201b32\" stroke-width=\"2.6\"/></g><g class=\"stride other\" stroke=\"#17152a\" stroke-width=\"3.1\"><path d=\"M0 0V7.5\"/><g transform=\"translate(0 7.5)\"><g class=\"knee\"><path d=\"M0 0V7L2 7.5\"/></g></g></g><g class=\"stride \" stroke=\"#242039\" stroke-width=\"3.1\"><path d=\"M0 0V7.5\"/><g transform=\"translate(0 7.5)\"><g class=\"knee\"><path d=\"M0 0V7L2 7.5\"/></g></g></g><path d=\"M-4 1L-3.5 -10Q-2 -15 3 -12L4 1Z\" fill=\"#322134\"/><ellipse cy=\"-16\" rx=\"3.1\" ry=\"3.9\" fill=\"#2a1c2a\"/><path d=\"M-3 -17Q-1 -22 3 -18M-3 -12L-4 -9\" stroke=\"#f59a63\" stroke-width=\".9\"/><g transform=\"translate(0 -11)\"><path class=\"swing \" d=\"M0 0L-.6 6 1 11\" stroke=\"#322134\" stroke-width=\"2.6\"/></g></g></g></g><g class=\"passing \" style=\"--time:6.2s;--offset:-2s;--pace:1.0699999999999998s\"><g transform=\"translate(0 33.28) scale(0.92 0.92)\"><ellipse cy=\"16\" rx=\"8\" ry=\"1.5\" fill=\"#14132977\"/><g class=\"bodywalk\"><g transform=\"translate(0 -11)\"><path class=\"swing other\" d=\"M0 0L-.6 6 1 11\" stroke=\"#201b32\" stroke-width=\"2.6\"/></g><g class=\"stride other\" stroke=\"#17152a\" stroke-width=\"3.1\"><path d=\"M0 0V7.5\"/><g transform=\"translate(0 7.5)\"><g class=\"knee\"><path d=\"M0 0V7L2 7.5\"/></g></g></g><g class=\"stride \" stroke=\"#242039\" stroke-width=\"3.1\"><path d=\"M0 0V7.5\"/><g transform=\"translate(0 7.5)\"><g class=\"knee\"><path d=\"M0 0V7L2 7.5\"/></g></g></g><path d=\"M-4 1L-3.5 -10Q-2 -15 3 -12L4 1Z\" fill=\"#2d3858\"/><ellipse cy=\"-16\" rx=\"3.1\" ry=\"3.9\" fill=\"#2a1c2a\"/><path d=\"M-3 -17Q-1 -22 3 -18M-3 -12L-4 -9\" stroke=\"#f59a63\" stroke-width=\".9\"/><g transform=\"translate(0 -11)\"><path class=\"swing \" d=\"M0 0L-.6 6 1 11\" stroke=\"#2d3858\" stroke-width=\"2.6\"/></g></g></g></g><g class=\"passing \" style=\"--time:6.2s;--offset:-1.46s;--pace:0.94s\"><g transform=\"translate(0 34.4) scale(0.85 0.85)\"><ellipse cy=\"16\" rx=\"8\" ry=\"1.5\" fill=\"#14132977\"/><g class=\"bodywalk\"><g transform=\"translate(0 -11)\"><path class=\"swing other\" d=\"M0 0L-.6 6 1 11\" stroke=\"#201b32\" stroke-width=\"2.6\"/></g><g class=\"stride other\" stroke=\"#17152a\" stroke-width=\"3.1\"><path d=\"M0 0V7.5\"/><g transform=\"translate(0 7.5)\"><g class=\"knee\"><path d=\"M0 0V7L2 7.5\"/></g></g></g><g class=\"stride \" stroke=\"#242039\" stroke-width=\"3.1\"><path d=\"M0 0V7.5\"/><g transform=\"translate(0 7.5)\"><g class=\"knee\"><path d=\"M0 0V7L2 7.5\"/></g></g></g><path d=\"M-4 1L-3.5 -10Q-2 -15 3 -12L4 1Z\" fill=\"#672d37\"/><ellipse cy=\"-16\" rx=\"3.1\" ry=\"3.9\" fill=\"#2a1c2a\"/><path d=\"M-3 -17Q-1 -22 3 -18M-3 -12L-4 -9\" stroke=\"#f59a63\" stroke-width=\".9\"/><g transform=\"translate(0 -11)\"><path class=\"swing \" d=\"M0 0L-.6 6 1 11\" stroke=\"#672d37\" stroke-width=\"2.6\"/></g></g></g></g><g class=\"passing backwards\" style=\"--time:5.4s;--offset:-1.9s;--pace:1.005s\"><g transform=\"translate(0 34.2) scale(-1.05 1.05)\"><ellipse cy=\"16\" rx=\"8\" ry=\"1.5\" fill=\"#14132977\"/><g class=\"bodywalk\"><g transform=\"translate(0 -11)\"><path class=\"swing other\" d=\"M0 0L-.6 6 1 11\" stroke=\"#201b32\" stroke-width=\"2.6\"/></g><g class=\"stride other\" stroke=\"#17152a\" stroke-width=\"3.1\"><path d=\"M0 0V7.5\"/><g transform=\"translate(0 7.5)\"><g class=\"knee\"><path d=\"M0 0V7L2 7.5\"/></g></g></g><g class=\"stride \" stroke=\"#242039\" stroke-width=\"3.1\"><path d=\"M0 0V7.5\"/><g transform=\"translate(0 7.5)\"><g class=\"knee\"><path d=\"M0 0V7L2 7.5\"/></g></g></g><path d=\"M-4 1L-3.5 -10Q-2 -15 3 -12L4 1Z\" fill=\"#1f203a\"/><ellipse cy=\"-16\" rx=\"3.1\" ry=\"3.9\" fill=\"#2a1c2a\"/><path d=\"M-3 -17Q-1 -22 3 -18M-3 -12L-4 -9\" stroke=\"#f59a63\" stroke-width=\".9\"/><g transform=\"translate(0 -11)\"><path class=\"swing \" d=\"M0 0L-.6 6 1 11\" stroke=\"#1f203a\" stroke-width=\"2.6\"/></g></g></g></g></svg>")
const screenEl=root.querySelector('#screen'),titles=['Übersicht','Betriebe','Personal','Bank','Technik','Tagesabschluss','E-Mail']
const paths=['M3 10L12 3 21 10V21H14V14H10V21H3Z','M3 10V21H21V10M2 9L5 3H19L22 9Q20 14 17 10Q14 14 12 10Q9 14 7 10Q4 14 2 9M7 21V15H12V21','M2 21V18Q2 13 9 13T16 18V21M6 7A3 3 0 1 1 12 7A3 3 0 1 1 6 7M16 4Q22 7 16 10M18 14Q23 15 22 21','M2 9L12 3 22 9ZM3 21H21M5 18V12M10 18V12M14 18V12M19 18V12','M21 5L16 10 14 8 19 3Q10 1 11 11L3 18Q1 23 6 21L14 13Q23 14 21 5Z','M3 5H21V21H3ZM7 3V7M17 3V7M3 10H21M8 15H10M14 15H16','M12 2A9 9 0 1 1 11.99 2M12 2V20M3 11H21M6 5L18 17M6 17L18 5M6 22L12 11 18 22M3 22H21']
paths.push('M2 5H22V19H2ZM2 6L12 13 22 6')
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>',eur=n=>(n/100).toLocaleString('de-DE',{style:'currency',currency:'EUR'}),btn=(label,action,c='secondary')=>'<button class="'+c+'" data-act="'+action+'">'+label+'</button>',row=(a,b,c='')=>'<div class="row '+c+'"><span>'+a+'</span><strong>'+b+'</strong></div>',card=s=>'<div class="card">'+s+'</div>',actions=s=>'<div class="actions">'+s+'</div>',head=s=>'<h1>'+s+'</h1>'
const candidates=[['Lea Winter','Ringe der Karibik',18,92,3],['Finn Berger','Mega Dance',21,85,4],['Mia Sommer','Ringe der Karibik',17,72,5]]
let page,day,cash,debt,staff,apps,shops,report,ledger,selected,cv,tab,closed,confirmAction,paid
let letters=[],folder=0,opened=null,writeTo=null
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const unread=()=>letters.filter(m=>!m.folder&&!m.seen).length
let sourceMail=null
function deliver(from,title,body,link='',sent=false,date=day,receipt=false){
 letters.push({id:letters.length,from,title,body,link,date,receipt,statement:link==='p5'?{...report}:null,outgoing:sent,folder:sent?1:0,seen:sent})
}
function application(j){
 let [name,shop,pay,xp,until,letter,past,date=1]=candidates[j]
 deliver(name,'Bewerbung für '+shop,letter+'\n'+name+'\n\n'+pay+' €/h · '+xp+' % Erfahrung · gültig bis Tag '+until,'apply'+j,false,date)
}
function initPost(){
 letters=[];folder=0;opened=writeTo=null
 deliver('Festplatz Bank','Dein Spielkonto ist bereit','In der Bank kannst du deine Restschuld prüfen und Raten bezahlen. Alle Beträge sind Spielgeld.','p3',false,1)
 apps.forEach(application)
 deliver('Kirmesbüro','Abrechnung für Tag 1','Einnahmen 477,50 € · Kosten 26,64 € · Betriebsgewinn 450,86 €\nBezahlte Kreditrate 28,01 €','p5')
}
let searchText='',draft=null,away=null
const folders=['Posteingang','Gesendet','Archiv','Markiert','Entwürfe','Papierkorb']
const glyph=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+['M3 5H21V19H3ZM3 13H8L10 16H14L16 13H21','M2 10L22 2 14 22 10 14ZM10 14L22 2','M2 4H22V9H2ZM4 9V21H20V9M10 13H14','M12 2L15 9 23 10 17 15 19 22 12 18 5 22 7 15 1 10 9 9Z','M4 20L5 15 18 2 22 6 9 19ZM13 20H22','M3 6H21M6 6L7 21H17L18 6M9 6V3H15V6M10 10V17M14 10V17','M16 16L22 22M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10'][i]+'"/></svg>'
function saveDraft(){
 const q=id=>screenEl.querySelector('#'+id)?.value
 if(writeTo&&q('subject')!==undefined)draft={to:q('recipient'),subject:q('subject'),body:q('note')}
 writeTo=null
}
function mailRows(){
 return letters.filter(m=>(folder===3?m.star&&m.folder!==5:m.folder===folder)&&[m.from,m.title,m.body].join(' ').toLowerCase().includes(searchText.toLowerCase()))
 .reverse().map(m=>btn('<span>'+safe(m.from)+'</span><small>'+(m.star?'★ ':'')+'Tag '+m.date+'</small><b>'+safe(m.title)+'</b><em>'+safe(m.body)+'</em>','mail'+m.id,'letterrow'+(m.seen?'':' unread')+(m===opened?' current':''))).join('')||'<p>Keine Nachrichten</p>'
}
function mailbox(){
 const t='<div class="post"><div class="rail">'+btn(glyph(4)+'Verfassen','newmail','compose')+ [0,3,1,4,2,5].map(i=>btn(glyph(i)+folders[i]+(i===0&&unread()?'<small>'+unread()+'</small>':i===4&&draft?'<small>1</small>':''),'folder'+i,i===folder?'chosen':'')).join('')+'</div>'
 if(writeTo){
 let contacts=Array.from(new Set([writeTo,'Kirmesbüro','Festplatz Bank','Technik',...staff.map(i=>candidates[i][0]),...apps.map(i=>candidates[i][0])]))
 return t+'<div class="composebox"><h2>Neue Nachricht</h2><label>An<select id="recipient">'+contacts.map(c=>'<option>'+safe(c)+'</option>').join('')+'</select></label><input id="subject" aria-label="Betreff" placeholder="Betreff" maxlength="80" value="'+safe(draft?.subject||'')+'"><textarea id="note" aria-label="Nachricht" placeholder="Nachricht schreiben …" maxlength="1200">'+safe(draft?.body||'')+'</textarea><small id="feedback">Nur innerhalb dieser Vorschau</small>'+actions(btn('Senden','sendmail','compose')+btn('Entwurf sichern','savemail','')+btn('Verwerfen','discard',''))+'</div></div>'
 }
 if(folder===4)return t+'<div class="composebox"><h2>Entwürfe</h2>'+(draft?btn(safe(draft.to)+' · '+safe(draft.subject||'Ohne Betreff'),'newmail','compose'):'Keine Entwürfe')+'</div></div>'
 let m=opened
 let box=t+'<div class="inlist"><label>'+glyph(6)+'<input type="search" aria-label="Ordner durchsuchen" placeholder="Ordner durchsuchen" value="'+safe(searchText)+'"></label><div class="results">'+mailRows()+'</div></div>'
 if(!m)return box+'<div class="blank">'+icon(7)+'Nachricht auswählen</div></div>'
 let j=m.link.startsWith('apply')?Number(m.link.slice(5)):-1
 let by=m.outgoing?company:m.from
 return box+'<div class="reader"><div class="tools">'+(folder===5?btn('Wiederherstellen','restore',''):btn(m.star?'★':'☆','star','star')+btn(m.seen?'Ungelesen':'Gelesen','seen','')+(m.outgoing?'':btn(m.folder===2?'Posteingang':'Archivieren','archive',''))+btn(glyph(5)+'<span>Löschen</span>','trash',''))+'</div><h2>'+safe(m.title)+'</h2><div class="sender"><b>'+safe(by.split(/\s+/).slice(0,2).map(w=>w[0]).join(''))+'</b><div><strong>'+safe(by)+'</strong><br>An '+safe(m.outgoing?m.from:company+' · '+address())+'</div><small>Tag '+m.date+'</small></div>'+(j>=0&&folder!==5?btn('Antworten → Bewerbung','mailapp','reply'):'')+'<p>'+safe(m.body)+'</p>'+(j>=0?'<details><summary>📎 Lebenslauf · '+safe(m.from)+'</summary>'+'<div style="white-space:pre-line">'+safe(candidates[j][6])+'</div>'+'</details>':'')+(m.outgoing||folder===5||j>=0?'':btn('Antworten → '+(j>=0?'Bewerbung':({p3:'Bank',p4:'Technik',p5:'Tagesabschluss'})[m.link]||'Büro'),'mailapp','reply'))+'</div></div>'
}
function mailAction(a,i){
 if(a==='reset')draft=null
 if(a==='p6'||a.startsWith('folder')){
 saveDraft();folder=a==='p6'?0:i;searchText='';opened=folder===4?null:letters.findLast(m=>folder===3?m.star&&m.folder!==5:m.folder===folder)
 if(opened)opened.seen=true
 }
 if(/^mail\d+$/.test(a)){opened=letters[i];opened.seen=true}
 if(a==='star')opened.star=!opened.star
 if(a==='seen'){opened.seen=!opened.seen;opened=null}
 if(['archive','trash','restore'].includes(a)){opened.folder=a==='trash'?5:a==='archive'&&opened.folder===0?2:opened.outgoing?1:0;opened=null}
 if(a==='newmail'){
 if(writeTo)saveDraft()

 writeTo=draft?.to||'Kirmesbüro'
 }
 if(a==='savemail'){saveDraft();folder=4;opened=null}
 if(a==='discard'){writeTo=draft=opened=null;folder=0}
 if(a==='sendmail'){
 let get=id=>screenEl.querySelector('#'+id).value.trim()
 if(!get('subject')||!get('note')){screenEl.querySelector('#feedback').textContent='Bitte Betreff und Nachricht ausfüllen.';return false}
 deliver(get('recipient'),get('subject'),get('note'),'',true);folder=1;opened=letters.at(-1);draft=writeTo=null;searchText=''
 }
 return true
}

let noteTimer,notice=null
function popup(count){
 clearTimeout(noteTimer)
 let m=letters.findLast(m=>!m.seen&&!m.folder)
 if(!m||m.seen||closed||confirmAction)return
 notice={id:m.id,count}
}
function displayNote(){
 if(!notice||closed||confirmAction||page===6)return
 let m=letters[notice.id],many=notice.count>1
 if(!m||m.seen)return
 screenEl.insertAdjacentHTML('beforeend','<aside class="notice" role="status">'+btn(icon(7)+'<span><small>'+safe(many?'Posteingang':m.from)+'</small>'+safe(many?notice.count+' neue Nachrichten':m.title)+'</span>','openNotice','')+'<button aria-label="Hinweis schließen" data-act="hideNotice">×</button></aside>')
 clearTimeout(noteTimer);noteTimer=setTimeout(hideNote,5200)
}
function hideNote(){clearTimeout(noteTimer);notice=null;screenEl.querySelector('.notice')?.remove()}
function reset(){extra=0;candidates.length=3;page=0;day=2;cash=109185;debt=247289;staff=[];apps=[0,1,2];shops=[{name:'Ringe der Karibik',price:300,hp:96,open:true},{name:'Mega Dance',price:450,hp:87,open:false}];report={n:1,sales:47750,cost:2664,rate:2801,balance:cash,change:0};ledger=[];paid=0;closed=cv=false;selected=-1;tab=0;confirmAction=null;initPost()}
function overview(){
 let r=report
 return '<div class="businessid">BETRIEBSÜBERSICHT · TAG '+day+'</div>'+head(safe(company))+'<div class="panelgrid">'+card('Spielkonto<strong class="mint">'+eur(cash)+'</strong>'+row('Offene Kredite',eur(debt))+row('Gewinn an Tag '+r.n,eur(r.sales-r.cost)))+card('Geöffnete Betriebe<strong>'+shops.filter(s=>s.open).length+' von '+shops.length+'</strong>'+row('Im Team',staff.length)+row('Neue Bewerbungen',apps.length))+'</div>'
}
function face(i){
const col=['#c46842','#316b83','#447c6f','#954457','#394668','#484057'][i%6], skin=['#ffc69e','#c98765','#f0b185','#9e5e43','#f2bf99'][i%5],hair=['#613825','#241d24','#b57537','#301e18','#403138'][i%5],long=[0,3,7,9,10,12,17,18].includes(i);
return '<svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg"><rect width="100" height="110" fill="'+['#bfd8d8','#e5ccb0','#cbd4e4','#dacee7'][i%4]+'"/><circle cx="50" cy="62" r="44" fill="#ffffff38"/><path fill="'+hair+'" d="'+(long?'M19 90Q15 79 21 41C19 -2 79 -1 79 40L84 91Z':'M24 49C10 -3 90 -3 76 49Z')+'"/><path fill="'+col+'" d="M4 110Q5 78 39 76H61Q94 78 96 110Z"/><path fill="'+skin+'" d="M40 60V78L50 90L60 78V60Z"/><path fill="#833623" opacity=".23" d="M40 61V72Q51 81 60 72V61Z"/><g fill="'+skin+'"><circle cx="27" cy="48" r="6"/><circle cx="73" cy="48" r="6"/><path d="M26 40Q26 15 50 15T74 40L71 53Q68 69 50 73Q32 69 29 53Z"/></g><path fill="'+hair+'" d="'+(long?'M23 45Q14 10 49 9Q84 7 77 45Q58 39 46 22Q40 35 23 45':'M24 43L20 18L32 19Q43 1 77 14L76 45L66 27Q42 35 32 29Z')+'"/><g fill="#38272b"><ellipse cx="39" cy="46" rx="2" ry="2.6"/><ellipse cx="61" cy="46" rx="2" ry="2.6"/></g><g stroke-linecap="round" fill="none" stroke="'+hair+'" stroke-width="2"><path d="M34 40Q39 38 43 40M57 40Q61 38 66 40"/><path stroke="#953e35" d="M44 59Q50 64 56 59"/></g><path fill="#ad573b" opacity=".45" d="M50 46L47 54H52Z"/><path fill="#fdf9f2" d="M40 74L50 88L60 74L68 78L60 94L50 89L40 94L32 78Z"/>'+(i%3==2?'<g fill="none" stroke="#293443" stroke-width="2"><circle cx="39" cy="47" r="8"/><circle cx="61" cy="47" r="8"/><path d="M47 46H53"/></g>':'')+'</svg>'}

const names=["Lea","Sami","Robin","Mila","Alex","Kim","Tom","Jana","Nico","Lena","Samira","Emil","Kira","Noel","Ali","Mo","Arne","Clara","Tina"], surnames=['Hoffmann','Kaya','Becker','Sommer','Winter','Lehmann','Bauer','Krüger','Klein','Vogt','Schulz','Koch','Wolf','König','Demir','Werner','Schmidt','Brandt','Fischer']
const profiles=[
 ['Zwei Saisons · Losbude','Losverkauf, zuletzt verantwortlich für die Gewinnausgabe und den Bestandsabgleich am Abend.','An der Losbude kamen oft ganze Familien gleichzeitig zur Ausgabe. Ich habe mir angewöhnt, die Lose erst nach Gewinnstufen zu sortieren und die Auswahl mit den Kindern in Ruhe durchzugehen. So kam auch im größten Trubel jeder mit dem richtigen Preis nach Hause.','Di–So ab 14 Uhr, auch bis zum Abbau','Ich kann gleich zum Aufbau kommen und die Preise nach Gewinnstufen einsortieren.'],
 ['Drei Jahre · Ticketverkauf','Einzel- und Gruppenkarten verkauft, Wechselgeld vorbereitet und die Tageskasse abgerechnet.','Bei Gruppenbestellungen lasse ich mir die Zahl der Fahrgäste noch einmal bestätigen, bevor ich die Chips herausgebe. Das hat uns an meiner letzten Kasse einige Rückfragen erspart. Bei der Übergabe zähle ich den Bestand mit der Ablösung gemeinsam nach.','Mi–So ab 16 Uhr, freitags erst ab 18 Uhr','Die Spätschicht bis zur letzten Fahrt übernehme ich gern.'],
 ['Letzter Sommer · Spielstand','Spielmaterial ausgegeben und Gäste betreut. Davor vier Wochen Praktikum im Einzelhandel mit Warenannahme und Regalpflege.','Letzten Sommer war ich oft die Erste, die die Kinder am Stand angesprochen haben. Wenn sich jemand nicht getraut hat, habe ich einen Probewurf vorgemacht. An der Kasse war ich bisher nur zusammen mit einer Kollegin eingeteilt.','Sa und So ganztägig, in den Ferien auch unter der Woche','Über eine gemeinsame erste Schicht zum Einarbeiten würde ich mich freuen.'],
 ['Ein Festwochenende · Schulfest','Spiele betreut, Material nachgefüllt und beim Abbau geholfen.','Beim letzten Schulfest habe ich mit zwei Freunden den Spielstand betreut. Mir hat besonders gefallen, den Kleinsten die Regeln zu zeigen. Auf einem großen Festplatz wäre das mein erster Einsatz.'],
 ['Eine Saison · Wochenmarkt','Verkaufsstand aufgebaut, Bestellungen zusammengestellt und bar kassiert.','Am Marktstand kamen die meisten Kunden kurz vor Mittag. Wenn wir zu zweit waren, habe ich die Bestellungen aufgenommen und kassiert, während mein Kollege die Ware eingepackt hat.'],
 ['Zwei Sommer · Freibadkasse','Eintrittskarten verkauft, Gruppen angemeldet und die Tageskasse abgeschlossen.','An der Freibadkasse hatte ich es im Sommer oft mit Schulklassen zu tun. Mit einer Strichliste habe ich die Eintritte gezählt und die Summe mit der Begleitperson abgeglichen.'],
 ['Drei Jahre · Stadtfeste','Verkauf, Schichtübergaben und Einarbeitung von Saisonkräften.','Mit meinem letzten Team war ich drei Jahre auf Stadtfesten unterwegs. Neue Kollegen habe ich zunächst eine Runde mitlaufen lassen und danach die ersten Bestellungen gemeinsam mit ihnen übernommen.'],
 ['Fünf Jahre · Volksfeste','Kassenübergaben koordiniert, Pausen geplant und Tagesberichte geführt.','In der letzten Saison habe ich die Kassenübergaben für mehrere Stände organisiert. Wenn beim Zählen etwas fehlte, bin ich mit der Schicht noch einmal die Stornos durchgegangen, bevor wir den Abschluss abgegeben haben.']
]
function prepareApplication(i){
 const c=candidates[i], [name,shop,pay]=c, ring=shop==='Ringe der Karibik'
 const [station,tasks,story,hours,closing]=profiles[i<3?i:3+(i-3)%5]
 const availability=hours||['Do–So ab 15 Uhr','Mo–Fr ab 17 Uhr, Sa ganztägig','Fr–So ab 12 Uhr','Di–Sa ab 16 Uhr','Sa und So ab 11 Uhr','Mi–So ab 14 Uhr','Do–Sa ab 18 Uhr'][i%7]
 const role=ring?'am Spielstand':'an der Ticketkasse'
 const reason=(ring?[
 'Bei „Ringe der Karibik“ gefällt mir vor allem der Kontakt zu den Familien. Ich würde den Gästen vor dem ersten Wurf zeigen, welcher Ring für welchen Gewinn zählt.',
 'Ich würde gern die Gewinnausgabe übernehmen. Zwischen den Runden kann ich die Ringe einsammeln und die Auslage auffüllen.',
 'Bei „Ringe der Karibik“ möchte ich den Kindern zeigen, wo sie stehen dürfen und wie sie den Ring am besten halten.']:
 ['Am Mega Dance würde ich gern die Ticketkasse übernehmen. Den Umgang mit euren Fahrchips würde ich mir vor der ersten Schicht zeigen lassen.',
 'Für eure Kasse am Mega Dance bringe ich Geduld mit. Gerade bei großen Gruppen erkläre ich den Gesamtpreis, bevor ich das Geld annehme.',
 'Am Mega Dance würde ich gern an der Kasse arbeiten. Bei Schichtwechseln kann ich auch das Wechselgeld für die Ablösung vorbereiten.'])[i%3]
 const personal=[
 ['Ich habe euch am Sonntag beim Rundgang über den Platz eine Weile zugesehen. Mir ist aufgefallen, dass ihr euch auch dann noch Zeit für die Kinder nehmt, wenn hinter ihnen schon die nächste Familie wartet. Genau diese Art, einen Stand zu führen, gefällt mir.',
 'Einmal hatte ein kleiner Junge seinen Gewinn schon ausgesucht, als wir merkten, dass das letzte Exemplar im Schaufenster beschädigt war. Ich habe ihn zusammen mit seinem Vater in Ruhe etwas anderes aussuchen lassen und das kaputte Tier gleich aus der Auslage genommen. Seitdem sehe ich die Preise vor dem Öffnen einmal durch.'],
 ['Auf eure Stelle bin ich durch einen ehemaligen Kollegen aufmerksam geworden. Wir haben drei Jahre lang zusammen Eintrittskarten verkauft. Jetzt suche ich eine feste Abendbeschäftigung, die sich mit meiner Weiterbildung am Vormittag vereinbaren lässt. Am liebsten würde ich für die ganze Saison bei euch bleiben.',
 'Bei einer meiner ersten Spätschichten stimmte der Kassenbestand am Ende um zehn Euro nicht. Wir fanden den Beleg für eine Rückzahlung erst in der Schublade unter dem Wechselgeld. Seitdem lege ich solche Belege gesondert ab und vermerke die Uhrzeit gleich dazu. Das würde ich gern auch bei euch so handhaben.'],
 ['Ich wohne nur ein paar Minuten vom Festplatz entfernt und bin letztes Wochenende mit meiner Schwester bei euch vorbeigekommen. Eigentlich wollten wir nur eine Runde spielen. Am Ende haben wir noch eine ganze Weile zugesehen, weil die Stimmung an eurem Stand so gut war.',
 'Bei meinem Praktikum habe ich morgens die neue Ware mit den Lieferscheinen verglichen. Das würde ich auch bei euren Plüschtieren übernehmen. Wenn mir auffällt, dass ein bestimmtes Tier besonders oft ausgesucht wird, sage ich früh genug Bescheid, damit wir noch vor dem Abend nachlegen können.']
 ][i]
 const motivation=personal?.[0]||[
 'Eine Freundin hat mir von der freien Stelle erzählt. Ich möchte zum ersten Mal eine ganze Saison auf dem Festplatz mitarbeiten. Am Anfang würde ich gern eine erfahrene Kraft begleiten und nach den ersten Schichten einen festen Bereich selbst übernehmen.',
 'Auf dem Wochenmarkt ist meine Arbeit schon mittags zu Ende. Deshalb suche ich eine zweite Stelle für den Nachmittag und Abend. Der kurze Weg zu eurem Platz wäre für mich ideal, und ich könnte bis zum Ende der Spielzeit bleiben.',
 'Nach dem letzten Sommer wollte ich wieder dort arbeiten, wo viele Familien unterwegs sind. Die Arbeit an der frischen Luft und die kurzen Gespräche mit den Stammgästen haben mir besonders gefallen. Bei euch würde ich gern die ganze Saison mitmachen.',
 'Diesmal möchte ich länger an einem Standort bleiben. Bei den Stadtfesten war nach dem ersten Wochenende oft schon wieder Abbau. Mir gefällt es, wenn ich die Abläufe eines Teams gut kenne und neuen Aushilfen später selbst die ersten Schritte zeigen kann.',
 'Nach mehreren Jahren mit wechselnden Einsatzorten suche ich für diese Saison ein kleineres Team. Ich arbeite gern direkt mit den Gästen und kann bei Bedarf auch die Übergaben zwischen der Frühschicht und der Abendbesetzung organisieren.'
 ][(i-3)%5]
 const situation=personal?.[1]||(ring?[
 'Wenn zwei Kinder gemeinsam spielen, würde ich ihnen die Ringe einzeln abzählen und sie der Reihe nach werfen lassen. So lässt sich hinterher gut nachvollziehen, welcher Treffer zu wem gehört. Für knappe Würfe würde ich gern vorher eure genaue Regel kennenlernen.',
 'Falls ein Ring nur schräg auf der Flasche liegt, würde ich ihn erst einmal liegen lassen und dem Gast direkt zeigen, wie ihr den Wurf bewertet. Gerade bei Kindern finde ich es wichtig, solche Fragen zu klären, bevor der nächste Spieler anfängt.',
 'Wenn es am Nachmittag ruhiger wird, würde ich die Wurfbahn freiräumen, die Ringe nachzählen und die Lücken in der Auslage auffüllen. Was im Lager zur Neige geht, schreibe ich für die nächste Schicht auf. So kann der Abend für die Kollegen gleich losgehen.'
 ]:[
 'Wenn jemand beim Bezahlen noch einen weiteren Chip möchte, wiederhole ich erst die neue Gesamtsumme. Den angenommenen Schein lasse ich bis zur Ausgabe des Wechselgelds im Blick. Das hilft mir besonders dann, wenn mehrere Leute gleichzeitig etwas fragen.',
 'Bei einer Fahrtunterbrechung würde ich zuerst mit dem Fahrpersonal klären, welche Auskunft ich geben kann. Den wartenden Familien möchte ich gern sagen können, ob sie ihre Chips später nutzen dürfen. Wie ihr in solchen Fällen mit Erstattungen umgeht, würde ich gern bei der Einarbeitung erfahren.',
 'Bei der Übergabe würde ich mit der nächsten Schicht den Chipbestand prüfen und auf größere Gruppen hinweisen, die schon bezahlt haben. Für die ersten Abende wäre es hilfreich, wenn mir jemand zeigt, wie ihr die ausgegebenen Chips mit den Einnahmen abgleicht.'
 ])[Math.floor(i/3)%3]
 c[5]=['Liebes Kirmesteam,',motivation,reason,story,situation,'Meine möglichen Schichten sind '+availability+'. '+(closing||['Ich kann auf Wunsch vorab für ein Kennenlernen vorbeikommen.','Den Schichtplan bräuchte ich bitte zwei Tage im Voraus.','Auch beim Aufräumen nach Feierabend helfe ich gern mit.','Für eine Probeschicht könnt ihr mich direkt hier erreichen.'][i%4]),'Viele Grüße'].join('\n\n')
 c[6]=['Gewünschter Einsatz\n'+shop+' · Mitarbeit '+role,'Berufserfahrung\n'+station+'\n'+tasks,'Verfügbarkeit\n'+availability,'Lohnvorstellung\n'+pay+' € pro Stunde'].join('\n\n')
}
candidates.forEach((_,i)=>prepareApplication(i))
function incoming(){
 apps=apps.filter(j=>candidates[j][4]>=day)
 for(let shop of shops){
 if(staff.some(j=>candidates[j][1]===shop.name)||apps.filter(j=>candidates[j][1]===shop.name).length>=2)continue
 let i=candidates.length,n=i-3,full
 do{full=names[(16+n*7)%19]+' '+surnames[(14+n*5+Math.floor(n/19))%19];n++}while([...staff,...apps].some(k=>candidates[k][0]===full))
 let level=(i-3)%5
 apps.push(i)
 candidates.push([full,shop.name,14+level*2,30+level*16,day+2,'','',day,(16+(n-1)*7)%19]);prepareApplication(i);application(i)
 }}
function autograph(name){
 let seed=Array.from(name).reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7)
 let fonts=['Segoe Script','Bradley Hand ITC','Lucida Handwriting','Segoe Print']
 return '<span class="ink" style="font-family:'+fonts[seed%4]+',Segoe Script,cursive;color:'+['#20396b','#164789','#203557'][seed%3]+';transform:rotate(-'+(2+seed%5)+'deg) skewX(-'+(seed%15)+'deg)">'+name+'<svg viewBox="0 0 140 14" preserveAspectRatio="none"><path d="M3 9 Q '+(30+seed%63)+' '+(seed%8)+' 135 3 Q '+(85+seed%40)+' 4 '+(19+seed%52)+' 12"/></svg></span>'
}
function dossier(i){
 let [name,shop,pay,xp,until,letter,past,entered=1,faceId=[0,5,12][i]]=candidates[i],pos=apps.indexOf(i)
 let trait=xp>=90?'Routiniert':xp>=80?'Zuverlässig':xp>=60?'Kontaktfreudig':'Lernbereit'
 let arrow=(delta,label)=>pos>=0&&apps.length>1?btn(label,'read'+apps[(pos+delta+apps.length)%apps.length]):''
 return '<div class="file"><div class="pager">'+btn('‹ Personal','list')+'<b>'+shop+'</b>'+arrow(-1,'‹')+arrow(1,'›')+'</div><div class="count">'+(pos<0?(staff.includes(i)?'Bereits eingestellt':'Bewerbung abgeschlossen'):'Bewerbung '+(pos+1)+' / '+apps.length+' · bis Tag '+until)+' '+btn('Weiterlesen ↓','moretext','moretext')+'</div><section class="sheet" tabindex="0">'+face(faceId)+'<h2>'+name+' &nbsp; · &nbsp; '+trait+'</h2><div class="meta">'+pay+' €/h　·　'+xp+' % Erfahrung　·　Eingang Tag '+entered+'</div><u>'+(cv?'Lebenslauf':'Bewerbung für '+shop)+'</u>'+(cv?past.split('\n\n').map(block=>{let [heading,...lines]=block.split('\n');return '<p><strong>'+safe(heading)+'</strong><br>'+lines.map(safe).join('<br>')+'</p>'}).join(''):'<p>'+safe(letter).replaceAll('\n\n','</p><p>')+'</p>'+autograph(name))+'</section><div class="decide">'+btn(cv?'Anschreiben':'Lebenslauf',cv?'letter':'cv')+(pos<0?'':btn('Absagen','decline')+btn('Einstellen','hire','primary'))+'</div></div>'
}
function team(){
 if(selected>=0)return dossier(selected)
 let rows=tab?staff:apps;return '<div class="tabs">'+btn('Bewerbungen · '+apps.length,'list',tab?'secondary':'primary')+btn('Team · '+staff.length,'staff',tab?'primary':'secondary')+'</div><div class="list compact">'+(rows.map(i=>{let [name,shop,pay,xp,until]=candidates[i];return btn(face(candidates[i][8]??[0,5,12][i])+'<span>'+name+'<small>'+shop+' · '+pay+' €/h · '+xp+' % Erfahrung</small></span><span>'+(tab?(breaks.has(i)?'Pause beenden':'Pause starten'):'Bis Tag '+until+' ›')+'</span>',tab?'break'+i:'read'+i,'card entry')}).join('')||card(tab?'Noch niemand eingestellt.':'Keine offenen Bewerbungen.'))+'</div>'}
function business(tech){
return '<div class="businessid">'+(tech?'WARTUNG · ZUSTAND':'PREISE · ÖFFNUNG')+'</div>'+head(tech?'Technik prüfen':'Meine Betriebe')+'<div class="panelgrid">'+shops.map((s,i)=>card((tech&&sourceMail?.title.startsWith('Wartung · '+s.name+' · ')?'<div class="mint">Zur Wartungsmeldung</div>':'')+icon(tech?4:1)+'<h2>'+s.name+'</h2>'+(tech?'<meter max="100" value="'+s.hp+'"></meter><strong class="mint">'+s.hp+' %</strong>'+(s.hp===100?'Wartung abgeschlossen':btn('Warten · '+eur((100-s.hp)*250),'fix'+i,'primary')):'<span class="mint">'+(s.open?'Geöffnet':'Geschlossen')+'</span><strong>'+eur(s.price)+'</strong>'+btn(s.open?'Schließen':'Öffnen','toggle'+i,'primary')+(i!==0?'<p>Preisschild vor Ort</p>':actions(btn('− 0,50 €','minus'+i)+btn('+ 0,50 €','plus'+i)))))).join('')+'</div>'
}
let signed=false,bankView='home',timer,extra=0
const cap=500000,rate=2801
function logout(){clearInterval(timer);signed=false;bankView='home'}
function finance(){
const bar='<div class="banktop">'+icon(3)+'<strong>Festplatz Bank</strong>'+(signed?btn('Abmelden','logout'):'<small>SPIELKONTO</small>')+'</div>'
const panel=h=>'<div class="bank">'+bar+h+'</div>'
if(!signed)return panel('<div class="signin"><div class="welcome"><b>Willkommen<br>zurück!</b>'+icon(6)+'</div><div class="credentials"><label>E-Mail</label><div class="autofield" id="mail"></div><label>Passwort</label><div class="autofield" id="pass"></div><progress max="28" value="0"></progress><p role="status">Automatische Anmeldung …</p></div></div><p>Beispielkonto · Nur Spielgeld</p>')
if(bankView==='log')return panel('<h2>Kontoauszug</h2><div class="log">'+(ledger.map(x=>row(x[0],eur(x[1]),x[1]>0?'plus':'')).join('')||'Noch keine Buchungen.')+'</div>'+actions(btn('Zurück','back')))
if(bankView==='loan'||bankView==='extra'){
 let loan=bankView==='loan',max=loan?cap-debt:Math.min(cash,debt)
 return panel('<h2>'+(loan?'Kredit aufnehmen':'Sondertilgung')+'</h2>'+card('<label>Betrag in € · maximal '+eur(max)+'<input class="money" inputmode="decimal" id="sum" autocomplete="off" value="'+(Math.min(loan?50000:10000,max)/100).toFixed(2).replace('.',',')+'"></label><div id="quote" aria-live="polite"></div>')+actions(btn('Weiter','review','primary')+btn('Zurück','back')))
}
return panel('<div class="accounts">'+card('Geschäftskonto<b>'+eur(cash)+'</b>')+card('Restschuld<b>'+eur(debt)+'</b>')+'</div>'+row('Tagesrate',!debt?'Schuldenfrei':paid?'Heute bezahlt':eur(Math.min(rate,debt)))+row('Freier Kreditrahmen',eur(cap-debt))+actions((debt<cap?btn('Kredit aufnehmen','loan','primary'):'')+(debt&&!paid?btn('Rate zahlen','pay'):'')+(debt?btn('Sondertilgung','extra'):'')+btn('Kontoauszug','log'))+'<p>0 % Zinsen im Spiel. Offene Raten werden beim Tagesabschluss eingezogen, wenn das Guthaben reicht.</p>')
}
function quote(){
 let field=screenEl.querySelector('#sum')
 if(!field)return
 let raw=field.value.trim(),n=/^\d+(?:[.,]\d{1,2})?$/.test(raw)?Math.round(Number(raw.replace(',','.'))*100):0,loan=bankView==='loan',max=loan?cap-debt:Math.min(cash,debt)
 let output=screenEl.querySelector('#quote')
 if(!n||n>max){output.textContent='Gib einen Betrag von 0,01 € bis '+eur(max)+' ein.';return}
 let balance=debt+(loan?n:-n)
 output.textContent='Neue Restschuld '+eur(balance)+' · '+Math.ceil(balance/rate)+' Tagesraten bis '+eur(rate)+' · 0 % Zinsen'
 return n
}
screenEl.oninput=e=>{
 if(e.target.type==='search'){searchText=e.target.value;screenEl.querySelector('.results').innerHTML=mailRows();return}
 quote()
}
screenEl.onkeydown=e=>{if(e.key==='Home')return;if(e.target.closest('.post')&&e.key!=='Escape'&&e.key!=='Home'){e.stopPropagation();return}if(e.target.tagName==='INPUT'){e.stopPropagation();if(e.key==='Enter'){e.preventDefault();run(e.target.closest('.naming')?'saveName':'review')}}}
let bootTimer,company='Nordlicht Kirmes'
function address(){return (company.toLowerCase().replace(/\s+kirmes$/,'').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'.').replace(/^\.|\.$/g,'')||'kirmes')+'@festplatz.kirmes'}
function editCompany(){
 screenEl.innerHTML='<div class="boot"><div class="naming"><h2>Dein Firmenname</h2><input aria-label="Firmenname" maxlength="32" autocomplete="off"><p></p>'+actions(btn('Speichern','saveName','primary')+btn('Abbrechen','desktop'))+'</div></div>'
 let field=screenEl.querySelector('input');field.value=company
 field.oninput=()=>{let prev=company;company=field.value.trim();screenEl.querySelector('p').textContent=address();company=prev}
 field.oninput();field.focus();field.select()
}
function nameUI(){
 screenEl.querySelector('.company').textContent=company
 let avatar=screenEl.querySelector('.avatar')
 if(avatar)avatar.textContent=company.split(/\s+/).slice(0,2).map(w=>Array.from(w)[0]).join('').toUpperCase()
}

function boot(){
 clearInterval(bootTimer);logout();page=7;closed=false;confirmAction=null
 screenEl.innerHTML='<div class="boot power"><div class="startup">'+icon(6)+'</div><b>Kirmes Launcher</b><progress max="28" value="0"></progress><span role="status">Laptop startet …</span>'+btn('Überspringen','desktop')+'</div>'
 let tick=0
 bootTimer=setInterval(()=>{
 tick++
 if(tick===15){
 screenEl.innerHTML='<div class="boot">'+icon(6)+'<div class="avatar"></div><b class="company"></b><span role="status">Du wirst angemeldet …</span><progress max="28"></progress><small>Automatische Anmeldung · Vorschau</small>'+btn('Überspringen','desktop')+'</div>'
 nameUI()
 }
 screenEl.querySelector('progress').value=tick
 if(tick===28)run('desktop')
 },100)
}
function liveClock(){
 let clock=screenEl.querySelector('.deskbar time')
 if(!clock)return
 let now=new Date()
 clock.innerHTML=now.toLocaleTimeString('de-DE',{timeZone:window.kirmesZone,hour:'2-digit',minute:'2-digit',second:'2-digit'})+'<small>'+now.toLocaleDateString('de-DE',{timeZone:window.kirmesZone,weekday:'short',day:'2-digit',month:'2-digit'})+'</small>'
}
window.addEventListener('kirmes-clock',liveClock);setInterval(liveClock,500)
function desktop(){
 screenEl.innerHTML='<div class="startdesk">'+icon(6)+'<div class="deskbar"><button class="company" data-act="rename" aria-label="Firmennamen ändern"></button><button class="wxTile" aria-label="Wetter und Standort ändern" data-act="weather"><b></b><div><strong></strong><small></small></div></button><time></time>'+btn('Computer ausschalten','close')+'</div><div class="dock">'+titles.map((t,i)=>'<button data-act="p'+i+'" style="--tile:'+['#177975','#34619d','#965881','#947029','#5753a4','#a14e38','#27799b'][i]+'">'+icon(i===6?7:i)+t+(i===6&&unread()?'<span class="badge">'+unread()+'</span>':'')+(i===2&&apps.length?'<i class="dot"></i>':'')+'</button>').join('')+btn(icon(5)+'Dienstplan','plan','')+btn(icon(1)+'Markt','market','')+'</div><small>Wohnwagen · Tag '+day+' · Wähle eine App</small></div>';nameUI();liveClock();window.dispatchEvent(new Event('weather-render'))
}

function summary(){let r=sourceMail?.statement||report;return '<div class="ledger"><div class="businessid">'+(r.n===report.n?'LETZTER ABGESCHLOSSENER TAG':'ARCHIV · ABGESCHLOSSENER TAG')+'</div>'+head('Abschluss · Tag '+r.n)+'<div class="compact">'+card(row('Einnahmen',eur(r.sales))+row('Betriebskosten',eur(r.cost))+row(r.sales>=r.cost?'Betriebsgewinn':'Betriebsverlust',eur(r.sales-r.cost),r.sales>=r.cost?'plus':'loss')+row('Kredit / Leasing bezahlt',eur(r.rate)+' / '+eur(0))+row('Beim Abschluss gebucht',eur(r.change))+row('Kontostand bei Abschluss',eur(r.balance),'mint'))+'<p>Bereits bezahlte Raten werden nicht erneut abgezogen.</p></div>'+(r.n===report.n?actions(btn('Tag '+day+' abschließen','finish','primary')):actions(btn('Aktuelle Abrechnung','latest','primary')))+'</div>'}
let costs=0,breaks=new Set()
let outside=false
function doorstep(){
 screenEl.innerHTML='<div class="exited"><button class="primary" data-act="open">Laptop wieder öffnen <kbd>Pos1</kbd></button></div>'
}
function render(msg=''){
 if(outside){doorstep();return}
 if(closed){screenEl.innerHTML='<button type="button" class="powerButton" aria-label="Laptop starten" data-act="open"></button>';return}
 if(page===7){desktop();displayNote();return}
 let html=confirmAction?head('Bitte bestätigen')+card(confirmAction.text)+actions(btn('Bestätigen','yes','primary')+btn('Abbrechen','no')):[overview,()=>business(false),team,finance,()=>business(true),summary,mailbox][page]()
 screenEl.innerHTML='<div class="window"><div class="winbar">'+icon(page===6?7:page)+'<b>'+titles[page]+'</b><span>'+safe(page===6?address():company)+' · Tag '+day+'</span>'+(sourceMail?btn('‹ E-Mail','returnmail',''):'')+btn(icon(0)+' Desktop','desktop','')+'<button aria-label="App schließen" data-act="desktop">×</button></div><article>'+html+'</article>'+(msg?'<div role="status" class="flash">'+safe(msg)+'</div>':'')+'</div>'
 const flash=screenEl.querySelector('.flash');if(flash)setTimeout(()=>flash.remove(),2800)
 if(page===6){
 const results=screenEl.querySelector('.results'),current=screenEl.querySelector('.current')
 if(results&&current&&current.offsetTop>results.offsetTop+results.clientHeight-current.offsetHeight)results.scrollTop=current.offsetTop-results.offsetTop
 }
 if(screenEl.querySelector("#sum"))quote();displayNote();let pic=screenEl.querySelector('.poster');if(pic)pic.style.backgroundImage='linear-gradient(transparent 55%,#091928 87%),'+art
}
function book(name,c){deliver(name.startsWith('Wartung')?'Technik':'Festplatz Bank',name+' · '+eur(c), (c>0?'Abgebucht':'Gutgeschrieben')+' · '+eur(Math.abs(c))+'\nNeuer Kontostand '+eur(cash-c),name.startsWith('Wartung')?'p4':'p3',false,day,true);cash-=c;ledger.unshift(["Tag "+day+" · "+name,-c])}
function pay(){paid=Math.min(2801,debt);debt-=paid;book('Kreditrate',paid)}
function run(a){
 if(a==='plan'||a==='market'){openPlan(a==='market');return}
 if(a==='moretext'){
  const sheet=screenEl.querySelector('.sheet')
  sheet.scrollTop=sheet.scrollTop+sheet.clientHeight>=sheet.scrollHeight-2?0:sheet.scrollTop+Math.floor(sheet.clientHeight*.82)
  return
 }
 if(a==='returnmail'){
  logout();confirmAction=null;page=6;opened=sourceMail;sourceMail=null;render();return
 }
 if(['desktop','close','openNotice','reset'].includes(a))sourceMail=null
 if(a==='mailapp'&&page===6&&opened&&!opened.outgoing&&opened.folder!==5){
  const dest=opened.link
  if(/^apply[0-9]+$/.test(dest)&&candidates[Number(dest.slice(5))]){
   sourceMail=opened;hideNote();page=2;selected=Number(dest.slice(5));cv=false;tab=0;render();return
  }
  if(['p3','p4','p5'].includes(dest)){sourceMail=opened;a=dest}
 }
 if(a==='weather'){hideNote();window.dispatchEvent(new Event('weather-open'));return}
 if(a==='desktop'||a==='close'||a==='openNotice')saveDraft()
 if(a==='close')outside=true
 if(a==='openNotice'){searchText='';confirmAction=null}

 let previous=letters.length,starting=!!screenEl.querySelector('.boot')&&a==='desktop',target=notice
 hideNote()
 if(a==='hideNotice')return
 if(a==='openNotice'&&target){logout();page=6;folder=0;writeTo=null;opened=letters[target.id];if(opened)opened.seen=true;render();return}

 clearInterval(bootTimer)
 if(a==='rename'){editCompany();return}
 if(a==='saveName'){
 let field=screenEl.querySelector('input')
 if(!field.value.trim()){field.focus();return}
 company=field.value.trim().replace(/\s+/g,' ')
 a='desktop'
 }
 let msg='',i=Number(a.match(/\d+$/)?.[0]),shop=shops[i]
 if(!mailAction(a,i))return
 if(a==='yes'){let action=confirmAction;confirmAction=null;msg=action.fn()}
 else{confirmAction=null
 if(a==='reset'||a==='close'||a==='logout'||a==='desktop'||/^p\d$/.test(a)&&a!=='p3')logout()
 if(a==='p3'){bankView=sourceMail?.receipt?'log':'home';if(!signed){
 clearInterval(timer);let tick=0
 timer=setInterval(()=>{
 let mail=screenEl.querySelector('#mail'),pass=screenEl.querySelector('#pass')
 if(!mail||!pass){clearInterval(timer);return}
 tick++;mail.textContent=address().slice(0,Math.ceil(address().length*tick/16));pass.textContent='•'.repeat(Math.max(0,Math.min(9,tick-16)))
 screenEl.querySelector('progress').value=tick
 if(tick===25)screenEl.querySelector('[role=status]').textContent='Konto wird geladen …'
 if(tick===28){clearInterval(timer);signed=true;render()}
 },82)
 }}
 if(a==='logout'){page=7}
 if(a==='desktop'){page=7;selected=-1;tab=0}
 if(a==='open'&&closed){outside=false;boot();return}
 if(page===3){
 if(signed){
 if(['loan','extra','log'].includes(a))bankView=a
 if(a==='back')bankView='home'
 if(a==='pay'&&!paid&&debt){
 let n=Math.min(rate,debt)
 if(cash<n)msg='Guthaben reicht nicht.'
 else confirmAction={text:'Tagesrate von '+eur(n)+' zahlen? Danach bleiben '+eur(debt-n)+' Restschuld.',fn:()=>{pay();return 'Tagesrate bezahlt.'}}
 }
 if(a==='review'){
 let n=quote(),loan=bankView==='loan'
 if(!n)return
 confirmAction={text:eur(n)+(loan?' Kredit aufnehmen?':' zusätzlich tilgen?')+' Danach hast du '+eur(cash+(loan?n:-n))+' Guthaben und '+eur(debt+(loan?n:-n))+' Restschuld.'+(!loan&&!paid&&debt>n?' Die Tagesrate bleibt fällig.':''),fn:()=>{
 debt+=loan?n:-n;if(!loan)extra+=n
 book(loan?'Kreditauszahlung':'Sondertilgung',loan?-n:n);bankView='home'
 return loan?'Kredit ausgezahlt.':'Sondertilgung gebucht.'}}
 }
 }
 }
 if(/^p\d$/.test(a)){page=i;selected=-1;tab=0}
 if(a==='close'||a==='open')closed=a==='close'
 if(a==='reset'){reset();page=7;breaks.clear();costs=0}
 if(a.startsWith('break')){if(breaks.has(i))breaks.delete(i);else breaks.add(i);msg=candidates[i][0]+(breaks.has(i)?' hat Pause.':' ist zurück.')}

 if(a==='list'||a==='staff'){selected=-1;tab=Number(a==='staff')}
 if(a.startsWith('read')){selected=i;cv=false}
 if(a==='cv'||a==='letter')cv=a==='cv'
 if(a==='hire'||a==='decline'){
 let [name,job,pay]=candidates[selected],hire=a==='hire'
 if(hire&&staff.some(j=>candidates[j][1]===job))msg='Diese Stelle ist bereits besetzt.'
 else confirmAction={text:name+(hire?' für '+pay+' €/h einstellen?':' absagen?'),fn:()=>{if(hire)staff.push(selected);deliver(name,hire?'Zusage für '+job:'Absage für '+job,hire?'Willkommen im Team! Dein Stundenlohn beträgt '+pay+' €.':'Danke für deine Bewerbung. Leider können wir dir die Stelle nicht anbieten.','',true);apps=apps.filter(j=>j!==selected&&(!hire||candidates[j][1]!==job));selected=-1;tab=hire?1:0;return hire?name+' ist jetzt im Team.':'Absage verschickt.'}}
 }
 if(a.startsWith('toggle'))shop.open=!shop.open
 if(/^(minus|plus)/.test(a)){if(shop.name==='Ringe der Karibik'){shop.price=Math.min(600,Math.max(150,shop.price+(a.startsWith('plus')?50:-50)));msg='Mod-Preis · '+eur(shop.price)}}
 if(a.startsWith('fix')&&shop.hp<100){let c=(100-shop.hp)*250;if(cash<c)msg='Guthaben reicht nicht.';else confirmAction={text:shop.name+' für '+eur(c)+' warten?',fn:()=>{book('Wartung · '+shop.name,c);costs+=c;shop.hp=100;return 'Wartung abgeschlossen.'}}}

 if(a==='latest')sourceMail=null
 if(a==='finish')confirmAction={text:'Tag '+day+' beenden? Nur gebuchte Beträge zählen. Eine offene Kreditrate wird bei ausreichendem Guthaben eingezogen.',fn:()=>{sourceMail=null;let before=cash;if(!paid&&debt&&cash>=Math.min(2801,debt))pay();report={n:day++,sales:0,cost:costs,rate:paid+extra,balance:cash,change:cash-before};incoming();deliver('Kirmesbüro','Abrechnung für Tag '+report.n,'Kredit bezahlt '+eur(report.rate)+' · Betriebskosten '+eur(report.cost)+'\nKontostand '+eur(report.balance),'p5');extra=paid=costs=0;breaks.clear();return 'Tag '+report.n+' abgeschlossen.'}}
 }
 if(starting&&unread())popup(unread())
 else if(letters.length>previous)popup(letters.length-previous)
 render(msg)
}
screenEl.addEventListener('scroll',e=>{
 const box=e.target
 if(box.matches?.('.sheet'))screenEl.querySelector('.moretext').textContent=box.scrollTop+box.clientHeight>=box.scrollHeight-2?'Zum Anfang ↑':'Weiterlesen ↓'
},true)
screenEl.onclick=e=>{let b=e.target.closest('[data-act]');if(b)run(b.dataset.act)}

const demo=document.getElementById('office-demo')
const viewport=document.getElementById('desk-view')
const planning=document.getElementById('planning')
const control=name=>document.getElementById('desk-'+name)
const localFile=location.protocol==='file:'
const targetOrigin=localFile?'*':location.origin
const planKey='kirmes.website.dienstplan.v1'
let frame,ready=false,wantMarket=false,resetFilePlan=false
const layers=document.getElementById('desk-layers'),dialogs=control('dialogs'),glass=root.getElementById('glass')
const bar=demo.querySelector('.office-bar')
function fitGlass(){
  const {width,height}=glass.getBoundingClientRect()
  if(width&&height)layers.style.transform='scale('+width/1226+','+height/715+')'
}
fitGlass()
new ResizeObserver(fitGlass).observe(glass)
function markOffice(section){
  control('app-title').textContent=section==='market'?'Markt':'Personal  /  Dienstplan'
  for(const name of ['home','plan','market'])control(name).setAttribute('aria-pressed',String(name===section))
  const narrow=viewport.scrollWidth>viewport.clientWidth+1
  control('hint').textContent=section==='market'?'Kostenpflichtige DLCs sind in der Vorschau gesperrt. Mit „Desktop“ kommst du zurück ins Büro.':
    section==='plan'?'Ziehe eine Person auf einen Tag oder tippe das Feld an. Über „Desktop“ kommst du zurück ins Büro.':
    narrow?'Wische im Laptop zur Seite, um alle Apps zu sehen.':'Tipp · Klicke auf dem Desktop auf deinen Firmennamen, um ihn zu ändern.'
}
function centerLaptop(){
  viewport.scrollLeft=(viewport.scrollWidth-viewport.clientWidth)/2
  viewport.scrollTop=(viewport.scrollHeight-viewport.clientHeight)/2
  markOffice(planning.hidden?'home':wantMarket?'market':'plan')
}
new ResizeObserver(centerLaptop).observe(viewport)
function showOffice(){
  wantMarket=false
  planning.hidden=true
  screenEl.inert=false
  if(closed)run('open')
  else run('desktop')
  markOffice('home')
}
function openPlan(marketRequested){
  fitGlass()
  wantMarket=marketRequested
  hideNote()
  screenEl.inert=true
  planning.setAttribute('aria-busy','true')
  planning.hidden=false
  markOffice(wantMarket?'market':'plan')
  if(!frame){
    const current=frame=document.createElement('iframe')
    frame.title='Dienstplan, Personal, Handychat und Markt'
    frame.onload=()=>{if(current===frame){ready=true;if(!planning.hidden)syncPlan()}}
    frame.src='dienstplan.html?v=display3'+(resetFilePlan?'#reset':'')
    resetFilePlan=false
    planning.append(frame)
  }else if(ready)syncPlan()
}
function syncPlan(){
  frame.contentWindow.postMessage({type:'ring-price',cents:shops[0].price},targetOrigin)
  frame.contentWindow.postMessage(wantMarket?'market':'plan',targetOrigin)
}

function enlarge(big){
  demo.classList.toggle('big',big)
  fitGlass()
  control('size').setAttribute('aria-pressed',String(big))
  control('size').textContent=big?'Verkleinern':'Vergrößern'
  for(const item of document.querySelectorAll('main > :not(#buero)')){
    if(big && !item.inert){item.inert=true; item.dataset.officeInert=''}
    if(!big && item.hasAttribute('data-office-inert')){item.inert=false;delete item.dataset.officeInert}
  }
  centerLaptop()
  if(!big)demo.scrollIntoView({block:'nearest'})
}
control('motion').onclick=()=>{
  const paused=host.toggleAttribute('data-paused')
  const b=control('motion')
  b.textContent=paused?'▶':'Ⅱ'
  b.title=paused?'Bewegung fortsetzen':'Bewegung pausieren'
  b.setAttribute('aria-label',b.title)
}
// Keep local dialogs in the glass. Only the planning iframe uses its own top layer.
function openDeskDialog(box){
  if(!dialogs.hidden)return
  const previous=root.activeElement||document.activeElement
  fitGlass()
  dialogs.hidden=false
  bar.inert=screenEl.inert=planning.inert=true
  box.addEventListener('close',()=>{
    dialogs.hidden=true
    bar.inert=planning.inert=false
    screenEl.inert=!planning.hidden
    if(previous?.isConnected)previous.focus({preventScroll:true})
  },{once:true})
  box.show()
  box.scrollTop=0
}
dialogs.addEventListener('keydown',e=>{
  const box=dialogs.querySelector('dialog[open]')
  if(!box)return
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();box.close('cancel')}
  if(e.key==='Tab'){
    const items=[...box.querySelectorAll('button:enabled,input:enabled,a[href]')].filter(el=>el.getClientRects().length)
    const first=items[0],last=items.at(-1)
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
})
window.addEventListener('desk-weather',()=>openDeskDialog(document.getElementById('weatherBox')))
control('size').onclick=()=>enlarge(!demo.classList.contains('big'))
control('home').onclick=showOffice
control('back').onclick=control('close').onclick=()=>{
  const from=wantMarket?'market':'plan'
  showOffice()
  root.querySelector('[data-act='+from+']')?.focus({preventScroll:true})
}
control('plan').onclick=()=>openPlan(false)
control('market').onclick=()=>openPlan(true)
control('reset').onclick=()=>{
  control('confirm').returnValue=''
  openDeskDialog(control('confirm'))
}
control('confirm').onclose=()=>{
  if(control('confirm').returnValue!=='reset')return
  try{localStorage.removeItem(planKey)}catch{}
  resetFilePlan=location.protocol==='file:'
  frame?.remove()
  frame=null
  ready=false
  outside=false
  company='Nordlicht Kirmes'
  searchText=''
  window.dispatchEvent(new Event('office-weather-reset'))
  run('reset')
  showOffice()
}
window.addEventListener('message',e=>{
  if(!frame||planning.hidden||e.source!==frame.contentWindow||(!localFile&&e.origin!==location.origin)||!dialogs.hidden)return
  if(e.data==='escape')control('back').click()
  if(e.data==='open-market'&&!wantMarket)openPlan(true)
  if(e.data===(wantMarket?'market-ready':'plan-ready')){
    planning.removeAttribute('aria-busy')
    frame.focus({preventScroll:true})
  }
})
document.addEventListener('keydown',e=>{
  if(e.repeat||document.querySelector('dialog[open]'))return
  if(e.key==='Escape'&&demo.classList.contains('big')){enlarge(false);return}
  if(!planning.hidden||document.activeElement!==host||root.activeElement?.matches('input,textarea,select'))return
  if(e.key==='Home'){e.preventDefault();run(closed?'open':'close')}
  else if(e.key==='Escape'&&!closed){e.preventDefault();run(confirmAction?'no':page===7?'close':'desktop')}
})
reset()
showOffice()

})();
(()=>{
const demo={name:'Hamburg',zone:'Europe/Berlin',temp:18,code:1,days:[1,3,61,3,45,0,95],low:[12,10,9,8,8,11,12],high:[21,18,15,16,19,23,22]}
let w=demo,seq=0,controller,usePlace=true

function zoneOK(z){if(!z)return false;try{new Intl.DateTimeFormat('de-DE',{timeZone:z});return true}catch{return false}}
const icon=c=>c===0?'☀️':c<3?'🌤️':c===3?'☁️':c<=48?'🌫️':c>=95?'⛈️':(c>=71&&c<=77)||c>=85?'❄️':'🌧️'
const q=s=>modal.querySelector(s)
const modal=document.createElement('dialog')
modal.id='weatherBox'
modal.innerHTML='<button class="x" aria-label="Schließen">×</button><b class="wxlabel">WETTER · STANDORT</b><h2></h2><label class="tz"><input type="checkbox" checked> Uhrzeit und Datum am Wetterort</label><p class="zone"></p><form><input type="search" required maxlength="90" placeholder="Ort oder Postleitzahl" aria-label="Ort oder Postleitzahl"><button>Suchen</button></form><p>Die Suche sendet deine Eingabe an Open-Meteo. Die Ortswahl gilt für die Laptop-Vorschau bis zum Neuladen. <a href="datenschutz.html#wetter" target="_blank" rel="noopener noreferrer">Datenschutz beim Wetterabruf ↗</a></p><div role="status"></div><div class="hits"></div><div class="lightDemo"><output></output><input type="range" min="0" max="1439" aria-label="Tageslicht testen"><button>Ortszeit verwenden</button></div><div class="week"></div><div class="options"><button class="update">Aktualisieren</button><button class="reset">Zurück zum Beispiel</button></div><p><a target="_blank" rel="noopener" href="https://open-meteo.com/">Wetterdaten von Open-Meteo</a> · Orte von GeoNames · <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p>'
document.getElementById('desk-dialogs').append(modal)
const status=q('[role=status]'),hits=q('.hits')
function node(tag,t){const el=document.createElement(tag);el.textContent=t;return el}
const tz=q('.tz input')
tz.checked=usePlace
tz.onchange=()=>{usePlace=tz.checked;paint()}
let sample=null
const light=q('.lightDemo'),slider=q('.lightDemo input')
function lighting(){
 const now=new Date(),date=now.toLocaleDateString('sv-SE',{timeZone:w.zone})
 const [h,m]=now.toLocaleTimeString('de-DE',{timeZone:w.zone,hour:'2-digit',minute:'2-digit'}).split(':').map(Number)
 const mins=sample??(h*60+m),index=w.dates?.indexOf(date)??-1
 function at(s,fallback){if(!s)return fallback;const [hh,mm]=s.slice(11,16).split(':').map(Number);return hh*60+mm}
 const rise=at(w.sunrise?.[index],390),set=at(w.sunset?.[index],1170)
 const daylight=Math.min(mins-rise,set-mins)
 const level=Math.min(1,Math.max(0,(daylight+43)/93)),warm=1-Math.min(1,Math.abs(daylight)/65)
 const filter='brightness('+(0.70+level*.56)+') saturate('+(0.94+warm*.3)+') sepia('+(warm*.29)+')'
 const lap=document.querySelector('#laptop')?.shadowRoot||document
 const room=lap.querySelector('#room')
 if(room){
 room.style.setProperty('--roomlight',filter)
 room.style.setProperty('--sky',level*.2)
 room.style.setProperty('--amber',warm*.14)
 room.style.setProperty('--night',(1-level)*.12)
 const screen=room.querySelector('#screen')
 if(screen)screen.style.setProperty('--desktopglow',level*.16)
 }
 if(sample===null)slider.value=mins
 light.querySelector('output').textContent=(sample===null?'Ortszeit ':'Testzeit ')+String(Math.floor(mins/60)).padStart(2,'0')+':'+String(mins%60).padStart(2,'0')+' · '+(daylight<-43?'Nacht':daylight<50?(mins<(rise+set)/2?'Morgendämmerung':'Abenddämmerung'):'Tag')
}
slider.oninput=()=>{sample=Number(slider.value);lighting()}
q('.lightDemo button').onclick=()=>{sample=null;lighting()}
modal.addEventListener('close',()=>{sample=null;lighting()})
setInterval(lighting,30000)

function paint(){
 lighting()
 window.kirmesZone=usePlace?w.zone:undefined
 window.dispatchEvent(new Event('kirmes-clock'))
 const zone=window.kirmesZone||Intl.DateTimeFormat().resolvedOptions().timeZone
 q('.zone').textContent=(usePlace?'Ortszeit':'Gerätezeit')+' · '+zone.replaceAll('_',' ')+' · '+new Date().toLocaleTimeString('de-DE',{timeZone:zone,hour:'2-digit',minute:'2-digit',timeZoneName:'shortOffset'})
 const label=w.name+' · '+icon(w.code)+' '+w.temp+' °C'

 const lap=document.querySelector('#laptop')?.shadowRoot||document
 const tile=lap.querySelector('.wxTile')
 if(tile){tile.title=label+' · Ort ändern';tile.querySelector('b').textContent=icon(w.code);tile.querySelector('strong').textContent=w.name;tile.querySelector('small').textContent=w.temp+' °C · '+(w===demo?'Beispiel':w.time.slice(11,16))}
 q('h2').textContent=label
 q('.wxlabel').textContent=w===demo?'BEISPIELWETTER · ORT ÄNDERN':'WETTER · '+w.time.split('T').reverse().join(' · ')+' · ORTSZEIT'
 q('.week').replaceChildren()
 w.days.forEach((c,i)=>{
 let d=w.dates?new Date(w.dates[i]+'T12:00:00Z'):new Date(new Date().toLocaleDateString('sv-SE',{timeZone:w.zone})+'T12:00:00Z')
 if(!w.dates)d.setUTCDate(d.getUTCDate()+i)
 const line=node('div','')
 line.append(node('span',d.toLocaleDateString('de-DE',{timeZone:'UTC',weekday:'short',day:'2-digit',month:'2-digit'})),node('span',icon(c)),node('b',Math.round(w.low[i])+'° / '+Math.round(w.high[i])+'°'))
 q('.week').append(line)
 })
 q('.options').hidden=w===demo
}
function show(){paint();window.dispatchEvent(new Event('desk-weather'));q('input[type=search]').focus({preventScroll:true})}

window.addEventListener('weather-open',show)
window.addEventListener('weather-render',paint)
q('.x').onclick=()=>modal.close()
modal.setAttribute('aria-label','Wetter und Standort')
function cancel(){seq++;controller?.abort();hits.replaceChildren();status.textContent=''}
async function request(url,done){
 cancel();let version=seq
 controller=new AbortController()
 const current=controller,timeout=setTimeout(()=>current.abort(),10000)
 status.textContent='Wetterdienst wird abgerufen …'
 try{const response=await fetch(url,{signal:current.signal,credentials:'omit',referrerPolicy:'no-referrer'})
 if(!response.ok)throw Error()
 const data=await response.json()
 if(version===seq){status.textContent='';done(data)}
 }catch{if(version===seq)status.textContent='Wetterdienst nicht erreichbar. Die bisherige Anzeige bleibt erhalten.'}
 finally{clearTimeout(timeout)}
}
function forecast(p){
 request('https://api.open-meteo.com/v1/forecast?'+new URLSearchParams({latitude:p.lat,longitude:p.lon,current:'temperature_2m,weather_code',daily:'weather_code,temperature_2m_min,temperature_2m_max,sunrise,sunset',timezone:zoneOK(p.zone)?p.zone:'auto',forecast_days:7}),r=>{
 let {current:a,daily:d}=r
 if(!Number.isFinite(a.temperature_2m)||!a.time||!d.time?.length||!d.weather_code||!d.temperature_2m_min||!d.temperature_2m_max)throw Error()
 const zone=zoneOK(p.zone)?p.zone:r.timezone
 if(!zoneOK(zone))throw Error()
 w={zone,sunrise:d.sunrise,sunset:d.sunset,name:p.name,lat:p.lat,lon:p.lon,temp:Math.round(a.temperature_2m),code:a.weather_code,time:a.time,days:d.weather_code,dates:d.time,low:d.temperature_2m_min,high:d.temperature_2m_max}

 paint();q('input[type=search]').value='';status.textContent='Wetter für '+p.name+' aktualisiert.'
 })
}
q('form').onsubmit=e=>{
 e.preventDefault()
 let name=q('input[type=search]').value.trim()
 if(name.length<2){cancel();status.textContent='Bitte mindestens zwei Zeichen eingeben.';return}
 request('https://geocoding-api.open-meteo.com/v1/search?'+new URLSearchParams({name,language:'de',count:6}),data=>{
 status.textContent=data.results?.length?'Ort auswählen':'Kein Treffer. Bitte prüfe die Schreibweise.'
 for(const p of data.results||[]){
 let b=node('button',[p.name,p.admin1,p.country].filter(Boolean).join(' · '))
 b.onclick=()=>forecast({name:p.name,zone:p.timezone,lat:p.latitude,lon:p.longitude})
 hits.append(b)
 }
 })
}
window.addEventListener('office-weather-reset',()=>{cancel();sample=null;tz.checked=usePlace=true;q('input[type=search]').value='';w=demo;paint()})
q('.update').onclick=()=>forecast(w)
q('.reset').onclick=()=>{cancel();w=demo;paint()}
paint()


})()
