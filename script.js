const novelsData = {
    alittlelife: {
        title: "A Little Life",
        author: "Hanya Yanagihara",
        tagline: "Four college classmates navigate New York City, bound by friendship and scarred by the past.",
        cover: "images/the little life/A_Little_LIfe.jpg",
        heroBg: "url('images/the little life/foggycity.jpg')",
        aboutText: `
            <p class="lead-text">When four classmates from a small Massachusetts college move to New York to make their way, they're broke, adrift, and buoyed only by their friendship and ambition.</p>
            <p>Over the decades, their relationships deepen and darken, tinged by addiction, success, and pride. Yet their greatest challenge, each comes to realize, is Jude himself, his mind and body scarred by an unspeakable childhood, and haunted by what he fears is a degree of trauma that will define his life forever.</p>
        `,
        characters: [
            { name: "Jude St. Francis", desc: "Brilliant, withdrawn, and haunted by a traumatic past." },
            { name: "Willem Ragnarsson", desc: "Kind, handsome, and fiercely loyal. An aspiring actor." },
            { name: "JB Marion", desc: "Quick-witted and ambitious. A painter seeking entry into the art world." },
            { name: "Malcolm Irvine", desc: "A frustrated architect constantly questioning his path in life." }
        ],
        themeBg: "url('images/the little life/1145885.jpg')",
        themes: [
            { title: "Endurance & Trauma", desc: "The lingering, inescapable weight of childhood trauma and the limits of human endurance." },
            { title: "The Nature of Friendship", desc: "How chosen family can provide salvation, yet remain helpless in the face of deep inner demons." }
        ],
        quote: `"Things get broken, and sometimes they get repaired, and in most cases, you realize that no matter what gets damaged, life rearranges itself to compensate for your loss, sometimes wonderfully."`,
        authorImg: "images/the little life/Hanya_crop-4x6-300dpi.tif.jpg",
        authorBio: `
            <h2 class="section-title">Hanya Yanagihara</h2>
            <p>Hanya Yanagihara is an American novelist and editor. She grew up in Hawaii, New York, Maryland, California, and Texas. She is currently the editor in chief of T: The New York Times Style Magazine.</p>
        `,
        finalBg: "url('images/the little life/blackandwhite.jpg')",
        finalTitle: "Some lives are defined by the cracks."
    },
    waspfactory: {
        title: "The Wasp Factory",
        author: "Iain Banks",
        tagline: "A dark, disturbing journey into the mind of a teenage psychopath living on a secluded Scottish island.",
        cover: "images/the wasp story/WaspFactory.jpg",
        heroBg: "url('images/the wasp story/stormclouds.jpg')",
        aboutText: `
            <p class="lead-text">Meet Frank Cauldhame. Just sixteen, and already harboring secrets darker than the storm clouds rolling over his isolated Scottish home.</p>
            <p>Frank occupies his time with deeply strange rituals, including the construction of the 'Wasp Factory' - a bizarre device he uses to divine the future. As his estranged, institutionalized brother escapes and heads home, Frank's carefully constructed world begins to unravel, leading to a shocking revelation.</p>
        `,
        characters: [
            { name: "Frank Cauldhame", desc: "A troubled, isolated sixteen-year-old with a penchant for dark rituals." },
            { name: "Eric Cauldhame", desc: "Frank's older brother, who has escaped from a psychiatric hospital." },
            { name: "Angus Cauldhame", desc: "Their eccentric, paranoid father who keeps a locked study." }
        ],
        themeBg: "url('images/the wasp story/darkcoastline.jpg')",
        themes: [
            { title: "Isolation & Madness", desc: "The psychological toll of extreme isolation and a fractured family dynamic." },
            { title: "Identity & Gender", desc: "Subversive explorations of how we construct our own identities and the lies we are told." }
        ],
        quote: `"I am the Wasp Factory, and I will be waiting."`,
        authorImg: "images/the wasp story/ianbanks.jpg",
        authorBio: `
            <h2 class="section-title">Iain Banks</h2>
            <p>Iain Banks was a Scottish author, writing mainstream fiction as Iain Banks and science fiction as Iain M. Banks. The Wasp Factory, his debut novel published in 1984, immediately established him as a major voice in British literature.</p>
        `,
        finalBg: "url('images/the wasp story/foggyisland.jpg')",
        finalTitle: "Welcome to the Island."
    },
    thetrial: {
        title: "The Trial",
        author: "Franz Kafka",
        tagline: "Somebody must have made a false accusation against Josef K., for he was arrested one morning without having done anything wrong.",
        cover: "images/the trail/TrialKafka.jpg",
        heroBg: "url('images/the trail/whitehouse.jpg')",
        aboutText: `
            <p class="lead-text">Josef K., a respectable bank clerk, is unexpectedly arrested by two unidentified agents from an unspecified agency for an unspecified crime.</p>
            <p>As K. navigates a bizarre, illogical, and deeply oppressive bureaucratic justice system, he spirals into a surreal nightmare. The novel remains one of the most terrifying and recognizable portraits of authoritarian bureaucracy and existential dread ever written.</p>
        `,
        characters: [
            { name: "Josef K.", desc: "The protagonist, desperately trying to understand the nature of his sudden arrest." },
            { name: "The Inspector", desc: "The first face of the enigmatic authority that accuses K." },
            { name: "Leni", desc: "A nurse who becomes infatuated with K. during his legal battle." },
            { name: "The Advocate", desc: "A pompous lawyer who provides K. with little actual help." }
        ],
        themeBg: "url('images/the trail/courtroom.jpg')",
        themes: [
            { title: "Bureaucratic Nightmare", desc: "The impenetrable, illogical systems that strip individuals of power and agency." },
            { title: "Existential Guilt", desc: "The terrifying concept of being guilty simply by nature of existing within a system." }
        ],
        quote: `"It is not necessary to accept everything as true, one must only accept it as necessary."`,
        authorImg: "images/the trail/franskafka.jpg",
        authorBio: `
            <h2 class="section-title">Franz Kafka</h2>
            <p>Franz Kafka was a German-speaking Bohemian novelist and short-story writer, widely regarded as one of the major figures of 20th-century literature. His work explores themes of alienation, existential anxiety, and absurdity.</p>
        `,
        finalBg: "url('images/the trail/typewriter.jpg')",
        finalTitle: "The verdict is already written."
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // Scroll Observer
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    function reObserveElements() {
        document.querySelectorAll('.fade-up').forEach(el => {
            el.classList.remove('visible'); // reset
            observer.observe(el);
            // manually trigger a reflow to restart animations
            void el.offsetWidth;
            el.classList.add('visible');
        });
    }

    // Parallax
    const heroBg = document.getElementById('ui-hero-bg');
    window.addEventListener('scroll', () => {
        if (heroBg) {
            heroBg.style.transform = `translateY(${window.pageYOffset * 0.4}px)`;
        }
    });

    // Navigation logic
    const navBtns = document.querySelectorAll('.nav-btn');
    const container = document.getElementById('app-container');

    function loadNovelData(novelKey) {
        const data = novelsData[novelKey];
        if(!data) return;

        // Fade out
        container.style.opacity = '0';
        
        setTimeout(() => {
            // Update DOM
            document.getElementById('ui-author-name').textContent = data.author;
            document.getElementById('ui-book-title').textContent = data.title;
            document.getElementById('ui-tagline').textContent = data.tagline;
            document.getElementById('ui-cover').src = data.cover;
            document.getElementById('ui-hero-bg').style.backgroundImage = data.heroBg;
            document.getElementById('ui-about-text').innerHTML = data.aboutText;
            
            // Characters
            const charsHTML = data.characters.map((c, i) => `
                <div class="char-card glass fade-up delay-${i}">
                    <div class="char-info">
                        <h3>${c.name}</h3>
                        <p>${c.desc}</p>
                    </div>
                </div>
            `).join('');
            document.getElementById('ui-characters').innerHTML = charsHTML;

            // Themes
            document.getElementById('ui-theme-bg').style.backgroundImage = data.themeBg;
            const themesHTML = data.themes.map((t, i) => `
                <div class="theme-item glass fade-up delay-${i}">
                    <h3>${t.title}</h3>
                    <p>${t.desc}</p>
                </div>
            `).join('');
            document.getElementById('ui-themes').innerHTML = themesHTML;

            // Quote, Author, Final
            document.getElementById('ui-quote').innerHTML = data.quote;
            document.getElementById('ui-author-img').src = data.authorImg;
            document.getElementById('ui-author-bio').innerHTML = data.authorBio;
            document.getElementById('ui-final-bg').style.backgroundImage = data.finalBg;
            document.getElementById('ui-final-title').textContent = data.finalTitle;

            // Fade in
            container.style.opacity = '1';
            reObserveElements();
            window.scrollTo({ top: 0, behavior: 'smooth' });

        }, 400); // Wait for fade out
    }

    navBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            navBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            loadNovelData(e.target.dataset.target);
        });
    });

    // Initial Load
    loadNovelData('alittlelife');
});
