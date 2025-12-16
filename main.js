// Typewriter
const typewriterTexts = ["Team Collaboration", "AI Powered Tools", "Remote Work Excellence"];
let i = 0, j = 0;
let currentText = '';
let isDeleting = false;
function typewriter() {
    const el = document.getElementById('typewriter');
    if (!el) return;
    if (!isDeleting && j <= typewriterTexts[i].length) {
        currentText = typewriterTexts[i].substring(0,j++);
        el.textContent = currentText;
    } else if (isDeleting && j >= 0) {
        currentText = typewriterTexts[i].substring(0,j--);
        el.textContent = currentText;
    }
    if (j === typewriterTexts[i].length) { isDeleting = true; setTimeout(typewriter, 1000); return; }
    if (isDeleting && j === 0) { isDeleting = false; i = (i+1)%typewriterTexts.length; }
    setTimeout(typewriter, isDeleting ? 50 : 150);
}
typewriter();

// Hero image slider
let slides = document.querySelectorAll('#home img');
let currentSlide = 0;
setInterval(() => {
    slides[currentSlide].classList.remove('opacity-100'); slides[currentSlide].classList.add('opacity-0');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.remove('opacity-0'); slides[currentSlide].classList.add('opacity-100');
}, 5000);

// Dark mode toggle
$('#toggle-dark').click(()=>{$('body').toggleClass('dark');});

// Language switch
$('#lang-switch').change(function(){
    const lang=$(this).val();
    $('[data-lang-en],[data-lang-kin]').each(function(){
        $(this).text($(this).data('lang-'+lang));
    });
});

// Contact form animation
$('#contactForm').submit(function(e){
    e.preventDefault();
    $('#formMessage').fadeIn().delay(2000).fadeOut();
    $(this).trigger('reset');
});



/* ================= DARK MODE ================= */
const toggleDarkBtn = document.getElementById("toggle-dark");
const body = document.body;
const icon = toggleDarkBtn.querySelector("i");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  icon.classList.replace("fa-moon", "fa-sun");
}

toggleDarkBtn.addEventListener("click", () => {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    icon.classList.replace("fa-moon", "fa-sun");
  } else {
    localStorage.setItem("theme", "light");
    icon.classList.replace("fa-sun", "fa-moon");
  }
});


