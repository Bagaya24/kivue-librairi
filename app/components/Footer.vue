<script setup lang="ts">
import { MapPinIcon, EnvelopeIcon, PhoneIcon } from '@heroicons/vue/24/outline';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const footerRef = ref<HTMLElement | null>(null);
const titleRef = ref<HTMLElement | null>(null);
const columnsRef = ref([]);
let ctx;

onMounted(() => {
    if (footerRef.value) {
        ctx = gsap.context(() => {
            // Title Parallax / Glow animation
            gsap.from(titleRef.value, {
                y: 100,
                opacity: 0,
                duration: 1.5,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: footerRef.value,
                    start: 'top 90%',
                }
            });

            // Staggered columns reveal
            gsap.from('.footer-column', {
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.footer-grid',
                    start: 'top 85%',
                }
            });

            // Sub-footer reveal
            gsap.from('.sub-footer', {
                opacity: 0,
                duration: 1,
                delay: 1,
                scrollTrigger: {
                    trigger: '.sub-footer',
                    start: 'top 95%',
                }
            });
        }, footerRef.value);
    }

});
</script>

<template>
    <footer class="footer-container" ref="footerRef">
        <!-- Large Brand Heading -->
        <div class="footer-brand-wrapper">
            <h2 class="footer-brand-title" ref="titleRef">
                KIVU <span>LIBRAIRI</span>
            </h2>
        </div>

        <div class="footer-content">
            <div class="footer-grid">
                <!-- Column 1: Navigation -->
                <div class="footer-column">
                    <h3 class="column-title">Exploration</h3>
                    <ul class="column-links">
                        <li>
                            <NuxtLink to="/">Accueil</NuxtLink>
                        </li>
                        <li>
                            <NuxtLink to="/">Nouveautés</NuxtLink>
                        </li>
                        <li>
                            <NuxtLink to="/">Bestsellers</NuxtLink>
                        </li>
                        <li>
                            <NuxtLink to="/">Rayons</NuxtLink>
                        </li>
                        <li>
                            <NuxtLink to="/">Événements</NuxtLink>
                        </li>
                    </ul>
                </div>

                <!-- Column 2: Services -->
                <div class="footer-column">
                    <h3 class="column-title">Services</h3>
                    <ul class="column-links">
                        <li>
                            <NuxtLink to="/">Commande Spéciale</NuxtLink>
                        </li>
                        <li>
                            <NuxtLink to="/">Livraison à Goma</NuxtLink>
                        </li>
                        <li>
                            <NuxtLink to="/">Espace Lecture</NuxtLink>
                        </li>
                        <li>
                            <NuxtLink to="/">Programmes Scolaires</NuxtLink>
                        </li>
                        <li>
                            <NuxtLink to="/">Partenariats</NuxtLink>
                        </li>
                    </ul>
                </div>

                <!-- Column 3: Contact & Address -->
                <div class="footer-column">
                    <h3 class="column-title">Contact</h3>
                    <div class="contact-info">
                        <div class="contact-item">
                            <MapPinIcon class="icon" />
                            <p>Q. Les Volcans, Goma, Nord-Kivu, RDC</p>
                        </div>
                        <div class="contact-item">
                            <EnvelopeIcon class="icon" />
                            <p>contact@kivulibrairi.com</p>
                        </div>
                        <div class="contact-item">
                            <PhoneIcon class="icon" />
                            <p>+243 99 048 4562</p>
                        </div>
                    </div>
                </div>

                <!-- Column 4: Newsletter -->
                <!-- <div class="footer-column">
                    <h3 class="column-title">Inspiration</h3>
                    <p class="newsletter-desc">
                        Inscrivez-vous pour recevoir nos sélections littéraires et événements.
                    </p>
                    <form @submit.prevent class="newsletter-form">
                        <input type="email" placeholder="Votre email" class="newsletter-input" />
                        <button type="submit" class="newsletter-btn">
                            S'abonner
                        </button>
                    </form>
                    <div class="social-links">
                        <NuxtLink to="/" class="social-icon">In</NuxtLink>
                        <NuxtLink to="/" class="social-icon">Fb</NuxtLink>
                        <NuxtLink to="/" class="social-icon">Tw</NuxtLink>
                        <NuxtLink to="/" class="social-icon">Ig</NuxtLink>
                    </div>
                </div> -->
            </div>
        </div>

        <!-- Sub Footer -->
        <div class="sub-footer">
            <div class="sub-footer-content">
                <p>&copy; {{ new Date().getFullYear() }} Kivu Librairi. Tous droits réservés.</p>
                <div class="sub-footer-links">
                    <NuxtLink to="/">Mentions Légales</NuxtLink>
                    <NuxtLink to="/">Confidentialité</NuxtLink>
                    <NuxtLink to="/">Cookies</NuxtLink>
                </div>
                <p class="designer-tag">Design by BFG</p>
            </div>
        </div>
    </footer>
</template>

<style scoped>
.footer-container {
    background-color: #03034d;
    color: #f8fafc;
    padding-top: 6rem;
    width: 100%;

}

/* Brand Background Title */
.footer-brand-wrapper {
    text-align: center;
    padding-bottom: 4rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    margin-bottom: 4rem;
}

.footer-brand-title {
    font-size: clamp(3rem, 12vw, 10rem);
    font-weight: 900;
    letter-spacing: -0.05em;
    color: rgba(255, 255, 255, 0.03);
    text-transform: uppercase;
    line-height: 0.8;
    user-select: none;
    background: linear-gradient(to bottom, rgba(255, 255, 255, 0.08), transparent);
    -webkit-background-clip: text;
    background-clip: text;
    display: inline-block;
}

.footer-brand-title span {
    color: rgba(59, 130, 246, 0.05);
}

/* Grid Layout */
.footer-content {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 4rem;
}

.footer-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 4rem;
    margin-bottom: 6rem;
}

/* Columns */
.column-title {
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    color: #60a5fa;
    margin-bottom: 2rem;
    font-weight: 700;
}

.column-links {
    list-style: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.column-links a {
    color: #94a3b8;
    text-decoration: none;
    font-size: 1.1rem;
    transition: all 0.3s ease;
    display: inline-block;
    position: relative;
}

.column-links a::after {
    content: '';
    position: absolute;
    width: 0;
    height: 1px;
    bottom: -2px;
    left: 0;
    background-color: #60a5fa;
    transition: width 0.3s ease;
}

.column-links a:hover {
    color: #f8fafc;
}

.column-links a:hover::after {
    width: 100%;
}

/* Contact Info */
.contact-info {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.contact-item {
    display: flex;
    gap: 1rem;
    align-items: flex-start;
    color: #94a3b8;
}

.contact-item .icon {
    width: 1.5rem;
    height: 1.5rem;
    color: #60a5fa;
    flex-shrink: 0;
}

.contact-item p {
    line-height: 1.5;
}

/* Newsletter */
.newsletter-desc {
    color: #94a3b8;
    margin-bottom: 1.5rem;
    line-height: 1.6;
}

.newsletter-form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 2rem;
}

.newsletter-input {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.1);
    padding: 1rem;
    border-radius: 0.5rem;
    color: #fff;
    outline: none;
    transition: border-color 0.3s ease;
}

.newsletter-input:focus {
    border-color: #60a5fa;
}

.newsletter-btn {
    background: #3b82f6;
    color: #fff;
    border: none;
    padding: 1rem;
    border-radius: 0.5rem;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.3s ease, background 0.3s ease;
}

.newsletter-btn:hover {
    background: #2563eb;
    transform: translateY(-2px);
}

.social-links {
    display: flex;
    gap: 1.5rem;
}

.social-icon {
    width: 2.5rem;
    height: 2.5rem;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #94a3b8;
    text-decoration: none;
    transition: all 0.3s ease;
    font-size: 0.9rem;
    font-weight: 600;
}

.social-icon:hover {
    background: #60a5fa;
    color: #030712;
    border-color: #60a5fa;
    transform: translateY(-5px);
}

/* Sub Footer */
.sub-footer {
    padding: 2rem 4rem;
    border-top: 1px solid rgba(255, 255, 255, 0.05);
    background: rgba(0, 0, 0, 0.3);
}

.sub-footer-content {
    max-width: 1400px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: #475569;
    font-size: 0.9rem;
    flex-wrap: wrap;
    gap: 1rem;
}

.sub-footer-links {
    display: flex;
    gap: 2rem;
}

.sub-footer-links a {
    color: #475569;
    text-decoration: none;
    transition: color 0.3s ease;
}

.sub-footer-links a:hover {
    color: #94a3b8;
}

.designer-tag {
    font-style: italic;
    opacity: 0.5;
}

@media (max-width: 768px) {
    .footer-container {
        width: 100%;
    }

    .footer-content {
        padding: 0 2rem;
    }

    .sub-footer {
        padding: 2rem;
    }

    .sub-footer-content {
        flex-direction: column;
        text-align: center;
    }

    .sub-footer-links {
        justify-content: center;
    }
}
</style>