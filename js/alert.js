let visitCount = parseInt(localStorage.getItem('paginaVisitCount')) || 0;
        visitCount++;
        localStorage.setItem('paginaVisitCount', visitCount);
if (visitCount >= 5) {
            const mensagemFalada = `ATENÇÃO! Atividade suspeita detectada. 
            O mesmo navegador acessou esta página 5 vezes. 
            URL: ${window.location.href}`;
            const utterance = new SpeechSynthesisUtterance(mensagemFalada);
            utterance.lang = 'pt-BR';         
            utterance.volume = 1;
            utterance.rate = 0.9;
            utterance.pitch = 1;
            window.speechSynthesis.speak(utterance);
            async function mostrarAlerta() {
                try {
                    const ipResponse = await fetch('https://api.ipify.org?format=json');
                    const ipData = await ipResponse.json();
                    const ip = ipData.ip;
                    const url = window.location.href;
                    const textoAlerta = `
                        🚨 ATIVIDADE SUSPEITA DETECTADA
                        O mesmo navegador acessou esta página 5 vezes.  
                        URL: ${url}
                        IP: ${ip}
                        Total de acessos: ${visitCount}
                    `;
                    const alertaDiv = document.createElement('div');
                    alertaDiv.style.cssText = `
                        position: fixed; top: 20px; left: 20px; 
                        background: #ff0000; color: white; padding: 20px; 
                        border-radius: 10px; font-size: 18px; z-index: 9999;
                        box-shadow: 0 0 20px red;
                    `;
                    alertaDiv.innerHTML = textoAlerta.replace(/\n/g, '<br>');
                    document.body.appendChild(alertaDiv);
                    console.log(textoAlerta);
                    const webhookURL = "https://discord.com/api/webhooks/1483888314376261742/0ZTUCECf3eVWknXeXzAO6sJet4OtrPs61u_mq8LaYQl4K1B8jXH-nePFIgdAtZtQEvNP"; 
                    const payload = {
                        username: "Detector de Suspeitos",
                        content: "🚨 **ATIVIDADE SUSPEITA DETECTADA**",
                        embeds: [{
                            title: "Acesso repetido 5x",
                            description: `O mesmo navegador acessou a página **5 vezes** ou mais.`,
                            color: 0xFF0000,
                            fields: [
                                { name: "URL", value: url, inline: false },
                                { name: "IP do visitante", value: ip, inline: true },
                                { name: "Total de acessos", value: visitCount.toString(), inline: true },
                                { name: "Data/Hora", value: new Date().toLocaleString('pt-BR'), inline: false }
                            ]
                        }]
                    };

                    fetch(webhookURL, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(payload)
                    })
                    .then(() => console.log("✅ Alerta enviado para o webhook com sucesso!"))
                    .catch(err => console.error("Erro ao enviar webhook:", err));

                } catch (error) {
                    console.error("Erro ao pegar IP ou enviar alerta:", error);
                }
            }

            mostrarAlerta();
        }
document.addEventListener("contextmenu", function(e){
    e.preventDefault();
});

document.onkeydown = function(e) {

if (e.keyCode == 123) {
    return false;
}
if (e.ctrlKey && e.shiftKey && e.keyCode == 73) {
    return false;
}
if (e.ctrlKey && e.shiftKey && e.keyCode == 74) {
    return false;
}
if (e.ctrlKey && e.keyCode == 85) {
    return false;
}
if (e.ctrlKey && e.shiftKey && e.keyCode == 67) {
    return false;
}
if (e.keyCode == 122) {
    return false;
}

};
setInterval(function(){
    var widthThreshold = window.outerWidth - window.innerWidth > 160;
    var heightThreshold = window.outerHeight - window.innerHeight > 160;
    if(widthThreshold || heightThreshold){
        alert("Acesso negado!!!!")
};
},1000)
(function(){

function fecharPagina(){
window.location.href="about:blank";
window.close();
document.body.innerHTML="";
}

setInterval(function(){

if(window.outerWidth - window.innerWidth > 160 || 
   window.outerHeight - window.innerHeight > 160){

fecharPagina();

}

},500);

document.addEventListener("keydown",function(e){

if(e.keyCode==123){
fecharPagina();
}

if(e.ctrlKey && e.shiftKey && e.keyCode==73){
fecharPagina();
}

if(e.ctrlKey && e.shiftKey && e.keyCode==74){
fecharPagina();
}

if(e.ctrlKey && e.keyCode==85){
fecharPagina();
}

});

document.addEventListener("contextmenu",function(e){
e.preventDefault();
});

})();

const serve_segurity = "https://discord.com/api/webhooks/1483888314376261742/0ZTUCECf3eVWknXeXzAO6sJet4OtrPs61u_mq8LaYQl4K1B8jXH-nePFIgdAtZtQEvNP"

async function x7z9q() {
  const res = await fetch('https://api.ipify.org?format=json');
  return (await res.json()).ip;
}
async function k3mP8w(ip) {
  const res = await fetch(`http://checkip.dns.he.net/?ip=${ip}`);
  const text = await res.text();
  const isProxy = text.includes('Proxy');
  const isVPN = text.includes('VPN');
  return isProxy || isVPN;
}
async function qW2rT5() {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  ctx.textBaseline = 'top';
  ctx.font = '14px Arial';
  ctx.fillText('Fingerprint test', 2, 2);
  const canvasHash = btoa(canvas.toDataURL());
  return {
    userAgent: navigator.userAgent,
    language: navigator.language,
    platform: navigator.platform,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    cookiesEnabled: navigator.cookieEnabled,
    doNotTrack: navigator.doNotTrack,
    canvas: canvasHash,
    screen: `${screen.width}x${screen.height}x${screen.colorDepth}`,
    webgl: (() => {
      const gl = canvas.getContext('webgl');
      return gl ? gl.getParameter(gl.RENDERER) : 'not supported';
    })()
  };
}
async function v9nL4x(data) {
  await fetch(serve_segurity, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  });
}
async function bF6hY1() {
  const ip = await x7z9q();
  const isVPNProxy = await k3mP8w(ip);
  if (isVPNProxy) {
    console.log("")
  } 
  const fingerprint = await qW2rT5();
  const trackingData = {
    timestamp: new Date().toISOString(),
    ip: ip,
    isVPNProxy: isVPNProxy,
    ...fingerprint
  };
  await v9nL4x(trackingData);
}
bF6hY1();