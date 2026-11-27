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

/*==================== SCROLL ACTIVE, PROGRESS & BACK TO TOP ====================*/
const sections = document.querySelectorAll('section[id]')
const scrollProgress = document.getElementById('scroll-progress')
const scrollUpBtn = document.getElementById('scroll-up')

const handleScroll = () => {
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

    if (scrollProgress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight
        const pct = docHeight > 0 ? Math.min(100, (scrollDown / docHeight) * 100) : 0
        scrollProgress.style.width = `${pct}%`
    }

    if (scrollUpBtn) {
        if (scrollDown >= 350) {
            scrollUpBtn.classList.add('show-scroll')
        } else {
            scrollUpBtn.classList.remove('show-scroll')
        }
    }
}
window.addEventListener('scroll', handleScroll)

/*==================== COPY TO CLIPBOARD TOAST ====================*/
const toast = document.getElementById('toast')
const copyButtons = document.querySelectorAll('.copy-btn')
let toastTimer

const showToast = (msg) => {
    if (!toast) return
    toast.textContent = msg
    toast.classList.add('is-visible')
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
        toast.classList.remove('is-visible')
    }, 2200)
}

copyButtons.forEach(btn => {
    btn.addEventListener('click', async () => {
        const value = btn.getAttribute('data-copy')
        if (!value) return
        try {
            await navigator.clipboard.writeText(value)
            showToast(`Copied: ${value}`)
        } catch {
            showToast(value)
        }
    })
})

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
