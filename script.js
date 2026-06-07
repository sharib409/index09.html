function show(id){
document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
document.getElementById(id).classList.add('active');
}
function startStory(){
show('story');
const chars=['🐻','🐱','🌹'];
const texts=[
'🐻 Teddy: Harshu ke liye cake lekar aaya hoon! 🎂',
'🐱 Cat: Dher saari wishes lekar aayi hoon! ❤️',
'🌹 Ye flower duniya ki sabse special girl ke liye!'
];
let i=0;
const t=setInterval(()=>{
i++;
if(i<3){
document.getElementById('character').textContent=chars[i];
document.getElementById('sceneText').textContent=texts[i];
}else{
clearInterval(t);
show('countdown');
let c=10;
const ct=setInterval(()=>{
document.getElementById('count').textContent=c;
c--;
if(c<0){clearInterval(ct);show('final');}
},1000);
}
},3000);
}
