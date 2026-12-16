// Overlay décoratif + mode démo local. Les vrais événements cadeaux sont à relier dans TikFinity.
let energy=0, demoTimer;
const score=document.getElementById('score'), liquid=document.getElementById('liquid'), next=document.getElementById('next'), toast=document.getElementById('toast');
function addEnergy(n=1,label="LA MACHINE CHAUFFE !"){
 energy=Math.min(100,energy+n); score.textContent=energy; liquid.style.height=energy+'%';
 next.textContent=energy>=100?"EXPÉRIENCE DÉBLOQUÉE !":`DANS ${100-energy} POINTS`;
 if(label) showToast(label);
 if(energy>=100){setTimeout(()=>{showToast("💥 EXPÉRIENCE DÉBLOQUÉE !");energy=0;score.textContent=0;liquid.style.height='0%';next.textContent="DANS 100 POINTS"},1700)}
}
function showToast(t){toast.textContent=t;toast.classList.add('show');clearTimeout(demoTimer);demoTimer=setTimeout(()=>toast.classList.remove('show'),1900)}
// Démo facultative : ajouter ?demo=1 à l'URL de la source navigateur pour tester visuellement.
if(new URLSearchParams(location.search).has('demo')){setInterval(()=>addEnergy(1,"🌹 ROSE DE DÉMONSTRATION !"),1200)}
