const hop = document.createElement("p");
hop.className = "thong-bao";
hop.setAttribute("role", "status");
document.body.append(hop);

let hen;

document.addEventListener("submit", function(e){
  const form = e.target;
  if(!form.dataset.thongBao) return;

  e.preventDefault();
  hop.textContent = form.dataset.thongBao;
  hop.classList.add("hien");
  if(!form.hasAttribute("data-giu")) form.reset();

  clearTimeout(hen);
  hen = setTimeout(function(){
    hop.classList.remove("hien");
  }, 4000);
});
