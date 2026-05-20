$(document).ready(function(){
    $("#search").on("keyup", function(){
        const value = $(this).val().toLowerCase();

        $(".card").filter(function(){
            $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
        });
    });

    $(".newsletter-form").on("submit", function(event){
        event.preventDefault();
        alert("Thanks for subscribing! We'll keep you updated.");
        this.reset();
    });
});

$(".menu-toggle").click(function(){
    $(".nav-links").toggleClass("active");
});

if(localStorage.getItem("visits") == null){
    localStorage.setItem("visits", 1);
}else{
    let visits = parseInt(localStorage.getItem("visits"));
    localStorage.setItem("visits", visits + 1);
}

document.getElementById("counter").innerText = localStorage.getItem("visits");

window.addEventListener("scroll", function(){
    const navbar = document.querySelector('.navbar');
    if(navbar){
        navbar.classList.toggle('scrolled', window.scrollY > 20);
    }
});

const stats = document.querySelectorAll('.stats-number');
let statsAnimated = false;

const animateStats = () => {
    stats.forEach(stat => {
        const text = stat.textContent;
        const isPercent = text.includes('%');
        const target = parseInt(text.replace('%', ''), 10) || 0;
        let count = 0;
        const increment = Math.max(1, Math.floor(target / 60));

        const timer = setInterval(() => {
            count += increment;
            if(count >= target){
                stat.textContent = isPercent ? `${target}%` : target;
                clearInterval(timer);
                return;
            }
            stat.textContent = isPercent ? `${count}%` : count;
        }, 20);
    });
};

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting && !statsAnimated){
            animateStats();
            statsAnimated = true;
        }
    });
}, {threshold: 0.4});

const heroStats = document.querySelector('.hero-stats');
if(heroStats){
    observer.observe(heroStats);
}

function validateForm(){
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let captcha = document.getElementById("captcha").value;

    if(name === "" || email === "" || password === ""){
        alert("Please fill all fields!");
        return false;
    }

    if(password.length < 6){
        alert("Password must be at least 6 characters!");
        return false;
    }

    if(captcha != "7"){
        alert("CAPTCHA incorrect!");
        return false;
    }

    alert("Registration successful!");
    return true;
}

function validateBooking(){
    let name = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let sport = document.getElementById("sport").value;
    let date = document.getElementById("date").value;
    let captcha = document.getElementById("captcha").value;

    if(name === "" || email === "" || sport === "" || date === ""){
        alert("Please fill all required fields!");
        return false;
    }

    if(captcha != "7"){
        alert("CAPTCHA incorrect!");
        return false;
    }

    alert("Booking submitted successfully!");
    return true;
}
