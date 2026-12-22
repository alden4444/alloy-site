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

    // 2. Interactive 3-Module & 12-Screen Showcase Switcher
    const modules = {
        sequence: {
            storeUrl: 'https://apps.odoo.com/apps/modules/19.0/alloy_mrp_sequence_board',
            storeLabel: 'View Daily Sequence Board on Odoo Apps',
            screens: [
                {
                    tab: 'Sequence Board',
                    src: 'assets/seq_screenshot_board.png',
                    alt: 'Daily Sequence Board in Odoo 19 showing Work Center lanes, capacity bars, and changeover pills',
                    title: 'Daily Sequence Board',
                    desc: 'Horizontal Work Center lanes read directly from your database with live shift capacity bars, colour-coded changeover family cards, drag-and-drop and touch reordering, pin locking, and setup minutes shown between every adjacent job.',
                },
                {
                    tab: 'Auto-Optimised',
                    src: 'assets/seq_screenshot_optimised.png',
                    alt: 'Auto-optimised Work Center sequence showing saved changeover minutes notification',
                    title: 'One-Click Changeover Optimisation',
                    desc: 'Pin urgent Manufacturing Orders in position and click Optimise on any Work Center lane. The scheduler groups matching families around your locked slots and reports exact changeover minutes saved.',
                },
                {
                    tab: 'Changeover Rules',
                    src: 'assets/seq_screenshot_rules.png',
                    alt: 'Configurable Changeover Matrix Rules list view in Odoo 19',
                    title: 'Changeover Matrix Rules',
                    desc: 'Configure asymmetric setup times between product families globally or for a specific Work Center, with heavy-changeover highlights and multi-company scoping.',
                },
                {
                    tab: 'Dispatch Sheet',
                    src: 'assets/seq_screenshot_dispatch.png',
                    alt: 'Printable Daily Dispatch Sheet PDF with sequence numbers and changeover gap rows',
                    title: 'Printable Daily Dispatch Sheet',
                    desc: 'Print clean QWeb PDF schedules grouped by Work Center with exact execution order, changeover instructions between jobs, pin badges, estimated run times, and sign-off checkboxes.',
                },
            ],
        },
        defect: {
            storeUrl: 'https://apps.odoo.com/apps/modules/19.0/alloy_mrp_defect_log',
            storeLabel: 'View MRP Defect & Rework Log on Odoo Apps',
            screens: [
                {
                    tab: 'Defect Console',
                    src: 'assets/defect_screenshot_console.png',
                    alt: 'Shop Floor Defects console in Odoo 19 showing shift quality totals, workcenter filters, and scrap linking',
                    title: 'Shop Floor Defect Console',
                    desc: 'Live shift quality metrics, dynamic Work Center filters read directly from your database, one-tap defect categories with default severity and disposition, tablet camera capture, and an optional immediate Odoo Scrap Order switch.',
                },
                {
                    tab: 'Triage Queue',
                    src: 'assets/defect_screenshot_triage.png',
                    alt: 'Defect Triage Queue in Odoo 19 with one-tap Review, Resolve, Scrap, and Print NCR actions',
                    title: 'One-Tap Triage Queue',
                    desc: 'Filter open non-conformances by status or Critical Only, transition records from Logged to In Review and Resolved, link native Odoo Scrap Orders, or print NCR PDF tickets straight from the queue.',
                },
                {
                    tab: 'MO Defect Card',
                    src: 'assets/defect_screenshot_mo_card.png',
                    alt: 'Inline Quality and Defect Log card and smart button on an Odoo 19 Manufacturing Order form',
                    title: 'Inline MO Defect Card',
                    desc: 'Displays live open defect badges and recent non-conformance chips directly above the Manufacturing Order notebook tabs, paired with an expandable quick-log drawer, smart button, and chatter audit trail.',
                },
                {
                    tab: 'Pareto Report',
                    src: 'assets/defect_screenshot_report.png',
                    alt: 'Pareto Defect Analysis bar chart in Odoo 19 Reporting grouped by defect category',
                    title: 'Pareto Defect Analysis',
                    desc: 'Dedicated Reporting view under Manufacturing with descending Pareto bar charts, Pivot tables by Work Center and Disposition, and List views so teams focus on the highest-impact failure modes first.',
                },
            ],
        },
        yield: {
            storeUrl: 'https://apps.odoo.com/apps/modules/19.0/alloy_mrp_yield',
            storeLabel: 'View MRP Actual Yield on Odoo Apps',
            screens: [
                {
                    tab: 'Yield Terminal',
                    src: 'assets/screenshot_console.png',
                    alt: 'Shop Floor Yield terminal in Odoo 19 showing shift totals and short-run reconciliation',
                    title: 'Shop Floor Yield Terminal',
                    desc: 'Live shift totals, dynamic Work Center filters read directly from your database, large touch steppers, percentage presets, Start Run, Generate Lot, and single-tap Close Short or Split Backorder.',
                },
                {
                    tab: 'MO Form Card',
                    src: 'assets/screenshot_mo_card.png',
                    alt: 'Inline yield reconciliation bar on an Odoo 19 Manufacturing Order form',
                    title: 'Inline MO Form Card',
                    desc: 'Sits cleanly above the notebook tabs on active Manufacturing Orders. Once completed, it becomes a read-only summary strip alongside a dedicated Yield and Variance audit tab.',
                },
                {
                    tab: 'Recent Completions',
                    src: 'assets/screenshot_recent.png',
                    alt: 'Recent Completions shift log inside the Shop Floor Yield terminal',
                    title: 'Recent Completions',
                    desc: 'Review finished runs directly inside the terminal with planned vs actual quantities, yield percentage, shortage reason, and a direct link to any split backorder.',
                },
                {
                    tab: 'Variance Report',
                    src: 'assets/screenshot_report.png',
                    alt: 'Yield Variance list, pivot, and bar chart reporting in Odoo 19',
                    title: 'Yield Variance Report',
                    desc: 'Dedicated Reporting view with List, Pivot, and Graph modes preserving original planned quantities, net variance, and average yield percentage by product and shortage reason.',
                },
            ],
        },
    };

    let activeModule = 'sequence';
    let activeScreen = 0;

    const moduleBtns = Array.from(document.querySelectorAll('.alloy-module-btn'));
    const showcaseTabs = Array.from(document.querySelectorAll('#alloy-screen-tabs .alloy-tab'));
    const stageImg = document.getElementById('alloy-stage-img');
    const stageTitle = document.getElementById('alloy-stage-title');
    const stageDesc = document.getElementById('alloy-stage-desc');
    const stageLink = document.getElementById('alloy-stage-link');

    function renderStage() {
        const mod = modules[activeModule];
        if (!mod) return;
        const scr = mod.screens[activeScreen] || mod.screens[0];

        moduleBtns.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.module === activeModule)));
        showcaseTabs.forEach((tab, idx) => {
            if (mod.screens[idx]) {
                tab.textContent = mod.screens[idx].tab;
            }
            tab.setAttribute('aria-selected', String(idx === activeScreen));
        });

        if (stageImg) {
            stageImg.src = scr.src;
            stageImg.alt = scr.alt;
        }
        if (stageTitle) stageTitle.textContent = scr.title;
        if (stageDesc) stageDesc.textContent = scr.desc;
        if (stageLink) {
            stageLink.href = mod.storeUrl;
            const span = stageLink.querySelector('span:first-child');
            if (span) span.textContent = mod.storeLabel;
        }
    }

    moduleBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            activeModule = btn.dataset.module;
            activeScreen = 0;
            renderStage();
        });
    });

    showcaseTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            activeScreen = parseInt(tab.dataset.view, 10) || 0;
            renderStage();
        });
    });

    // 3. Install Method Switcher
    const installMethods = {
        store: {
            steps: [
                'Purchase and download the module you need from the Odoo Apps Store.',
                'Extract the module folder into your Odoo 19 custom addons directory and restart Odoo.',
                'Open Apps, click Update Apps List, search for Alloy, and click Install.',
            ],
            note: 'Every module works standalone or side-by-side on Odoo 19 Community and Enterprise using only core Manufacturing and Inventory.',
        },
        odoosh: {
            steps: [
                'Open the module page on the Odoo Apps Store and click Deploy on Odoo.sh.',
                'Select your private Odoo.sh repository and target 19.0 branch.',
                'Wait for the automatic build to finish, then install the module from Apps.',
            ],
            note: 'Licensed under OPL-1. Keep your Odoo.sh repository private in line with Odoo Apps Store terms.',
        },
        selfhosted: {
            steps: [
                'Place the module directory in your mounted addons path (Docker or bare-metal Linux).',
                'Install it on your target database from the Apps menu or during your standard deployment command.',
                'Adjust Changeover Rules, Defect Categories, or Short-Run Reasons under Manufacturing Configuration.',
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
