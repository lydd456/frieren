const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        const animationClass = entry.target.dataset.animation;

        if (entry.isIntersecting) {
            entry.target.classList.add(animationClass);
        } else {
            entry.target.classList.remove(animationClass);
        }
    });
}, {});

document.querySelectorAll('.floatHidden').forEach((el) => observer.observe(el));

const file = document.querySelector('.intro-explanation-title')
const text = document.querySelector('.intro-explanation-text')

file.addEventListener('click',()=>{
    text.classList.toggle('introActive');
})

function showSection(){
    const searchInput = document.querySelector('.search-box').value.trim().toLowerCase();

    // left (key) is what user see (option datalist), right (value) is the section id
    const sectionMap = {
        "introduction" : "intro",
        "hero party" : "hero",
        "frieren's party" : "current",
        "teachers" : "teachers"
    };

    // whatever the user searched on searchInput is the key, we find the corresponding value in the object (a.k.a dictionary in python)
    const targetId = sectionMap[searchInput];

    if (targetId){
        document.querySelectorAll('.content').forEach(section => {
            section.classList.add('sectionHidden');
        });

        document.getElementById(targetId).classList.remove('sectionHidden');

        const searchBox = document.querySelector('.search-box')
        searchBox.value = ''; //resets search box after entered
        searchBox.blur(); //makes the cursor not blinking

    } else{
        alert('Section not found! Please select from the list.');
    }
}

// to enable search when entered
// keypress tells the search box to listen for any key being pressed
// when the key is pressed, run the e function and pass all the event information into a variable named e
// e.key checks if the key that is pressed to trigger e is 'Enter', without it, the function would run if any key is pressed
document.querySelector('.search-box').addEventListener('keypress',function(e){
    if(e.key === 'Enter'){
        showSection();
    }
});

const heroIntro = document.querySelector('.hero-intro');
const heroProfile = document.querySelector('.hero-profile');
const heroFrieren = document.querySelector('.hero-frieren');
const heroFrierenText = document.querySelector('.hero-frieren-text');

const heroImages = document.querySelectorAll('.hero-profile img');

// check every hero images
heroImages.forEach((images)=>{
    // checks which every hero images is clicked
    images.addEventListener('click',()=>{
        // resets class, set every images to blur
        heroImages.forEach(img => {
            img.classList.remove('heroImageSpot');
            img.classList.add('heroImageBlur');
        });
        // sets spot class to the clicked image
        images.classList.add('heroImageSpot');
        images.classList.remove('heroImageBlur');
        // resets class, set every texts to hidden
        document.querySelectorAll('.hero-text').forEach(text => {
            text.classList.add('heroHidden');
        })
        // get the id of image clicked
        const id = images.id;
        // show the corresponding images text to the image clicked
        document.querySelector(`.hero-${id}-text`).classList.remove('heroHidden');
        document.querySelector(`.hero-${id}-text`).classList.add('heroTextActive');
    })
})
