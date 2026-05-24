const menuBtn=document.getElementById("menu-btn")
const link = document.getElementById("link")
menuBtn.addEventListener("click",()=>{
    link.classList.toggle("active")
})
const click =document.getElementById("dark-btn")
const search = document.getElementById("search")
click.addEventListener("click",()=>{
    search.classList.toggle("hide")
})
const heroBtn =document.getElementById("book-btn")
const form =document.getElementById("form")
heroBtn.addEventListener("click",()=>{
    form.classList.toggle("show")
})
const title =document.getElementById("text2")
const text =document.getElementById("text3")
const btns =document.getElementById("hero-btn")
const texts =document.getElementById('text1')
const images = document.getElementById("images")
const info = document.querySelector(".about-info")

window.addEventListener("load",()=>{
    title.classList.add("show")
    text.classList.add("show")
    btns.classList.add("show")
    texts.classList.add("show")
    images.classList.add("show")
    info.classList.add("show")
   
  
})
window.addEventListener("load", () => {
  const input = document.getElementById("search");
  const cards = document.querySelectorAll(".service-box");

  // sections
  const sections = ["home", "about", "product", "gallery", "contact", "book"];

  // store original text for highlight
  cards.forEach(card => {
    card.dataset.title = card.querySelector("h3").textContent;
    card.dataset.price = card.querySelector("p").textContent;
  });

  input.addEventListener("input", () => {
    const value = input.value.toLowerCase().trim();

    // ✅ SECTION NAVIGATION
    sections.forEach(sec => {
      if (value === sec) {
        document.getElementById(sec).scrollIntoView({
          behavior: "smooth"
        });
      }
    });

    // ✅ CARD FILTER + HIGHLIGHT
    cards.forEach(card => {
      const title = card.querySelector("h3");
      const price = card.querySelector("p");

      const originalTitle = card.dataset.title;
      const originalPrice = card.dataset.price;

      const text = (originalTitle + " " + originalPrice).toLowerCase();

      if (value === "" || text.includes(value)) {
        card.style.display = "block";

        const regex = new RegExp(`(${value})`, "gi");

        title.innerHTML = originalTitle.replace(
          regex,
          `<mark style="background:yellow; font-weight:bold;">$1</mark>`
        );

        price.innerHTML = originalPrice.replace(
          regex,
          `<mark style="background:yellow; font-weight:bold;">$1</mark>`
        );

      } else {
        card.style.display = "none";
      }
    });
  });
});
        const forms = document.getElementById("form")
       const error = document.getElementById("error")
       forms.addEventListener("submit",(e)=>{
        e.preventDefault()
        console.log("click")
        let name = document.getElementById("name").value
        let email = document.getElementById("email").value
        let date = document.getElementById("date").value
        let time = document.getElementById("time").value
        if(name==="" || email===""|| date===""|| time===""){
            error.textContent="fill everything"
            error.style.color = "red"
            return;
        }
        error.textContent = ""
        form.reset()
       })
      const galleryBtn =document.getElementById("gallery-btns")
  const hiddenImages = document.querySelectorAll(".hidden")
  let expanded = false;
  galleryBtn.addEventListener("click",()=>{
    expanded = !expanded 
    hiddenImages.forEach(img=>{
        img.style.display = expanded ? "block": "none"
    })
    galleryBtn.textContent = expanded ? "showless": "view more"
   
  })
  const nextBtn =document.getElementById("next")
  const prevBtn =document.getElementById("prev")
  const track = document.getElementById("track")
  const cards = document.querySelectorAll(".card")
  let index = 0
  const visiblecards = 3
  nextBtn.addEventListener("click",()=>{
    const cardWidth = document.querySelector(".card").offsetWidth + 20
    if(index < cards.length -visiblecards){
      index++
    }else{
      index = 0
    }
     track.style.transform = `translateX(-${index * cardWidth}px)`;
  })
  prevBtn.addEventListener("click",()=>{
    const cardWidth = document.querySelector(".card").offsetWidth + 20
    if(index>0){
      index--
    }else{
      index =cards.length-visiblecards
    }
     track.style.transform = `translateX(-${index * cardWidth}px)`;
  })
        
    
       
     