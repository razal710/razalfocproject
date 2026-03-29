function toggleDarkMode(){
document.body.classList.toggle('dark');
}

function checkAnswer(ans){
document.getElementById('result').innerText = (ans==='10')?'Correct!':'Wrong!';
}

function validateForm(){
let n=document.getElementById('name').value;
let e=document.getElementById('email').value;
if(n===''||e===''){
document.getElementById('msg').innerText='Fill all fields';
return false;
}
return true;
}