const o = document.querySelectorAll(".dem-nguoc span");

function dem(){
  const het = new Date();
  het.setHours(24,0,0,0);
  const giay = Math.floor((het - new Date()) / 1000);
  const h = Math.floor(giay/3600);
  const p = Math.floor((giay%3600)/60);
  const s = giay % 60;
  o[0].textContent = String(h).padStart(2, "0");
  o[1].textContent = String(p).padStart(2, "0");
  o[2].textContent = String(s).padStart(2, "0");
}

dem();
setInterval(dem, 1000);
