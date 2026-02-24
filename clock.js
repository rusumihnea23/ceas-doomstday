conversion=10000000

function getDays(dataPrimita){

let diff=dataPrimita.getTime()- new Date().getTime();
let mockDate=new Date(diff)
let days=(mockDate.getTime()/conversion*2.77777778/24)
let hours= (days-(Math.floor(days)))*24
let minutes= (hours-Math.floor(hours))*60
return [Math.floor(days),Math.floor(hours),Math.floor(minutes)]
}


text=document.getElementById("ExamenLicenta")
text.textContent=` ${getDays(new Date(2026,6,10))[0]}  zile , ${getDays(new Date(2026,6,10))[1]} ore , ${getDays(new Date(2026,6,10))[2]} minute pana la Sustinerea Examenului de Licenta`

text2=document.getElementById("InsciereLicenta")
text2.textContent=` ${getDays(new Date(2026,6,3))[0]}  zile , ${getDays(new Date(2026,6,3))[1]} ore , ${getDays(new Date(2026,6,3))[2]} minute pana Inscierea examen Licenta`
text3=document.getElementById("VerificareAntiplagiat")
text3.textContent=` ${getDays(new Date(2026,5,15))[0]}  zile , ${getDays(new Date(2026,5,15))[1]} ore , ${getDays(new Date(2026,5,15))[2]} minute pana  la Verificarea Antiplagiat `