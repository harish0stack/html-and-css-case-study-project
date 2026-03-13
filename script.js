// the code inorder to detect the scroll for the navbar style effect =

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 80 && window.scrollY < 365) {
        header.classList.add("scrolled");
        header.classList.remove("mscrolled");
    } else if (window.scrollY > 365) {
        header.classList.add("mscrolled");
    }
    else {
        header.classList.remove("scrolled");
    }
});
const text = document.querySelector(".subtitle");
const stat = document.querySelectorAll('.stat');
const container = document.querySelector(".part-1");

window.addEventListener("scroll", () => {
    console.log(window.scrollY);
    if (window.scrollY < 690 || window.scrollY === 0) {
        text.style.display = "none";
    } else {
        text.style.display = "block";
    }
    const endPoint = container.offsetTop + container.offsetHeight - window.innerHeight + 200;

    if (window.scrollY > endPoint) {
        stats.forEach(el => {
            el.style.position = "relative";
        });
    } else {
        stats.forEach(el => {
            el.style.position = "fixed";
        });
    }
})


const stats = document.querySelectorAll('.stat, .subtitle');
const part1 = document.querySelector('.part-1');
const floatingIcons = document.querySelector('.floating-icons');


window.addEventListener('scroll', () => {
    const offset = part1.offsetTop;
    const scrollY = window.scrollY + 680;
    const part1Height = part1.offsetHeight;
    const scrollProgress = (scrollY - offset) / part1Height;
    const endFadePoint = offset + part1Height - window.innerHeight;


    // EXPLODE at 50% (0.5) through part-1
    if (scrollProgress > 0) {
        floatingIcons.classList.add('exploded');
    } else {
        floatingIcons.classList.remove('exploded');
    }

    stats.forEach((el, index) => {
        const triggerPoint = offset + (part1Height * 0.2) + (index * 400); // 300px stagger

        if (scrollY > triggerPoint && scrollY < endFadePoint + 700) {
            el.classList.add('visible');
        }
        else {
            el.classList.remove('visible');
        }
    });
});


// now inorder to scale the grey container the logic written here
const trigger = document.querySelector('.trusted');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 3570) {
        trigger.classList.add('trigger');
    } else {
        trigger.classList.remove('trigger');
    }
}

)
// now inorder to scale the arc image explode the logic written here
const trigg = document.querySelectorAll('.card');
window.addEventListener('scroll', () => {

    trigg.forEach((el, index) => {
        const scrollY = window.scrollY;
        if (scrollY > 4000) {
            el.classList.add('trigg');

        } else {
            el.classList.remove('trigg');
        }
    })
}
)
// this code is for to change the cosmic light source according to the mouse 
const gallery = document.querySelector('.gallery');

gallery.addEventListener('mousemove', (e) => {
    const rect = gallery.getBoundingClientRect();

    // Calculate mouse position as percentages
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // Update the CSS variables
    gallery.style.setProperty('--light-x', `${x}%`);
    gallery.style.setProperty('--light-y', `${y}%`);
});
//the tab switching + filter logic
const tabs = document.querySelectorAll('.tab');
const cards = document.querySelectorAll('.pr-card');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelector('.tab.active').classList.remove('active');
        tab.classList.add('active');

        const category = tab.textContent.trim().toLowerCase();

        cards.forEach(card => {
            const cat = card.getAttribute('data-category');
            if (category === 'all') {
                card.style.display = '';
            } else if (category === 'veg') {
                card.style.display = (cat === 'veg' || cat === 'vegan') ? '' : 'none';
            } else if (category === 'non-veg') {
                card.style.display = (cat === 'nonveg') ? '' : 'none';
            }
        });
    });
});

// geolocation — detect user location and show in navbar__loc
(function initGeo() {
    const locText = document.getElementById('location-text');
    if (!navigator.geolocation || !locText) return;

    navigator.geolocation.getCurrentPosition(
        pos => {
            const { latitude, longitude } = pos.coords;
            fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`)
                .then(r => r.json())
                .then(data => {
                    const addr = data.address;
                    locText.textContent = addr.city || addr.town || addr.village || addr.state || 'Located';
                })
                .catch(() => { locText.textContent = 'Located ✓'; });
        },
        () => { locText.textContent = 'Enable GPS'; }
    );
})();

// card click — navigate to pickup.html with card data
cards.forEach(card => {
    const handleRedirect = (e) => {
        if (e) e.stopPropagation();
        const d = card.dataset;
        const params = new URLSearchParams({
            name: d.name || '',
            price: d.price || '',
            original: d.original || '',
            time: d.time || '',
            address: d.address || '',
            distance: d.distance || '',
            category: d.category || ''
        });
        window.location.href = `pickup.html?${params.toString()}`;
    };

    // Click anywhere on the card
    card.addEventListener('click', handleRedirect);

    // arrow-btn click behaves the same
    const arrow = card.querySelector('.arrow-btn');
    if (arrow) {
        arrow.addEventListener('click', handleRedirect);
    }
});

// timer logic for the cards
document.querySelectorAll('.timer-card').forEach(card => {
    const display = card.querySelector('.timer');
    const circle = card.querySelector('.progress');
    const circumference = 176; // Matches 2 * PI * 28

    // Parse minutes and seconds from your HTML text
    const timeParts = display.textContent.match(/(\d+)m\s+(\d+)s/);
    if (!timeParts) return;

    const totalMs = (parseInt(timeParts[1]) * 60 + parseInt(timeParts[2])) * 1000;
    const targetTime = Date.now() + totalMs;

    function update() {
        const remaining = targetTime - Date.now();
        const ratio = remaining / totalMs;

        if (remaining <= 0) {
            display.textContent = "0m 0s";
            circle.style.strokeDashoffset = circumference;
            circle.style.stroke = "#ff4d4d"; // Red
            card.classList.remove('timer-urgent');
            return;
        }

        // 1. Color Shift Logic
        if (ratio > 0.5) circle.style.stroke = "#538f1b";      // Green
        else if (ratio > 0.2) circle.style.stroke = "#f1c40f"; // Yellow
        else {
            circle.style.stroke = "#ff4d4d";                  // Red
            card.classList.add('timer-urgent');               // Trigger Pulse
        }

        // 2. Smoothly update Stroke and Text
        circle.style.strokeDashoffset = circumference * (1 - ratio);
        const m = Math.floor(remaining / 60000);
        const s = Math.floor((remaining % 60000) / 1000);
        display.textContent = `${m}m ${s}s`;

        requestAnimationFrame(update);
    }
    update();
});

// my own custom cursor design location detected of the actual cursor and moved the custom cursor accordinly 
const cursor = document.querySelector(".custom-cursor");

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});




// small scroll effect 
const interface = document.querySelector('.card-img');
window.addEventListener('scroll' ,() => {
    const scrollY = window.scrollY;
    if(scrollY > 5100){
        interface.classList.add('rotat3d');
    }else{
        interface.classList.remove('rotat3d');
    }
}

)
