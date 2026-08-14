// ============================================
// Smooth Scroll
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// ============================================
// Animation on Scroll
// ============================================

const elements = document.querySelectorAll(".card, .project");

const cardObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

elements.forEach(el=>{

    el.classList.add("hidden");

    cardObserver.observe(el);

});

// ============================================
// Skills Animation
// ============================================

const htmlBar = document.querySelector(".fill.html");
const cssBar = document.querySelector(".fill.css");
const phpBar = document.querySelector(".fill.php");

let animated = false;

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting && !animated) {

            animated = true;

            htmlBar.style.width = "95%";
            cssBar.style.width = "90%";
            phpBar.style.width = "80%";

            animateNumber(htmlBar, 95);
            animateNumber(cssBar, 90);
            animateNumber(phpBar, 80);

        }

    });

}, {
    threshold: 0.4
});

observer.observe(document.querySelector(".skills"));

function animateNumber(element, max){

    let value = 0;

    const timer = setInterval(() => {

        value++;

        element.textContent = value + "%";

        if(value >= max){

            clearInterval(timer);

        }

    },20);

}
// ============================================
// Hover Projects
// ============================================

document.querySelectorAll(".project").forEach(project=>{

    project.addEventListener("mouseenter",()=>{

        project.style.transform="translateY(-10px)";

    });

    project.addEventListener("mouseleave",()=>{

        project.style.transform="translateY(0)";

    });

});

// ============================================
// Social Hover
// ============================================

document.querySelectorAll(".social i").forEach(icon=>{

    icon.addEventListener("mouseenter",()=>{

        icon.style.transform="translateY(-6px)";

    });

    icon.addEventListener("mouseleave",()=>{

        icon.style.transform="translateY(0)";

    });

});

// ============================================
// Button Up
// ============================================

const topBtn = document.createElement("button");

topBtn.innerHTML="↑";

topBtn.className="top-btn";

document.body.appendChild(topBtn);

topBtn.style.cssText=`

position:fixed;
right:25px;
bottom:25px;
width:55px;
height:55px;
border:none;
border-radius:50%;
background:#8b1019;
color:#fff;
font-size:22px;
cursor:pointer;
display:none;
box-shadow:0 12px 30px rgba(0,0,0,.25);
transition:.3s;
z-index:999;

`;

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ============================================
// Fade Animation
// ============================================

const style = document.createElement("style");

style.innerHTML=`

.hidden{

opacity:0;

transform:translateY(50px);

transition:all .8s ease;

}

.show{

opacity:1;

transform:translateY(0);

}

`;

document.head.appendChild(style);

// ============================================

console.log("Portfolio Loaded Successfully");
