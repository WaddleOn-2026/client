<div class="landing-img">
    <img src="/assets/sites/default/files/greeting.png" alt="">
</div>
<section class="landing-features">
    <div class="landing-features__content">
        <div class="feature-card">
            <img src="/assets/sites/default/files/customize.png" alt="">
            <h3>Customize your Penguin!</h3>
            <h4>Earn coins to dress your penguin in the latest styles, decorate your igloo with no limitations, or earn exclusive rewards for completing quests around the island!</h4>
        </div>
        <div class="feature-card">
            <img src="/assets/sites/default/files/ninja.png" alt="">
            <h3>Explore the Island!</h3>
            <h4>Play fun minigames, become a Ninja Master, collect the hundreds of stamps hidden all around the island, and maybe even work as a Secret Agent...</h4>
        </div>
        <div class="feature-card">
            <img src="/assets/sites/default/files/puffles.png" alt="">
            <h3>Adopt your Perfect Pet!</h3>
            <h4>Puffles come in all sorts of different colors, personalities, and even species, and are ready to play games with you and dress up in adorable hats and accessories.</h4>
        </div>
        <div class="feature-card">
            <img src="/assets/sites/default/files/friends.png" alt="">
            <h3>Meet new Friends!</h3>
            <h4>Explore a world full of penguins just like you! Hang out at the Pizza Parlor, hit the dance floor at the Night Club, or team up for an epic snowball fight. Your next best friend might be just a waddle away!</h4>
        </div>
    </div>
</section>

<script>
    import { onMount } from "svelte";

    onMount(() => {
        const features = document.querySelector(".landing-features__content");
        const observer = new IntersectionObserver(([entry]) => {
            features.classList.toggle("scrolled", entry.isIntersecting);
        }); 
        observer.observe(features);
    });
</script>

<style>
.landing-img {
    top: -20px;
    position: relative;
}

/* 522px is the image height. max() only accepts units as input,
 * so the height has to be explicitly given. Pretty cringe. */
@media (max-height: 800px) {
    .landing-img {
        height: max(calc(100dvh - var(--header-height)), 522px);
    }
}

/* Similarly cringe practice here to ensure the features background
 * extends to the bottom of the page. */
@media (min-height: 1000px) {
    .landing-features::before {
        height: calc(100dvh - var(--header-height) - 522px + 44px);
    }
}

.landing-features {
    position: relative;
    padding: 50px 0;
}

.landing-features::before {
    content: "";
    position: absolute;
    z-index: -1;
    inset: -70px calc(-1 * var(--header-padding)) 0;
    background: linear-gradient(
        to bottom,
        #b7eeff 0px,
        #b0eaff 10px,
        #9edfff 25px,
        #7fc9f5 45px,
        #4fa3e6 70px,
        #1065d5 100px,
        transparent 100%
    ),
    url(/assets/sites/default/themes/snowball/img/pattern-bg.png);
}

.landing-features__content {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 30px;

    opacity: 0;
    transition: opacity .8s ease;
}

:global(.landing-features__content.scrolled) {
    opacity: 1 !important;
}

.landing-features__content > .feature-card {
    flex: 1 1 220px;
    max-width: 220px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.landing-features__content > .feature-card > img {
    width: 100%;
    aspect-ratio: 16/10;
    border: 2px solid rgba(255, 255, 255, 0.8);
    border-radius: 8px;
}

.landing-features__content > .feature-card > h3 {
    white-space: nowrap;
    overflow: hidden;
    color: #eee;
    letter-spacing: inherit;
    font-family: 'Burbank Small';
}

.landing-features__content > .feature-card > h4 {
    color: #bcd9ee;
    letter-spacing: inherit;
    font-family: 'Burbank Small';
}
</style>