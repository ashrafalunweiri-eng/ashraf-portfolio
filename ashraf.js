document.addEventListener("DOMContentLoaded", () => {

const elements = document.querySelectorAll(
"nav, .Home img, .Home p, .About > p, .Aboutconweb, .Aboutconui, .web-project > div, .ui-design > div, .Contact form, .Contact a"
);

const style = document.createElement("style");

style.innerHTML = `
.scroll-hidden{
opacity:0;
transition: transform .4s ease-out, opacity .4s ease-out;
will-change: transform, opacity;
}

.from-bottom{
transform: translateY(30px);
}

.from-left{
transform: translateX(-40px);
}

.from-right{
transform: translateX(40px);
}

.scroll-show{
opacity:1;
transform: translate(0,0);
}
`;

document.head.appendChild(style);

elements.forEach((el,i)=>{

el.classList.add("scroll-hidden");

if(i % 3 === 0){
el.classList.add("from-left");
}
else if(i % 3 === 1){
el.classList.add("from-right");
}
else{
el.classList.add("from-bottom");
}

});

const observer = new IntersectionObserver((entries)=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("scroll-show");
observer.unobserve(entry.target);
}
});
},{
threshold:0.1
});

elements.forEach(el=>{
observer.observe(el);
});


/* ارسال الفورم */

emailjs.init("Jf_QXSDyMUEB4phTF");

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(event){

event.preventDefault();

const message = document.getElementById("message").value.trim();
const email = document.getElementById("email").value.trim();

if(!message || !email){
alert("Please fill all fields");
return;
}

emailjs.send("service_n4ze3g7","template_ru882qs",{
message: message,
email: email
})
.then(function(){

alert("Message sent successfully");

form.reset();

})
.catch(function(error){

console.log(error);

alert("Error sending message");

});

});

});