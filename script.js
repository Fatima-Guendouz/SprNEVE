const countdownDate = new Date("oct17,2025 00:00:00") .getTime();
const timer = document.getElementById("timer");

const x = setInterval function() {
    const now= new Date().getTime();
const distance = countdownDate - now;

if(distance < 0) {
    clearInterval(x);
    timer.innerHTML="We are live!";
}
} 