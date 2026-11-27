    /*===== MENU SHOW =====*/
    const showMenu = (toggleId, navId) => {
        const toggle = document.getElementById(toggleId),
            nav = document.getElementById(navId)

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            nav.classList.toggle('show')
        })
    }
}
showMenu('nav-toggle', 'nav-menu')

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction() {
    const navMenu = document.getElementById('nav-menu')
    if (navMenu) {
        navMenu.classList.remove('show')
    }
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]')

    const scrollActive = () => {
        const scrollDown = window.scrollY

            sections.forEach(current => {
                const sectionHeight = current.offsetHeight,
                    sectionTop = current.offsetTop - 58,
                    sectionId = current.getAttribute('id'),
                    sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

        if (sectionsClass) {
            if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
                sectionsClass.classList.add('active-link')
            } else {
                sectionsClass.classList.remove('active-link')
            }
        }
    })
}
window.addEventListener('scroll', scrollActive)

/*==================== PROJECT IMAGE LIGHTBOX ====================*/
const lightbox = document.getElementById('lightbox')
const lightboxImg = document.getElementById('lightbox-img')
const lightboxTitle = document.getElementById('lightbox-title')
const lightboxClose = document.getElementById('lightbox-close')
const lightboxBackdrop = document.getElementById('lightbox-backdrop')
const previewButtons = document.querySelectorAll('.project__preview-btn')

const closeLightbox = () => {
    if (!lightbox) return
    lightbox.classList.remove('is-open')
    lightbox.setAttribute('aria-hidden', 'true')
    document.body.style.overflow = ''
}

previewButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        if (!lightbox || !lightboxImg || !lightboxTitle) return
        const src = btn.getAttribute('data-preview')
        const title = btn.getAttribute('data-title') || 'Project Preview'
        lightboxImg.src = src
        lightboxImg.alt = title
        lightboxTitle.textContent = title
        lightbox.classList.add('is-open')
        lightbox.setAttribute('aria-hidden', 'false')
        document.body.style.overflow = 'hidden'
    })
})

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox)
if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox()
})

/*==================== CONTACT FORM MAILTO ====================*/
const contactForm = document.getElementById('contact-form')
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault()
        const name = document.getElementById('contact-name').value.trim()
        const email = document.getElementById('contact-email').value.trim()
        const message = document.getElementById('contact-message').value.trim()
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`)
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
        window.location.href = `mailto:naikkanthu2@gmail.com?subject=${subject}&body=${body}`
    })
}

/*===== SCROLL REVEAL ANIMATION =====*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,
})

sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text', {})
sr.reveal('.home__img, .about__subtitle, .about__text, .skills__panel', { delay: 400 })
sr.reveal('.home__social-icon', { interval: 200 })
sr.reveal('.skills__data, .project__card, .education__card, .contact__card, .contact__input', { interval: 150 })
