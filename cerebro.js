// ORBE Cerebro Offline v1 - Prepa y Universidad
window.ORBE_CEREBRO=function(p){
 const t=p.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 const nums=(t.match(/-?\d+(\.\d+)?/g)||[]).map(Number);
 const r=n=>Math.round(n*10000)/10000;
 if(/^(hola|buenas|hey|que onda)/.test(t))return "Hola, soy ORBE. Puedo resolver mates, física, química y más, incluso sin internet. ¿Qué ejercicio traes?";
 if(t.includes("que hora"))return "Son las "+new Date().toLocaleTimeString("es-MX");
 if(t.includes("que dia")||t.includes("fecha"))return "Hoy es "+new Date().toLocaleDateString("es-MX",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
 if(t.includes("chiste"))return "¿Por qué el libro de mates estaba triste? Porque tenía demasiados problemas 😅";
 // Derivada de polinomio: derivada de 3x^2+2x+5
 if(t.includes("derivada")){
   let m=t.match(/(-?\d*\.?\d*)\s*x\^?(\d+)?/g); if(!m)return "Escríbela así: derivada de 3x^2+2x+5";
   let out=[]; m.forEach(s=>{let a=s.match(/(-?\d*\.?\d*)\s*x\^?(\d+)?/);let c=a[1]===""||a[1]==="-"? (a[1]==="-"?-1:1):+a[1];let e=a[2]?+a[2]:1;let nc=c*e;out.push(e-1===0?""+nc:nc+"x"+(e-1>1?"^"+(e-1):""))});
   return "Derivada paso a paso: bajas el exponente y restas 1.\nResultado: "+out.join(" + ").replace(/\+ -/g,"- ");
 }
 if(t.includes("integral")){
   let m=t.match(/(-?\d*\.?\d*)\s*x\^?(\d+)?/); if(!m)return "Escríbela así: integral de 3x^2";
   let c=m[1]===""?1:+m[1],e=m[2]?+m[2]:1;return "Integral: subes el exponente y divides.\nResultado: "+r(c/(e+1))+"x^"+(e+1)+" + C";
 }
 // Cuadrática ax^2+bx+c=0
 if(t.includes("x^2")||t.includes("cuadratica")){
   let a=
