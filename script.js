const menuToggle=document.querySelector(".menu-toggle");
const navLinks=document.querySelector(".nav-links");
console.log(menuToggle);
console.log(navLinks);
menuToggle.addEventListener("click",()=>{
    navLinks.classList.toggle("active");
})
const form=document.getElementById("contactForm");
form.addEventListener("submit", async function(e){
    e.preventDefault();
    const data={
        name: form[0].value,
        email: form[1].value,
        message: form[2].value
    };
    const res=await fetch("http://localhost:3000/contact",{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });
    if(res.ok){
        console.log("Form Submitted");
        alert("Message Sent!");
        form.reset();
    }

});