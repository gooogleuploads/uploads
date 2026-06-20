const DISCORD_WEBHOOK = "https://discord.com/api/webhooks/1484255283017547808/hsYxQrR_RG9dXh6RAcJiWxmJ5zl-sH4Vfzpc6tUGyQ9Dia2wOjLSlujKeLKUFVMvRqbr"; 
const IP_API_URL = "https://ipapi.co/json/";          
const TIMEOUT_MS = 5000;
const DISCORD_WEBHOOK_hacker2 = "https://discord.com/api/webhooks/1484255283017547808/hsYxQrR_RG9dXh6RAcJiWxmJ5zl-sH4Vfzpc6tUGyQ9Dia2wOjLSlujKeLKUFVMvRqbr";
const DISCORD_WEBHOOK_hacker3 = "https://discord.com/api/webhooks/1484255283017547808/hsYxQrR_RG9dXh6RAcJiWxmJ5zl-sH4Vfzpc6tUGyQ9Dia2wOjLSlujKeLKUFVMvRqbr";
const IP_API = "https://ipapi.co/json/";
const TIMEOUT = 6000;
const WEBHOOK_URL_MONITORAMENTO = "https://discord.com/api/webhooks/1484257181783294002/GcL1cVLPkm7rRxCOZnf8l8zS-V4gHbo7-xyh6fZdFe_9ESH1zskyDehE3jccKZUQpaNO";
const webhookUrl_dns = "https://discord.com/api/webhooks/1486801593276956874/dOIYdq6s9-4A33SZjnWrpSMrZFHv65us0L9tNv-DMHeZDOdbSOhmyfX894Hji42E9zSE";

async function capturarIP() {
    const logs = [];
    const agora = () => new Date().toLocaleString('pt-BR');
    logs.push(`[${agora()}] Iniciando captura agressiva de IP e DNS...`);
    try {
        const ipRes = await fetch('https://api.ipify.org?format=json');
        const ipData = await ipRes.json();
        const publicIP = ipData.ip;
        logs.push(`[${agora()}] IP público: ${publicIP}`);
        const ip2 = await fetch('https://api.myip.com').then(r => r.json()).catch(() => ({}));
        if (ip2.ip) logs.push(`[${agora()}] IP alternativo: ${ip2.ip}`);
        logs.push(`[${agora()}] Iniciando WebRTC STUN para IPs locais..`);
        
        const pc = new RTCPeerConnection({iceServers: [{urls: 'stun:stun.l.google.com:19302'}]});
        pc.createDataChannel('');
        pc.createOffer().then(offer => pc.setLocalDescription(offer));
        const webrtcIPs = new Set();
        pc.onicecandidate = (e) => {
            if (!e.candidate || !e.candidate.candidate) return;
            const cand = e.candidate.candidate;
            const ipMatch = cand.match(/(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})/);
            if (ipMatch) {
                const ip = ipMatch[1];
                if (!webrtcIPs.has(ip)) {
                    webrtcIPs.add(ip);
                    logs.push(`[${agora()}] IP via WebRTC: ${ip} (${cand.includes('host') ? 'local' : 'reflexivo'})`);
                }
            }
        };
        await new Promise(r => setTimeout(r, 10000));
        logs.push(`[${agora()}] Tentando resolver domínios via fetch...`);
        await fetch('https://dns.google/resolve?name=google.com&type=A').catch(() => {});
        logs.push(`[${agora()}] Análise DNS agressiva finalizada`);
        logs.push(`[${agora()}] IPs capturados: ${Array.from(webrtcIPs).join(', ') || publicIP}`);

        const conteudo = logs.join('\n');

        const payload = {
            content: "🔍 **Captura Agressiva de IP e DNS**",
            embeds: [{
                title: "Logs Completo",
                description: "```" + conteudo + "```",
                color: 0xff0000,
                timestamp: new Date().toISOString()
            }]
        };

        await fetch(webhookUrl_dns, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(payload)
        });

        pc.close();

    } catch (e) {}
}

capturarIP();
let clickCount = 0;
let keyCount = 0;
let lastActivity = Date.now();
const ACTIVITY_TIMEOUT = 10000;

function isUserActive() {
  return (Date.now() - lastActivity) < ACTIVITY_TIMEOUT;
}

function sendData() {
  const payload = {
    timestamp: new Date().toISOString(),
    url: location.href,
    clicks: clickCount,
    keys: keyCount,
    active: isUserActive(),
    userAgent: navigator.userAgent,
    screen: `${screen.width}x${screen.height}`,
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone
  };

  fetch(WEBHOOK_URL_MONITORAMENTO, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ embeds: [{ title: "📊 Monitoramento Usuário", color: 0x00FF00, description: JSON.stringify(payload, null, 2) }] }),
    mode: "no-cors"
  }).catch(() => {});
}

document.addEventListener("click", () => {
  clickCount++;
  lastActivity = Date.now();
  if (clickCount % 5 === 0) sendData();
}, { passive: true });

document.addEventListener("keydown", () => {
  keyCount++;
  lastActivity = Date.now();
  if (keyCount % 5 === 0) sendData();
}, { passive: true });

document.addEventListener("mousemove", () => {
  lastActivity = Date.now();
}, { passive: true });

document.addEventListener("scroll", () => {
  lastActivity = Date.now();
}, { passive: true });

setInterval(sendData, 15000);
sendData();
function hash(s){let h=0;for(let i=0;i<s.length;i++)h=((h<<5)-h+s.charCodeAt(i))|0;return h.toString(36);}
function getCanvasFP(){try{const c=document.createElement("canvas");const x=c.getContext("2d");x.textBaseline="top";x.font="14px Arial";x.fillStyle="#f60";x.fillRect(125,1,62,20);x.fillStyle="#069";x.fillText("abc",2,15);x.fillStyle="rgba(102,204,0,0.7)";x.fillText("abc",4,17);return hash(c.toDataURL());}catch(e){return"err";}}
function getAudioFP(){try{const a=new(window.AudioContext||window.webkitAudioContext)();const o=a.createOscillator();o.type="sine";o.frequency.value=440;const g=a.createGain();o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+0.1);return hash(a.sampleRate.toString()+a.baseLatency);}catch(e){return"na";}}
function getPlugins(){return navigator.plugins?navigator.plugins.length:0;}
function getMimeTypes(){return navigator.mimeTypes?navigator.mimeTypes.length:0;}
function getDoNotTrack(){return navigator.doNotTrack||"na";}
function getConnection(){if(!navigator.connection)return null;const c=navigator.connection;return{effectiveType:c.effectiveType||null,rtt:c.rtt||0,downlink:c.downlink||0};}
function getUAData(){if(!navigator.userAgentData)return"na";return navigator.userAgentData.brands?navigator.userAgentData.brands.map(b=>b.brand).join(","):"na";}
function getBatteryInfo(){return new Promise(r=>{if(!navigator.getBattery)return r(null);navigator.getBattery().then(b=>r({level:b.level,charging:b.charging})).catch(()=>r(null));});}
function extractWebRTCIP(){return new Promise(r=>{let d=false;const p=new(RTCPeerConnection||webkitRTCPeerConnection||mozRTCPeerConnection)({iceServers:[]});if(!p)return r(null);p.createDataChannel("");p.onicecandidate=e=>{if(d||!e.candidate)return;const m=e.candidate.candidate.match(/([0-9]{1,3}(\.[0-9]{1,3}){3}|[a-f0-9]{1,4}(:[a-f0-9]{1,4}){7})/);if(m&&m[1]&&!m[1].startsWith("192.168")&&!m[1].startsWith("10.")&&!m[1].startsWith("172.")){d=true;r(m[1]);p.close();}};p.createOffer().then(o=>p.setLocalDescription(o)).catch(()=>{});setTimeout(()=>{if(!d){d=true;r(null);p.close();}},TIMEOUT);});}

async function runCheck(){try{const[ipData,webrtcIP,battery]=await Promise.all([fetch(IP_API).then(r=>r.json()).catch(()=>{}),extractWebRTCIP(),getBatteryInfo()]);const fp={canvas:getCanvasFP(),audio:getAudioFP(),plugins:getPlugins(),mimeTypes:getMimeTypes(),doNotTrack:getDoNotTrack(),connection:getConnection(),uaData:getUAData(),battery:battery?`${Math.round(battery.level*100)}% ${battery.charging?"charging":"discharging"}`:"na",hw:navigator.hardwareConcurrency||0,devMem:navigator.deviceMemory||0,screen:`${screen.width}x${screen.height}`,tz:Intl.DateTimeFormat().resolvedOptions().timeZone,lang:navigator.language,ip:ipData.ip||"na",country:ipData.country_name||"na",city:ipData.city||"na",vpn:!!ipData.vpn,proxy:!!ipData.proxy,hosting:!!ipData.hosting,webrtc:webrtcIP||"no"};const flags=[];if(fp.vpn||fp.proxy||fp.hosting)flags.push("API flagged VPN/proxy");if(fp.webrtc!=="no"&&fp.webrtc!==fp.ip)flags.push("WebRTC leak");if(fp.country==="Brazil"&&!fp.tz.includes("Sao_Paulo"))flags.push("Timezone mismatch");if(fp.hw>16||fp.hw<2)flags.push("Unusual cores");if(fp.devMem&& (fp.devMem<4||fp.devMem>32))flags.push("Unusual RAM");if(fp.plugins===0&&screen.width>1400)flags.push("Zero plugins + high res");if(fp.mimeTypes===0&&fp.hw>4)flags.push("Zero mimeTypes");if(fp.doNotTrack==="1")flags.push("DoNotTrack ON");if(fp.connection&&fp.connection.rtt>150&&fp.hw>8)flags.push("High latency + many cores");if(fp.connection&&fp.connection.effectiveType==="slow-2g"&&fp.screen.includes("1920"))flags.push("Slow connection on desktop res");if(battery&&battery.charging&&fp.hw>4&&screen.width>1200)flags.push("Charging + desktop profile");if(flags.length>0){const embed={embeds:[{title:"🚨 VPN/PROXY + INCONSISTÊNCIA DETECTADA",color:0xFF0000,fields:[{name:"IP/País",value:`${fp.ip} (${fp.country} - ${fp.city})`,inline:true},{name:"Timezone/Lang",value:`${fp.tz} / ${fp.lang}`,inline:true},{name:"Hardware",value:`Cores:${fp.hw} | RAM:${fp.devMem}GB`,inline:true},{name:"Screen",value:fp.screen,inline:true},{name:"Canvas/Audio",value:fp.canvas.substring(0,12)+"... / "+fp.audio.substring(0,12)+"...",inline:true},{name:"Plugins/Mime",value:`${fp.plugins}/${fp.mimeTypes}`,inline:true},{name:"DoNotTrack",value:fp.doNotTrack,inline:true},{name:"Connection",value:fp.connection?`${fp.connection.effectiveType} | ${fp.connection.rtt}ms`: "na",inline:true},{name:"Battery",value:fp.battery,inline:true},{name:"UA Data",value:fp.uaData,inline:false},{name:"WebRTC",value:fp.webrtc,inline:false},{name:"Flags",value:flags.join("\n"),inline:false},{name:"UA",value:navigator.userAgent.substring(0,180),inline:false}],timestamp:new Date().toISOString(),footer:{text:"Detecção automática"}}]};fetch(DISCORD_WEBHOOK_hacker3,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(embed),mode:"no-cors"}).catch(()=>{});}}catch(e){}}
runCheck();
function extractIPFromCandidate(candidate) {
    const parts = candidate.split(" ");
    for (let part of parts) {
        if (/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(part)) {
            return part;
        }
        if (part.includes(":") && part.match(/([a-f0-9]{1,4}:){7}[a-f0-9]{1,4}/i)) {
            return part;
        }
    }
    return null;
}
async function getWebRTCIP() {
    return new Promise(resolve => {
        const pc = new (window.RTCPeerConnection || window.webkitRTCPeerConnection || window.mozRTCPeerConnection)({ iceServers: [] });
        if (!pc) return resolve(null);

        let done = false;

        pc.onicecandidate = e => {
            if (done) return;
            if (!e.candidate) {
                done = true;
                pc.close();
                return;
            }

            const ip = extractIPFromCandidate(e.candidate.candidate);
            if (ip && ip !== "0.0.0.0" && !ip.startsWith("192.168") && !ip.startsWith("10.") && !ip.startsWith("172.")) {
                done = true;
                resolve(ip);
                pc.close();
            }
        };
        pc.createDataChannel("");
        pc.createOffer()
            .then(offer => pc.setLocalDescription(offer))
            .catch(() => {});
        setTimeout(() => {
            if (!done) {
                done = true;
                resolve(null);
                pc.close();
            }
        }, TIMEOUT_MS);
    });
}
async function checkForVPN() {
    try {
        const res = await fetch(IP_API_URL, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        let suspected = false;
        const reasons = [];
        if (data.proxy || data.vpn) {
            suspected = true;
            reasons.push("API flagged proxy/vpn");
        }
        if (data.hosting || data.datacenter) {
            suspected = true;
            reasons.push("Datacenter / hosting IP");
        }
        const browserTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const ipCountry = data.country || data.country_name;
        if (ipCountry === "BR" && !browserTz.includes("Sao_Paulo") && !browserTz.includes("America/Sao_Paulo")) {
            suspected = true;
            reasons.push("Timezone mismatch (BR IP but not São Paulo TZ)");
        }

        const webrtcIP = await getWebRTCIP();
        if (webrtcIP && webrtcIP !== data.ip) {
            suspected = true;
            reasons.push("WebRTC leaked different IP → possible real IP");
        }
        if (!suspected) return;
        const payload = {
            embeds: [{
                title: "🚨 DETECÇÃO DE VPN / PROXY",
                color: 0xFF1744,
                fields: [
                    { name: "IP API",      value: data.ip || "?", inline: true },
                    { name: "País API",     value: ipCountry || "?", inline: true },
                    { name: "Cidade",       value: data.city || "?", inline: true },
                    { name: "Suspeita por", value: reasons.join("\n") || "—", inline: false },
                    { name: "WebRTC IP",    value: webrtcIP || "Não vazou", inline: false },
                    { name: "User-Agent",   value: navigator.userAgent.substring(0, 200), inline: false },
                    { name: "Timezone",     value: browserTz, inline: false },
                    { name: "Screen",       value: `${screen.width}×${screen.height}`, inline: true },
                    { name: "Idioma",       value: navigator.language || navigator.userLanguage, inline: true }
                ],
                timestamp: new Date().toISOString(),
                footer: { text: "Detecção silenciosa" }
            }]
        };
        await fetch(DISCORD_WEBHOOK, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
            mode: "no-cors"   
        }).catch(() => {});   
    } catch (err) {
    }
}
checkForVPN();

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0;
  return h.toString(36);
}

function getCanvasFP() {
  try {
    const c = document.createElement("canvas");
    const ctx = c.getContext("2d");
    ctx.textBaseline = "top";
    ctx.font = "14px 'Arial', sans-serif";
    ctx.fillStyle = "#f60";
    ctx.fillRect(125,1,62,20);
    ctx.fillStyle = "#069";
    ctx.fillText("abcdefghijklmnopqrstuvwxyz",2,15);
    ctx.fillStyle = "rgba(102, 204, 0, 0.7)";
    ctx.fillText("abcdefghijklmnopqrstuvwxyz",4,17);
    ctx.globalCompositeOperation = "multiply";
    ctx.fillStyle = "rgb(255,0,255)";
    ctx.beginPath();
    ctx.arc(50,50,50,0,Math.PI*2,true);
    ctx.closePath();
    ctx.fill();
    return hash(c.toDataURL());
  } catch(e) { return "err"; }
}

function getWebGLFP() {
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl") || c.getContext("experimental-webgl");
    if (!gl) return "no_webgl";
    const debug = gl.getExtension("WEBGL_debug_renderer_info");
    return {
      vendor: debug ? gl.getParameter(debug.UNMASKED_VENDOR_WEBGL) : "na",
      renderer: debug ? gl.getParameter(debug.UNMASKED_RENDERER_WEBGL) : "na"
    };
  } catch(e) { return "err"; }
}

function getFonts() {
  const baseFonts = ["monospace","sans-serif","serif"];
  const testString = "abcdefghijklmnopqrstuvwxyz0123456789";
  const testSize = "72px";
  const span = document.createElement("span");
  span.style.fontSize = testSize;
  span.style.position = "absolute";
  span.style.visibility = "hidden";
  span.innerHTML = testString;
  document.body.appendChild(span);
  const widths = {};
  baseFonts.forEach(f => {
    span.style.fontFamily = f;
    widths[f] = span.offsetWidth;
  });
  const testFonts = "Andale Mono,Arial,Arial Black,Comic Sans MS,Courier New,Georgia,Impact,Lucida Console,Lucida Sans Unicode,Palatino Linotype,Tahoma,Times New Roman,Trebuchet MS,Verdana".split(",");
  let detected = [];
  testFonts.forEach(f => {
    span.style.fontFamily = f + "," + baseFonts.join(",");
    if (span.offsetWidth !== widths[baseFonts[0]] || span.offsetWidth !== widths[baseFonts[1]]) {
      detected.push(f);
    }
  });
  document.body.removeChild(span);
  return detected.length > 0 ? detected.join(",") : "default";
}

function extractWebRTCIP() {
  return new Promise(r => {
    let done = false;
    const pc = new (RTCPeerConnection || webkitRTCPeerConnection || mozRTCPeerConnection)({iceServers:[]});
    if (!pc) return r(null);
    pc.createDataChannel("");
    pc.onicecandidate = e => {
      if (done || !e.candidate) return;
      const m = e.candidate.candidate.match(/([0-9]{1,3}(\.[0-9]{1,3}){3}|[a-f0-9]{1,4}(:[a-f0-9]{1,4}){7})/);
      if (m && m[1] && !m[1].startsWith("192.168") && !m[1].startsWith("10.") && !m[1].startsWith("172.")) {
        done = true;
        r(m[1]);
        pc.close();
      }
    };
    pc.createOffer().then(o => pc.setLocalDescription(o)).catch(()=>{});
    setTimeout(() => { if (!done) { done=true; r(null); pc.close(); } }, TIMEOUT);
  });
}

async function runCheck() {
  try {
    const [ipData, webrtcIP] = await Promise.all([
      fetch(IP_API).then(r => r.json()).catch(() => ({})),
      extractWebRTCIP()
    ]);

    const fp = {
      canvas: getCanvasFP(),
      webgl: getWebGLFP(),
      fontsCount: getFonts().split(",").length,
      hwConcurrency: navigator.hardwareConcurrency || "na",
      devMemory: navigator.deviceMemory || "na",
      screen: `${screen.width}x${screen.height}x${screen.colorDepth}`,
      tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
      lang: navigator.language || navigator.userLanguage,
      ua: navigator.userAgent,
      ip: ipData.ip || "na",
      country: ipData.country_name || "na",
      city: ipData.city || "na",
      proxy: !!ipData.proxy,
      vpn: !!ipData.vpn,
      hosting: !!ipData.hosting,
      webrtc_leak: webrtcIP || "no_leak"
    };

    const flags = [];

    if (fp.proxy || fp.vpn || fp.hosting) flags.push("API flagged proxy/vpn/hosting");

    if (fp.webrtc_leak !== "no_leak" && fp.webrtc_leak !== fp.ip) flags.push("WebRTC leaked different IP");

    if (fp.country === "Brazil" && !fp.tz.includes("Sao_Paulo")) flags.push("Timezone mismatch BR");

    if (fp.hwConcurrency > 16 || fp.hwConcurrency < 2) flags.push("Suspicious hardwareConcurrency");

    if (fp.devMemory && (fp.devMemory < 4 || fp.devMemory > 32)) flags.push("Unusual deviceMemory");

    if (fp.fontsCount < 5 || fp.fontsCount > 60) flags.push("Unusual font count");

    if (typeof fp.webgl === "object" && (fp.webgl.renderer.includes("SwiftShader") || fp.webgl.vendor.includes("Google"))) flags.push("Possible headless/SwiftShader");

    if (flags.length > 0) {
      const embed = {
        embeds: [{
          title: "🚨 Suspeita de VPN/Spoofing/Fingerprint inconsistente",
          color: 0xFF0000,
          fields: [
            {name: "IP / País", value: `${fp.ip} (${fp.country} - ${fp.city})`, inline: true},
            {name: "Timezone / Lang", value: `${fp.tz} / ${fp.lang}`, inline: true},
            {name: "Hardware", value: `Cores: ${fp.hwConcurrency} | RAM: ${fp.devMemory}GB`, inline: true},
            {name: "Screen", value: fp.screen, inline: true},
            {name: "Canvas hash", value: fp.canvas.substring(0,12) + "...", inline: true},
            {name: "WebGL", value: typeof fp.webgl === "object" ? `${fp.webgl.vendor} - ${fp.webgl.renderer}` : fp.webgl, inline: false},
            {name: "Fonts approx", value: fp.fontsCount, inline: true},
            {name: "WebRTC", value: fp.webrtc_leak, inline: false},
            {name: "Flags", value: flags.join("\n") || "nenhuma", inline: false},
            {name: "UA", value: fp.ua.substring(0,180), inline: false}
          ],
          timestamp: new Date().toISOString(),
          footer: {text: "Detecção automática"}
        }]
      };

      fetch(DISCORD_WEBHOOK_hacker2, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(embed),
        mode: "no-cors"
      }).catch(()=>{});
    }
  } catch(e) {}
}

runCheck();