(() => {
    // 1. Active section indicator in left rail
    const navLinks = Array.from(document.querySelectorAll('.alloy-nav a[href^="#"]'));
    const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    if (sections.length && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const id = `#${entry.target.id}`;
                    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
                });
            },
            { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
        );
        sections.forEach((s) => observer.observe(s));
    }

    // 2. Interactive Screenshot Showcase Tabs
    const views = {
        terminal: {
            src: 'assets/screenshot_console.png',
            alt: 'Shop Floor Yield terminal in Odoo 19 showing shift totals and short-run reconciliation',
            title: 'Shop Floor Yield Terminal',
            desc: 'Live shift totals, dynamic Work Center filters read directly from your database, large touch steppers, percentage presets, Start Run, Generate Lot, and single-tap Close Short or Split Backorder.',
        },
        card: {
            src: 'assets/screenshot_mo_card.png',
            alt: 'Inline yield reconciliation bar on an Odoo 19 Manufacturing Order form',
            title: 'Inline MO Form Card',
            desc: 'Sits cleanly above the notebook tabs on active Manufacturing Orders. Once completed, it becomes a read-only summary strip alongside a dedicated Yield and Variance audit tab.',
        },
        recent: {
            src: 'assets/screenshot_recent.png',
            alt: 'Recent Completions shift log inside the Shop Floor Yield terminal',
            title: 'Recent Completions',
            desc: 'Review finished runs directly inside the terminal with planned vs actual quantities, yield percentage, shortage reason, and a direct link to any split backorder.',
        },
        report: {
            src: 'assets/screenshot_report.png',
            alt: 'Yield Variance list, pivot, and bar chart reporting in Odoo 19',
            title: 'Yield Variance Report',
            desc: 'Dedicated Reporting view with List, Pivot, and Graph modes preserving original planned quantities, net variance, and average yield percentage by product and shortage reason.',
        },
    };

    const stageImg = document.getElementById('alloy-stage-img');
    const stageTitle = document.getElementById('alloy-stage-title');
    const stageDesc = document.getElementById('alloy-stage-desc');
    const showcaseTabs = Array.from(document.querySelectorAll('.alloy-tab'));

    showcaseTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const cfg = views[tab.dataset.view];
            if (!cfg) return;
            showcaseTabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
            if (stageImg) {
                stageImg.src = cfg.src;
                stageImg.alt = cfg.alt;
            }
            if (stageTitle) stageTitle.textContent = cfg.title;
            if (stageDesc) stageDesc.textContent = cfg.desc;
        });
    });

    // 3. Install Method Switcher (plain English steps, no monospace terminal box)
    const installMethods = {
        store: {
            steps: [
                'Purchase and download MRP Actual Yield from the Odoo Apps Store.',
                'Extract the module folder into your Odoo 19 custom addons directory and restart Odoo.',
                'Open Apps, click Update Apps List, search for MRP Actual Yield, and click Install.',
            ],
            note: 'Works identically on Odoo 19 Community and Enterprise. Requires only standard Manufacturing and Inventory.',
        },
        odoosh: {
            steps: [
                'Open the module page on the Odoo Apps Store and click Deploy on Odoo.sh.',
                'Select your private Odoo.sh repository and target 19.0 branch.',
                'Wait for the automatic build to finish, then install MRP Actual Yield from Apps.',
            ],
            note: 'Licensed under OPL-1. Keep your Odoo.sh repository private in line with Odoo Apps Store terms.',
        },
        selfhosted: {
            steps: [
                'Place the module directory in your mounted addons path (Docker or bare-metal Linux).',
                'Install it on your target database from the Apps menu or during your standard deployment command.',
                'Configure your preferred Short-Run Reasons under Manufacturing, Configuration, Short-Run Reasons.',
            ],
            note: 'Zero external Python libraries, zero third-party JavaScript packages, and zero overrides of core Manufacturing methods.',
        },
    };

    const stepsList = document.getElementById('alloy-install-steps');
    const setupNote = document.getElementById('alloy-setup-note');
    const choiceBtns = Array.from(document.querySelectorAll('.alloy-choice'));

    choiceBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const cfg = installMethods[btn.dataset.install];
            if (!cfg) return;
            choiceBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
            if (stepsList) {
                stepsList.innerHTML = cfg.steps
                    .map(
                        (text, idx) =>
                            `<li><span class="alloy-circle">${idx + 1}</span><span>${text}</span></li>`
                    )
                    .join('');
            }
            if (setupNote) setupNote.textContent = cfg.note;
        });
    });

    // 4. FAQ Accordion
    const faqItems = Array.from(document.querySelectorAll('.alloy-faq-item'));
    faqItems.forEach((item) => {
        const btn = item.querySelector('.alloy-faq-q');
        if (!btn) return;
        btn.addEventListener('click', () => {
            const isOpen = item.getAttribute('data-open') === 'true';
            faqItems.forEach((other) => {
                other.setAttribute('data-open', 'false');
                const ob = other.querySelector('.alloy-faq-q');
                if (ob) ob.setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                item.setAttribute('data-open', 'true');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });
})();
