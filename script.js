const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Message sent successfully!");
  this.reset();
});


const modal = document.getElementById("projectModal");
const modalImage = document.getElementById("modalImage");
const visitProject = document.getElementById("visitProject");
const closeModal = document.querySelector(".close-modal");

document.querySelectorAll(".view-project").forEach(button => {

  button.addEventListener("click", function(){

    const image = this.getAttribute("data-image");
    const link = this.getAttribute("data-link");

    modalImage.src = image;
    visitProject.href = link;

    modal.style.display = "flex";

  });

});

closeModal.onclick = () => {
  modal.style.display = "none";
}

window.onclick = (e)=>{
  if(e.target === modal){
    modal.style.display = "none";
  }
}


document.querySelectorAll('.faq-question').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const item = btn.parentElement;

    // toggle current
    item.classList.toggle('active');

    // close others
    document.querySelectorAll('.faq-item').forEach(other=>{
      if(other !== item) other.classList.remove('active');
    });
  });
});

