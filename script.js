
        (function splashInit(){
            document.body.classList.add('no-scroll');
            const splash = document.getElementById('splash');
            window.setTimeout(() => {
                splash.classList.add('splash-hide');
                window.setTimeout(() => {
                    splash.style.display = 'none';
                    document.body.classList.remove('no-scroll');
                }, 520);
            }, 5000);
        })();

        // Force light mode by default
        document.documentElement.classList.remove('dark');

        // Mobile menu toggle
        function toggleMobileMenu() {
            const mobileNav = document.querySelector('.mobile-nav');
            const overlay = document.querySelector('.mobile-nav-overlay');
            const isOpen = mobileNav.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.classList.toggle('no-scroll', isOpen);
        }

        // Mobile accordions
        function initMobileAccordions(){
            const items = document.querySelectorAll('.mobile-accordion');
            items.forEach(acc => {
                const btn = acc.querySelector('.mobile-accordion-btn');
                const panel = acc.querySelector('.mobile-accordion-panel');
                if (!btn || !panel) return;

                btn.addEventListener('click', () => {
                    const isOpen = acc.classList.toggle('open');
                    btn.setAttribute('aria-expanded', String(isOpen));
                });
            });
        }
        initMobileAccordions();

        // Contact form - Send via WhatsApp
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('fullName').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            const header = (window.__lang === 'en')
                ? "Hello, new message from Rayan University website:"
                : (window.__lang === 'ps')
                    ? "سلام، د رایان پوهنتون د وېب‌سایټ نوې پیغام:"
                    : "سلام، پیام جدید از وبسایت دانشگاه رایان:";

            const whatsappMessage = `${header}

📛 ${window.__lang === 'en' ? 'Name' : (window.__lang === 'ps' ? 'نوم' : 'نام')}: ${name}
📧 ${window.__lang === 'en' ? 'Email' : (window.__lang === 'ps' ? 'ایمیل' : 'ایمیل')}: ${email}
📱 ${window.__lang === 'en' ? 'Phone' : (window.__lang === 'ps' ? 'شمېره' : 'شماره تماس')}: ${phone || (window.__lang === 'en' ? 'Not provided' : (window.__lang === 'ps' ? 'نه دی لیکل شوی' : 'ذکر نشده'))}
📋 ${window.__lang === 'en' ? 'Subject' : (window.__lang === 'ps' ? 'موضوع' : 'موضوع')}: ${subject}

💬 ${window.__lang === 'en' ? 'Message' : (window.__lang === 'ps' ? 'پیغام' : 'پیام')}:
${message}`;

            const encodedMessage = encodeURIComponent(whatsappMessage);
            window.open(`https://wa.me/989126526152?text=${encodedMessage}`, '_blank');
        });

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                if (!this.getAttribute('href')) return;
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const target = document.querySelector(targetId);
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }
            });
        });

        // Active nav link on scroll
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (pageYOffset >= sectionTop - 200) current = section.getAttribute('id');
            });
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
            });
        });

        // Intersection Observer for animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.benefit-card, .info-card, .faculty-card, .value-card, .team-member').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.5s, transform 0.5s';
            observer.observe(card);
        });

        // Gallery slider logic
        (function initGallery(){
            const slides = Array.from(document.querySelectorAll('.gallery-stack .slide'));
            const dotsWrap = document.getElementById('galleryDots');
            const prevBtn = document.getElementById('prevSlide');
            const nextBtn = document.getElementById('nextSlide');
            if (!slides.length || !dotsWrap || !prevBtn || !nextBtn) return;

            let index = 0;
            let timer = null;

            function renderDots(){
                dotsWrap.innerHTML = '';
                slides.forEach((_, i) => {
                    const b = document.createElement('button');
                    b.className = 'dot' + (i === index ? ' active' : '');
                    b.type = 'button';
                    b.setAttribute('aria-label', 'Slide ' + (i+1));
                    b.addEventListener('click', () => goTo(i, true));
                    dotsWrap.appendChild(b);
                });
            }

            function goTo(i, userAction=false){
                slides[index].classList.remove('active');
                index = (i + slides.length) % slides.length;
                slides[index].classList.add('active');
                renderDots();
                if (userAction) restart();
            }

            function next(){ goTo(index + 1, true); }
            function prev(){ goTo(index - 1, true); }

            function start(){ timer = setInterval(() => goTo(index + 1), 4200); }
            function stop(){ if (timer) clearInterval(timer); timer = null; }
            function restart(){ stop(); start(); }

            nextBtn.addEventListener('click', next);
            prevBtn.addEventListener('click', prev);

            const stack = document.querySelector('.gallery-stack');
            stack.addEventListener('mouseenter', stop);
            stack.addEventListener('mouseleave', start);
            stack.addEventListener('focusin', stop);
            stack.addEventListener('focusout', start);

            renderDots();
            start();
        })();

        const SITE_VERSION = "2026-01-03-2";
        console.log("Rayan site version:", SITE_VERSION);

        // Store original HTML text
        const BASE_TEXT = {};
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            BASE_TEXT[key] = (el.textContent || '').trim();
        });

        const I18N = {
            fa: {
                siteNameFa: "دانشگاه بین‌المللی رایان",
                siteNameEn: "Rayan International University",
                hasListBadge: "فهرست",

                navHome: "صفحه اصلی",
                navAbout: "درباره ما",
                navOrg: "تشکیلات دانشگاه",
                navFaculties: "دانشکده‌ها",
                navRegistration: "ثبت‌نام",
                navContact: "تماس با ما",
                mobileLang: "زبان",

                heroEstablished: "تأسیس 1402 - 2023",
                heroTitle: "دانشگاه بین‌المللی رایان",
                heroSubtitle: "آموزشی بی‌مرز، ساختن آینده‌ای روشن، بر پایه‌ی اصالت علمی و ارزش‌های متعالی،  افقی گسترده برای پژوهندگان، اندیشمندان و نخبگانی که آبادانی جامعه و تعالی انسان را می‌سازند.",
                heroFreeWomen: "ثبت‌نام برای بانوان در مقطع لیسانس کاملاً رایگان",
                heroRegister: "ثبت‌نام کنید",
                heroAbout: "درباره دانشگاه",

                aboutGoalP1: "دانشگاه بین‌المللی رایان با هدف خدمت‌گذاری به جامعه علمی کشور مصمم است تا مطابق شرایط داخلی کشور و استانداردهای آکادمیک، زمینه آموزش عالی را به‌گونه آنلاین فراهم ساخته و زمینه‌سازی برای تعامل مؤثر اندیشمندان جهان و نخبگان جهان اسلام و نهادهای علمی بین‌المللی فعال در حوزه‌های دانشی مختلف را داشته باشد.",
                aboutGoalP2: "این دانشگاه با تبعیت از پلان استراتژیک و پالیسی‌های وزارت تحصیلات عالی افغانستان و مراکز علمی و آکادمیک بین المللی با هدف تحولات بنیادین در حوزه دانش و پژوهش، برنامه‌های خود را عیار نموده و تا کنون خدماتی در خور و شایسته‌ای را انجام داده است.",

                statFaculty: "کادر علمی",
                statStudents: "دانشجو",
                statFaculties: "دانشکده",
                statStaff: "کادر اداری",

                aboutBadge: "درباره ما",
                aboutTitle: "دانشگاه بین‌المللی رایان",
                aboutGoalTitle: "هدف دانشگاه",

                orgTitle: "تشکیلات دانشگاه بین‌المللی رایان",
                orgPresident: "رئیس و معاونین",
                orgBoard: "هیأت امنا",
                orgHeads: "رؤسای دانشکده‌ها",
                orgPresidentRole: "رئیس دانشگاه",
                orgDeputies: "معاونین دانشگاه",

                dep1: "معاون علمی دانشگاه",
                dep2: "معاون امور محصلان",
                dep3: "معاون اداری دانشگاه",
                dep4: "معاون امور مالی",
                dep5: "معاون فرهنگی دانشگاه",
                dep6: "معاون امور بین‌الملل",
                dep7: "معاون پژوهش",

                boardTitle: "اعضای هیأت امنای دانشگاه",
                board1: "رئیس هیأت امنا",
                board2: "عضو هیأت امنا",
                board3: "عضو هیأت امنا دانشگاه",
                board4: "عضو هیأت امنا دانشگاه",
                board5: "عضو هیأت امنا دانشگاه",
                board6: "عضو سازمان همکاری اسلامی",

                headsTitle: "رؤسای دانشکده‌های دانشگاه",
                head1: "رئیس دانشکده حقوق و علوم سیاسی",
                head2: "رئیس دانشکده ژورنالیزم",
                head3: "رئیس دانشکده شرعیات",
                head4: "رئیس دانشکده تعلیم و تربیه",
                head5: "رئیس دانشکده کمپیوتر ساینس",
                head6: "رئیس دانشکده اقتصاد",

                whyBadge: "چرا دانشگاه رایان؟",
                whyTitle: "مزایای تحصیل در دانشگاه رایان",
                whySub: "دانشگاهی که تحصیل در آن فرصتی برای ساختن آینده‌ای بهتر است",

                benefit1Title: "فیس رایگان",
                benefit1Text: "تحصیل رایگان برای بانوان در مقطع لیسانس",
                benefit2Title: "رویکرد بین‌المللی",
                benefit2Text: "همکاری با دانشگاه‌های معتبر بین‌المللی و تبادل دانشجو",
                benefit3Title: "برنامه‌های متنوع",
                benefit3Text: "10 دانشکده با رشته‌های مختلف در مقاطع لیسانس و ماستری",
                benefit4Title: "اساتید برجسته",
                benefit4Text: "کادر علمی با مدرک دکتری و ماستری از دانشگاه‌های معتبر جهان",

                glanceTitle: "دانشگاه رایان در یک نگاه",
                glanceSub: "آماری از دستاوردهای دانشگاه بین‌المللی رایان",
                glance1: "کادر علمی متخصص",
                glance2: "دانشجوی فعال",
                glance3: "دانشکده تخصصی",
                glance4: "کادر اداری",

                /* UPDATED GALLERY TEXTS */
                galleryTitle: "دانشگاه بین المللی رایان",
                gallerySub: "بهترین دانشگاه",
                galleryPrev: "قبلی",
                galleryNext: "بعدی",

                /* FIX: registration faculty titles + degree labels */
                regFacLawTitle: "دانشکده حقوق و علوم سیاسی",
                regFacCSTitle: "دانشکده کمپیوتر ساینس",
                regFacEduTitle: "دانشکده تعلیم و تربیت",
                regFacPhilosophyTitle: "دانشکده فلسفه و علوم اسلامی",
                regFacSocialTitle: "دانشکده علوم اجتماعی",
                regFacWomenTitle: "دانشکده مطالعات زنان",
                regFacLangTitle: "دانشکده زبان و ادبیات",
                regFacEconomyTitle: "دانشکده اقتصاد",
                regFacShariaTitle: "دانشکده شرعیات",
                regFacJournalismTitle: "دانشکده ژورنالیزم",
                degreeBachelor: "لیسانس",
                degreeMaster: "ماستری",

                /* FIX: people names (structure/organization names) */
                personPresidentName: "دکتر احمد سعادت",
                personDep1Name: "دکتر محمدرضا رحیمی",
                personDep2Name: "انجنیر آرزو نوری",
                personDep3Name: "استاد صفدری",
                personDep4Name: "دکتر زهره نوری",
                personDep5Name: "دکتر محمدطاهر اقبالی",
                personDep6Name: "استاد فایقه امین",
                personDep7Name: "استاد اصف معروف",
                personBoard1Name: "دکتر حمیدالله مفید",
                personBoard2Name: "پروفیسور پورد شاهیان",
                personBoard3Name: "انجنیر غلام محمد فدا",
                personBoard4Name: "دکتر مسعود باختری",
                personBoard5Name: "استاد لیلا عبادی",
                personBoard6Name: "دکتر عبدالرزاق لقمان",
                personHead1Name: "دکتر ذبیح الله مرادی",
                personHead2Name: "پروفیسور کهگدای",
                personHead3Name: "قضاوتمل وحیدالله فرقانیار",
                personHead4Name: "استاد روحینا غیاثی",
                personHead5Name: "انجنیر فریدون کریمی",
                personHead6Name: "استاد محمدجلال محمدی",

                visionTitle: "دیدگاه",
                visionText: "آموزش و پرورش نسل جوان در محیط علمی و اخلاقی با کیفیت در تمام سطوح برای خدمت به انسانیت و میل به توسعه اجتماعی، اقتصادی و فرهنگی پایدار، حضور فعال در عرصه بین‌المللی، علم و فناوری برای دستیابی به سعادت بشری",
                missionTitle: "ماموریت",
                missionText: "آموزش افغانستانی‌ها و پژوهش‌های علمی، تولید علم، تکنولوژی، پرورش دانشمندانی خلاق و متعهد که بتوانند، فارغ از تعصبات مذهبی، منطقوی، قومی و زبانی در آبادانی کشور و ارائه خدمات به بشریت نقش داشته باشند",
                v2030Title: "چشم‌انداز تا سال 2030",
                v2030Text: "دانشگاه بین‌المللی رایان در افق 2030، به عنوان یکی از دانشگاه‌های نمونه در منطقه و کانونی پیشرو و تأثیرگذار در آموزش عالی مجازی تبدیل شده است که با ارائه آموزش کیفی و بی‌نظیر، دانشجویان و بخصوص بانوان دانش‌بنیان، متخصص و امیدوار را پرورش می‌دهد تا نه تنها آینده شخصی خود، بلکه چهره اجتماعی و اقتصادی افغانستان و منطقه را دگرگون سازند.",
                v2030Card1: "دانشگاه نمونه منطقه",
                v2030Card2: "شبکه جهانی علمی",
                v2030Card3: "پژوهش و توسعه",

                regTitle: "ثبت‌نام در دانشگاه",
                regSub: "روش‌های ثبت‌نام در دانشگاه بین‌المللی رایان",
                regMethod1Title: "روش اول: دریافت فرم دستی",
                regMethod2Title: "روش دوم: ثبت‌نام آنلاین از طریق لینک مستقیم",
                regMethod2Text: "شما می‌توانید از طریق لینک‌های زیر مستقیماً در دانشکده مورد نظر ثبت‌نام نمایید:",
                regBachelorLinks: "لینک ثبت‌نام مقطع لیسانس",

                facTitle: "دانشکده‌ها و رشته‌های تحصیلی",
                facSub: "10 دانشکده با رشته‌های متنوع در مقاطع لیسانس و ماستری",

                facLaw: "حقوق و علوم سیاسی",
                facCS: "کمپیوتر ساینس",
                facEdu: "تعلیم و تربیت",
                facPhilosophy: "فلسفه و علوم اسلامی",
                facSocial: "علوم اجتماعی",
                facWomen: "مطالعات زنان",
                facSharia: "شرعیات",
                facEconomy: "اقتصاد",
                facLang: "زبان و ادبیات",
                facJournalism: "ژورنالیزم",

                f1:"دانشکده تعلیم و تربیت", f1p1:"آموزش و پرورش - لیسانس و ماستری",
                f2:"دانشکده کمپیوتر ساینس", f2p1:"سافتویر انجنیری - لیسانس و ماستری",
                f3:"دانشکده حقوق و علوم سیاسی", f3p1:"حقوق خصوصی - لیسانس و ماستری", f3p2:"حقوق جزا - لیسانس و ماستری", f3p3:"علوم سیاسی - لیسانس و ماستری",
                f4:"دانشکده مطالعات زنان", f4p1:"مطالعات زنان - لیسانس و ماستری",
                f5:"دانشکده علوم اجتماعی", f5p1:"روانشناسی - لیسانس و ماستری", f5p2:"علوم اجتماعی - لیسانس و ماستری",
                f6:"دانشکده فلسفه و علوم اسلامی", f6p1:"فلسفه - لیسانس و ماستری",
                f7:"دانشکده شرعیات", f7p1:"فقه و اصول - لیسانس و ماستری",
                f8:"دانشکده اقتصاد", f8p1:"اقتصاد - لیسانس و ماستری",
                f9:"دانشکده زبان و ادبیات", f9p1:"زبان و ادبیات فارسی دری - لیسانس و ماستری", f9p2:"زبان انگلیسی - لیسانس و ماستری",
                f10:"دانشکده ژورنالیزم", f10p1:"ژورنالیزم - لیسانس و ماستری",

                ctaTitle:"آماده شروع سفر علمی خود هستید؟",
                ctaP1:"به جمع 2000 دانشجو و 400 کادر علمی متخصص دانشگاه بین‌المللی رایان بپیوندید",
                ctaWomen:"ویژه بانوان: ثبت‌نام در مقطع لیسانس کاملاً رایگان",
                ctaF1:"اساتید برجسته", ctaF2:"مدرک معتبر", ctaF3:"آموزش آنلاین",

                contactTitle:"تماس با ما",
                contactSub:"برای اطلاعات بیشتر، ثبت‌نام یا هرگونه سؤال، با ما در تماس باشید",
                contactAddressTitle:"آدرس دانشگاه",
                contactAddressValue:"افغانستان، کابل",
                contactPhoneTitle:"شماره تماس",
                contactEmailTitle:"ایمیل",
                contactSocialTitle:"شبکه‌های اجتماعی",
                socialTelegram:"کانال تلگرام",
                socialWhatsApp:"کانال واتساپ",
                socialFacebook:"صفحه فیسبوک",

                womenBannerTitle:"ثبت‌نام رایگان برای بانوان",
                womenBannerText:"ثبت‌نام برای بانوان در مقطع لیسانس کاملاً رایگان می‌باشد",
                womenBannerBtn:"ثبت‌نام کنید",

                formTitle:"پیام خود را ارسال کنید",
                formName:"نام و نام خانوادگی",
                formEmail:"ایمیل",
                formPhone:"شماره تماس",
                formSubject:"موضوع",
                formMessage:"پیام",
                formSubmit:"ارسال پیام از طریق واتساپ",

                footerAbout:"دانشگاه بین‌المللی رایان با رویکرد اسلامی و علمی به پرورش نسلی از دانشمندان و محققان مسئولیت‌پذیر می‌پردازد",
                footerQuick:"لینک‌های سریع",
                footerSelected:"دانشکده‌های منتخب",
                footerContact:"تماس با ما",
                footerMadeBy:"ساخته شده توسط: انجنیر فریدون کریمی ریس دانشکده کمپیوتر ساینس",
                footerRules:"قوانین و مقررات",
                footerPrivacy:"حریم خصوصی",

                regMethod1Text: "فرم ثبت‌نام را از کانال تلگرام: @Rayaniuni یا کانال واتساپ: کانال واتساپ دانشگاه دریافت و پس از تکمیل به ایمیل آدرس: saberahaidari.afgwomenedu@gmail.com ارسال نمایید."
            },

            ps: {
                siteNameFa: "د رایان نړیوال پوهنتون",
                siteNameEn: "Rayan International University",
                hasListBadge: "لست",

                navHome:"کور پاڼه",
                navAbout:"زموږ په اړه",
                navOrg:"د پوهنتون تشکیلات",
                navFaculties:"پوهنځي",
                navRegistration:"نوم‌لیکنه",
                navContact:"اړیکه",
                mobileLang:"ژبه",

                heroEstablished:"تاسیس 1402 - 2023",
                heroTitle:"د رایان نړیوال پوهنتون",
                heroSubtitle:"د بی‌حدوده زده کړې، رڼا راتلونکی جوړول، د علمي اصالت او عالي ارزښتونو پر بنسټ، د هغو پوهانو، متفکرینو او نخبگانو لپاره پراخ افق چې د ټولنې آبادي او انسان ارتقا رامینځته کوي.",
                heroFreeWomen:"د ښځو لپاره د لیسانس په کچه نوم‌لیکنه بشپړه وړیا ده",
                heroRegister:"نوم‌لیکنه وکړئ",
                heroAbout:"د پوهنتون په اړه",

                statFaculty:"علمي کادر",
                statStudents:"محصلین",
                statFaculties:"پوهنځي",
                statStaff:"اداري کادر",

                aboutBadge:"زموږ په اړه",
                aboutTitle:"د رایان نړیوال پوهنتون",
                aboutGoalTitle:"د پوهنتون موخه",

                aboutGoalP1:"د رایان نړیوال پوهنتون موخه دا ده چې د هېواد علمي ټولنې ته خدمت وکړي او د هېواد د داخلي شرایطو او اکاډمیک معیارونو مطابق د لوړو زده‌کړو آنلاین زمینه برابره کړي، او د نړۍ د پوهانو، د اسلامي نړۍ د نخبگانو او د بېلابېلو علمي برخو نړیوالو اکاډمیکو بنسټونو ترمنځ د اغېزمن تعامل لپاره زمینه‌سازي وکړي.",
                aboutGoalP2:"دغه پوهنتون د افغانستان د لوړو زده‌کړو وزارت د ستراتیژیک پلان او پالیسیو او همدارنګه د نړیوالو علمي او اکاډمیکو مرکزونو په رڼا کې، د پوهې او څېړنې په برخه کې د بنسټیزو بدلونونو لپاره خپل پروګرامونه تنظیم کړي او تر اوسه یې د پام وړ خدمتونه ترسره کړي دي.",

                orgTitle:"د رایان نړیوال پوهنتون تشکیلات",
                orgPresident:"رئیس او مرستیالان",
                orgBoard:"د امانت هیئت",
                orgHeads:"د پوهنځیو رئیسان",
                orgPresidentRole:"د پوهنتون رئیس",
                orgDeputies:"د پوهنتون مرستیالان",

                dep1:"علمي مرستیال",
                dep2:"د محصلانو چارو مرستیال",
                dep3:"اداري مرستیال",
                dep4:"مالي مرستیال",
                dep5:"فرهنګي مرستیال",
                dep6:"د نړیوالو چارو مرستیال",
                dep7:"د څېړنې مرستیال",

                boardTitle:"د پوهنتون د امانت هیئت غړي",
                board1:"د امانت هیئت رئیس",
                board2:"د امانت هیئت غړی",
                board3:"د امانت هیئت غړی",
                board4:"د امانت هیئت غړی",
                board5:"د امانت هیئت غړی",
                board6:"د اسلامي همکاریو سازمان غړی",

                headsTitle:"د پوهنتون د پوهنځیو رئیسان",
                head1:"د حقوقو او سیاسي علومو پوهنځي رئیس",
                head2:"د ژورنالیزم پوهنځي رئیس",
                head3:"د شرعیاتو پوهنځي رئیس",
                head4:"د ښوونې او روزنې پوهنځي رئیس",
                head5:"د کمپیوټر ساینس پوهنځي رئیس",
                head6:"د اقتصاد پوهنځي رئیس",

                whyBadge:"ولې رایان پوهنتون؟",
                whyTitle:"د رایان پوهنتون د زده‌کړې ګټې",
                whySub:"هغه پوهنتون چې زده‌کړه پکې د ښه راتلونکي جوړولو فرصت دی",

                benefit1Title:"وړیا فیس",
                benefit1Text:"د ښځو لپاره د لیسانس په کچه وړیا زده‌کړه",
                benefit2Title:"نړیواله تګلاره",
                benefit2Text:"له معتبر نړیوالو پوهنتونونو سره همکاري او د محصل تبادله",
                benefit3Title:"بېلابېل پروګرامونه",
                benefit3Text:"۱۰ پوهنځي، په لیسانس او ماستري کچو کې بېلابېلې رشتې",
                benefit4Title:"ممتاز استادان",
                benefit4Text:"علمي کادر له معتبر نړیوالو پوهنتونونو څخه د دوکتورا او ماستري سندونو سره",

                glanceTitle:"رایان پوهنتون په لنډه توګه",
                glanceSub:"د رایان نړیوال پوهنتون د لاسته راوړنو شمېرې",
                glance1:"مسلکي علمي کادر",
                glance2:"فعال محصلین",
                glance3:"تخصصي پوهنځي",
                glance4:"اداري کادر",

                /* UPDATED GALLERY TEXTS */
                galleryTitle:"د رایان نړیوال پوهنتون",
                gallerySub:"تر ټولو غوره پوهنتون",
                galleryPrev:"مخکینی",
                galleryNext:"راتلونکی",

                /* FIX: registration faculty titles + degree labels */
                regFacLawTitle: "د حقوقو او سیاسي علومو پوهنځی",
                regFacCSTitle: "د کمپیوټر ساینس پوهنځی",
                regFacEduTitle: "د ښوونې او روزنې پوهنځی",
                regFacPhilosophyTitle: "د فلسفې او اسلامي علومو پوهنځی",
                regFacSocialTitle: "د ټولنیزو علومو پوهنځی",
                regFacWomenTitle: "د ښځو مطالعات پوهنځی",
                regFacLangTitle: "د ژبې او ادبیاتو پوهنځی",
                regFacEconomyTitle: "د اقتصاد پوهنځی",
                regFacShariaTitle: "د شرعیاتو پوهنځی",
                regFacJournalismTitle: "د ژورنالیزم پوهنځی",
                degreeBachelor: "لیسانس",
                degreeMaster: "ماستري",

                /* FIX: people names (can be kept same or translated) */
                personPresidentName: "ډاکټر احمد سعادت",
                personDep1Name: "ډاکټر محمدرضا رحیمي",
                personDep2Name: "انجنیر آرزو نوري",
                personDep3Name: "استاد صفدري",
                personDep4Name: "ډاکټر زهره نوري",
                personDep5Name: "ډاکټر محمدطاهر اقبالي",
                personDep6Name: "استاد فایقه امین",
                personDep7Name: "استاد اصف معروف",
                personBoard1Name: "ډاکټر حمیدالله مفید",
                personBoard2Name: "پروفیسور پورد شاهیان",
                personBoard3Name: "انجنیر غلام محمد فدا",
                personBoard4Name: "ډاکټر مسعود باختیاري",
                personBoard5Name: "استاد لیلا عبادي",
                personBoard6Name: "ډاکټر عبدالرزاق لقمان",
                personHead1Name: "ډاکټر ذبیح الله مرادي",
                personHead2Name: "پروفیسور کهگدای",
                personHead3Name: "قضاوتمل وحیدالله فرقانیار",
                personHead4Name: "استاد روحینا غیاثي",
                personHead5Name: "انجنیر فریدون کریمي",
                personHead6Name: "استاد محمدجلال محمدي",

                visionTitle:"لیدلوری",
                visionText:"د ځوان نسل روزنه په علمي او اخلاقي چاپېریال کې د لوړ کیفیت له مخې په ټولو کچو کې د انسانیت خدمت، د ټولنیز، اقتصادي او کلتوري پایدار پرمختګ هڅونه، په نړیوال ډګر کې فعال حضور، او د علم او ټکنالوژۍ له لارې د بشري سوکالۍ ترلاسه کول.",
                missionTitle:"ماموریت",
                missionText:"د افغانانو روزنه او علمي څېړنې، د علم او ټکنالوژۍ تولید، د خلاقو او ژمنو عالمانو روزنه چې د مذهبي، سیمه‌ییزو، قومي او ژبنیو تعصباتو پرته د هېواد په آبادۍ او بشریت ته د خدمت په وړاندې کولو کې رول ولوبوي.",
                v2030Title:"تر 2030 کال پورې لیدلوری",
                v2030Text:"د رایان نړیوال پوهنتون په 2030 افق کې د سیمې له نمونې پوهنتونونو څخه او د مجازي لوړو زده‌کړو په برخه کې یو مخکښ او اغېزمن مرکز ګرځي؛ د لوړ کیفیت ځانګړې زده‌کړه وړاندې کوي او محصلین، په ځانګړي ډول ښځې، پوهه‌محور، متخصص او هیله‌من روزي تر څو نه یوازې خپل شخصي راتلونکی، بلکې د افغانستان او سیمې ټولنیز او اقتصادي څېره هم بدله کړي.",
                v2030Card1:"د سیمې نمونه پوهنتون",
                v2030Card2:"نړیواله علمي شبکه",
                v2030Card3:"څېړنه او پراختیا",

                regTitle:"په پوهنتون کې نوم‌لیکنه",
                regSub:"د رایان نړیوال پوهنتون د نوم‌لیکنې لارې",
                regMethod1Title:"لومړۍ لار: د فورم لاسنیوی",
                regMethod2Title:"دوهمه لار: آنلاین نوم‌لیکنه د مستقیم لینک له لارې",
                regMethod2Text:"تاسو کولی شئ د لاندې لینکونو له لارې په مستقیم ډول د خپلې خوښې پوهنځي کې نوم‌لیکنه وکړئ:",
                regBachelorLinks:"د لیسانس نوم‌لیکنې لینکونه",

                facTitle:"پوهنځي او تعلیمي رشتې",
                facSub:"۱۰ پوهنځي په لیسانس او ماستري کچو کې",

                facLaw:"حقوق او سیاسي علوم",
                facCS:"کمپیوټر ساینس",
                facEdu:"ښوونه او روزنه",
                facPhilosophy:"فلسفه او اسلامي علوم",
                facSocial:"ټولنیز علوم",
                facWomen:"د ښځو مطالعات",
                facSharia:"شرعیات",
                facEconomy:"اقتصاد",
                facLang:"ژبه او ادبیات",
                facJournalism:"ژورنالیزم",

                f1:"د ښوونې او روزنې پوهنځی", f1p1:"ښوونه او روزنه - لیسانس او ماستري",
                f2:"د کمپیوټر ساینس پوهنځی", f2p1:"سافټویر انجنیري - لیسانس او ماستري",
                f3:"د حقوقو او سیاسي علومو پوهنځی", f3p1:"خصوصي حقوق - لیسانس او ماستري", f3p2:"جزايي حقوق - لیسانس او ماستري", f3p3:"سیاسي علوم - لیسانس او ماستري",
                f4:"د ښځو مطالعات پوهنځی", f4p1:"د ښځو مطالعات - لیسانس او ماستري",
                f5:"د ټولنیزو علومو پوهنځی", f5p1:"ارواپوهنه - لیسانس او ماستري", f5p2:"ټولنیز علوم - لیسانس او ماستري",
                f6:"د فلسفې او اسلامي علومو پوهنځی", f6p1:"فلسفه - لیسانس او ماستري",
                f7:"د شرعیاتو پوهنځی", f7p1:"فقه او اصول - لیسانس او ماستري",
                f8:"د اقتصاد پوهنځی", f8p1:"اقتصاد - لیسانس او ماستري",
                f9:"د ژبې او ادبیاتو پوهنځی", f9p1:"فارسي/دري ادبیات - لیسانس او ماستري", f9p2:"انګلیسي ژبه - لیسانس او ماستري",
                f10:"د ژورنالیزم پوهنځی", f10p1:"ژورنالیزم - لیسانس او ماستري",

                ctaTitle:"ایا د خپل علمي سفر پیل ته چمتو یاست؟",
                ctaP1:"د رایان نړیوال پوهنتون د ۲۰۰۰ محصلینو او ۴۰۰ مسلکي استادانو سره یوځای شئ",
                ctaWomen:"ځانګړې د ښځو لپاره: د لیسانس نوم‌لیکنه بشپړه وړیا",
                ctaF1:"ممتاز استادان", ctaF2:"معتبر سند", ctaF3:"آنلاین زده‌کړه",

                contactTitle:"اړیکه",
                contactSub:"د نورو معلوماتو، نوم‌لیکنې یا پوښتنو لپاره له موږ سره اړیکه ونیسئ",
                contactAddressTitle:"پته",
                contactAddressValue:"افغانستان، کابل",
                contactPhoneTitle:"د تماس شمېره",
                contactEmailTitle:"ایمیل",
                contactSocialTitle:"ټولنیزې شبکې",
                socialTelegram:"د ټیلیګرام چینل",
                socialWhatsApp:"د واټساپ چینل",
                socialFacebook:"د فېسبوک پاڼه",

                womenBannerTitle:"د ښځو لپاره وړیا نوم‌لیکنه",
                womenBannerText:"د ښځو لپاره د لیسانس په کچه نوم‌لیکنه بشپړه وړیا ده",
                womenBannerBtn:"نوم‌لیکنه وکړئ",

                formTitle:"خپل پیغام واستوئ",
                formName:"نوم او تخلص",
                formEmail:"ایمیل",
                formPhone:"د تماس شمېره",
                formSubject:"موضوع",
                formMessage:"پیغام",
                formSubmit:"پیغام د واټساپ له لارې واستوئ",

                footerAbout:"د رایان نړیوال پوهنتون په اسلامي او علمي تګلاره د مسئول محققانو او پوهانو نسل روزي.",
                footerQuick:"چټک لینکونه",
                footerSelected:"ټاکل شوي پوهنځي",
                footerContact:"اړیکه",
                footerMadeBy:"جوړونکی: انجنیر فریدون کریمي، د کمپیوټر ساینس پوهنځي رئیس",
                footerRules:"قوانین",
                footerPrivacy:"محرمیت",

                regMethod1Text:"د نوم‌لیکنې فورم د ټیلیګرام چینل @Rayaniuni او د پوهنتون د واټساپ چینل څخه ترلاسه کړئ، وروسته له ډکولو یې د لاندې ایمیل پتې ته ولېږئ: saberahaidari.afgwomenedu@gmail.com"
            },

            en: {
                siteNameFa: "Rayan International University",
                siteNameEn: "Rayan International University",
                hasListBadge: "List",

                navHome:"Home",
                navAbout:"About",
                navOrg:"University Structure",
                navFaculties:"Faculties",
                navRegistration:"Registration",
                navContact:"Contact Us",
                mobileLang:"Language",

                heroEstablished:"Established 1402 - 2023",
                heroTitle:"Rayan International University",
                heroSubtitle:"Borderless education, building a bright future, based on scientific authenticity and sublime values, a vast horizon for researchers, thinkers, and distinguished individuals who create the prosperity of society and the advancement of humanity.",
                heroFreeWomen:"Women’s Bachelor registration is completely free",
                heroRegister:"Register Now",
                heroAbout:"About the University",

                statFaculty:"Academic Staff",
                statStudents:"Students",
                statFaculties:"Faculties",
                statStaff:"Administrative Staff",

                aboutBadge:"About",
                aboutTitle:"Rayan International University",
                aboutGoalTitle:"University Goal",
                aboutGoalP1:"Rayan International University is committed to serving the academic community by providing online higher education aligned with domestic conditions and academic standards, and by facilitating effective interaction between global scholars, elites of the Islamic world, and active international academic institutions in various fields of knowledge.",
                aboutGoalP2:"In line with the strategic plan and policies of Afghanistan’s Ministry of Higher Education and international academic centers, the university has aligned its programs toward fundamental transformations in knowledge and research and has delivered valuable services to date.",

                orgTitle:"Rayan International University Structure",
                orgPresident:"President & Deputies",
                orgBoard:"Board of Trustees",
                orgHeads:"Faculty Heads",
                orgPresidentRole:"University President",
                orgDeputies:"University Deputies",

                dep1:"Academic Deputy",
                dep2:"Student Affairs Deputy",
                dep3:"Administrative Deputy",
                dep4:"Financial Deputy",
                dep5:"Cultural Deputy",
                dep6:"International Affairs Deputy",
                dep7:"Research Deputy",

                boardTitle:"Board of Trustees",
                board1:"Chair of the Board",
                board2:"Board Member",
                board3:"Board Member",
                board4:"Board Member",
                board5:"Board Member",
                board6:"OIC Member",

                headsTitle:"Faculty Heads",
                head1:"Head of Law & Political Science",
                head2:"Head of Journalism",
                head3:"Head of Sharia",
                head4:"Head of Education",
                head5:"Head of Computer Science",
                head6:"Head of Economics",

                whyBadge:"Why Rayan University?",
                whyTitle:"Benefits of Studying at Rayan",
                whySub:"A university where education is a chance to build a better future",

                benefit1Title:"Free Tuition",
                benefit1Text:"Free Bachelor tuition for women",
                benefit2Title:"International Approach",
                benefit2Text:"Collaboration with reputable international universities and student exchange",
                benefit3Title:"Diverse Programs",
                benefit3Text:"10 faculties with programs at Bachelor and Master levels",
                benefit4Title:"Outstanding Professors",
                benefit4Text:"Highly qualified academic staff with PhD and Master degrees from top universities",

                glanceTitle:"Rayan at a Glance",
                glanceSub:"A snapshot of Rayan International University achievements",
                glance1:"Specialized academic staff",
                glance2:"Active students",
                glance3:"Specialized faculties",
                glance4:"Administrative staff",

                /* UPDATED GALLERY TEXTS */
                galleryTitle:"Rayan International University",
                gallerySub:"The Best University",
                galleryPrev:"Previous",
                galleryNext:"Next",

                /* FIX: registration faculty titles + degree labels */
                regFacLawTitle: "Faculty of Law & Political Science",
                regFacCSTitle: "Faculty of Computer Science",
                regFacEduTitle: "Faculty of Education",
                regFacPhilosophyTitle: "Faculty of Philosophy & Islamic Studies",
                regFacSocialTitle: "Faculty of Social Sciences",
                regFacWomenTitle: "Faculty of Women Studies",
                regFacLangTitle: "Faculty of Languages & Literature",
                regFacEconomyTitle: "Faculty of Economics",
                regFacShariaTitle: "Faculty of Sharia",
                regFacJournalismTitle: "Faculty of Journalism",
                degreeBachelor: "Bachelor",
                degreeMaster: "Master",

                /* FIX: people names */
                personPresidentName: "Dr. Ahmad Saadat",
                personDep1Name: "Dr. Mohammad Reza Rahimi",
                personDep2Name: "Eng. Arezo Noori",
                personDep3Name: "Prof. Safdari",
                personDep4Name: "Dr. Zahra Noori",
                personDep5Name: "Dr. Mohammad Taher Iqbali",
                personDep6Name: "Prof. Fayeqa Amin",
                personDep7Name: "Prof. Asif Maroof",
                personBoard1Name: "Dr. Hamidullah Mofid",
                personBoard2Name: "Prof. Pord Shahian",
                personBoard3Name: "Eng. Gholam Mohammad Fada",
                personBoard4Name: "Dr. Massoud Bakhtiari",
                personBoard5Name: "Prof. Leila Abadi",
                personBoard6Name: "Dr. Abdul Razzaq Luqman",
                personHead1Name: "Dr. Zabihullah Muradi",
                personHead2Name: "Prof. Kehgaday",
                personHead3Name: "Qazawatmal Waheedullah Farqiar",
                personHead4Name: "Prof. Rohina Ghiyasi",
                personHead5Name: "Eng. Fereydoun Karimi",
                personHead6Name: "Prof. Mohammad Jalal Mohammadi",

                visionTitle:"Vision",
                visionText:"Educating and nurturing young generations in a high-quality scientific and ethical environment at all levels to serve humanity, promote sustainable social, economic, and cultural development, and maintain active presence in the international arena through science and technology to achieve human prosperity.",
                missionTitle:"Mission",
                missionText:"Educating Afghans and advancing scientific research, producing knowledge and technology, and nurturing creative and committed scholars who, free from religious, regional, ethnic, and linguistic bias, contribute to rebuilding the country and serving humanity.",
                v2030Title:"Vision to 2030",
                v2030Text:"By 2030, Rayan International University will become a model university in the region and a leading, influential hub in virtual higher education, providing exceptional quality learning and nurturing students—especially women—who are knowledge-driven, skilled, and hopeful, transforming not only their personal futures but also the social and economic landscape of Afghanistan and the region.",
                v2030Card1:"A model university in the region",
                v2030Card2:"Global academic network",
                v2030Card3:"Research & Development",

                regTitle:"University Registration",
                regSub:"Registration methods at Rayan International University",
                regMethod1Title:"Method 1: Get the form manually",
                regMethod2Title:"Method 2: Online registration via direct links",
                regMethod2Text:"You can register directly in your desired faculty through the links below:",
                regBachelorLinks:"Bachelor Registration Links",

                facTitle:"Faculties & Programs",
                facSub:"10 faculties with Bachelor and Master programs",

                facLaw:"Law & Political Science",
                facCS:"Computer Science",
                facEdu:"Education",
                facPhilosophy:"Philosophy & Islamic Studies",
                facSocial:"Social Sciences",
                facWomen:"Women Studies",
                facSharia:"Sharia",
                facEconomy:"Economics",
                facLang:"Languages & Literature",
                facJournalism:"Journalism",

                f1:"Faculty of Education", f1p1:"Education - Bachelor & Master",
                f2:"Faculty of Computer Science", f2p1:"Software Engineering - Bachelor & Master",
                f3:"Faculty of Law & Political Science", f3p1:"Private Law - Bachelor & Master", f3p2:"Criminal Law - Bachelor & Master", f3p3:"Political Science - Bachelor & Master",
                f4:"Faculty of Women Studies", f4p1:"Women Studies - Bachelor & Master",
                f5:"Faculty of Social Sciences", f5p1:"Psychology - Bachelor & Master", f5p2:"Social Sciences - Bachelor & Master",
                f6:"Faculty of Philosophy & Islamic Studies", f6p1:"Philosophy - Bachelor & Master",
                f7:"Faculty of Sharia", f7p1:"Fiqh & Principles - Bachelor & Master",
                f8:"Faculty of Economics", f8p1:"Economics - Bachelor & Master",
                f9:"Faculty of Languages & Literature", f9p1:"Persian/Dari Literature - Bachelor & Master", f9p2:"English Language - Bachelor & Master",
                f10:"Faculty of Journalism", f10p1:"Journalism - Bachelor & Master",

                ctaTitle:"Ready to start your academic journey?",
                ctaP1:"Join 2000 students and 400 specialized academic staff at Rayan International University",
                ctaWomen:"For women: Bachelor registration is completely free",
                ctaF1:"Top professors", ctaF2:"Valid certificate", ctaF3:"Online learning",

                contactTitle:"Contact Us",
                contactSub:"For more information, registration, or any questions, contact us",
                contactAddressTitle:"Address",
                contactAddressValue:"Kabul, Afghanistan",
                contactPhoneTitle:"Phone",
                contactEmailTitle:"Email",
                contactSocialTitle:"Social Media",
                socialTelegram:"Telegram Channel",
                socialWhatsApp:"WhatsApp Channel",
                socialFacebook:"Facebook Page",

                womenBannerTitle:"Free registration for women",
                womenBannerText:"Women’s Bachelor registration is completely free",
                womenBannerBtn:"Register",

                formTitle:"Send your message",
                formName:"Full name",
                formEmail:"Email",
                formPhone:"Phone",
                formSubject:"Subject",
                formMessage:"Message",
                formSubmit:"Send via WhatsApp",

                footerAbout:"Rayan International University, with an Islamic and academic approach, educates responsible researchers and scholars.",
                footerQuick:"Quick Links",
                footerSelected:"Selected Faculties",
                footerContact:"Contact",
                footerMadeBy:"Built by: Engineer Fereydoun Karimi, Head of Computer Science Faculty",
                footerRules:"Terms",
                footerPrivacy:"Privacy",

                regMethod1Text:"Get the registration form from Telegram @Rayaniuni or the university WhatsApp channel, complete it, and email it to: saberahaidari.afgwomenedu@gmail.com"
            }
        };

        function applyLanguage(lang){
            window.__lang = lang;

            // helper class for mobile nav direction
            document.documentElement.classList.toggle('is-ltr', lang === 'en');

            if (lang === 'en'){
                document.documentElement.setAttribute('dir','ltr');
                document.documentElement.setAttribute('lang','en');
                document.body.style.direction = 'ltr';
            } else {
                document.documentElement.setAttribute('dir','rtl');
                document.documentElement.setAttribute('lang', lang === 'ps' ? 'ps' : 'fa');
                document.body.style.direction = 'rtl';
            }

            const dict = I18N[lang] || {};

            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (Object.prototype.hasOwnProperty.call(dict, key)) {
                    el.textContent = dict[key];
                } else if (Object.prototype.hasOwnProperty.call(BASE_TEXT, key)) {
                    el.textContent = BASE_TEXT[key];
                }
            });

            document.querySelectorAll('.lang-btn').forEach(b => {
                b.classList.toggle('active', b.getAttribute('data-lang') === lang);
            });

            if (lang === 'en'){
                document.getElementById('fullName').placeholder = "Enter your full name";
                document.getElementById('email').placeholder = "example@email.com";
                document.getElementById('phone').placeholder = "+93 XXX XXX XXX";
                document.getElementById('subject').placeholder = "Write the subject";
                document.getElementById('message').placeholder = "Write your message here...";
                document.querySelectorAll('.form-group input, .form-group textarea').forEach(x => {
                    x.style.textAlign = 'left';
                    x.style.direction = 'ltr';
                });
                document.querySelectorAll('.form-group label').forEach(x => x.style.textAlign = 'left');
            } else {
                document.getElementById('fullName').placeholder = (lang === 'ps') ? "خپل بشپړ نوم وليکئ" : "نام کامل خود را وارد کنید";
                document.getElementById('email').placeholder = "example@email.com";
                document.getElementById('phone').placeholder = "+93 XXX XXX XXX";
                document.getElementById('subject').placeholder = (lang === 'ps') ? "د پیغام موضوع وليکئ" : "موضوع پیام خود را بنویسید";
                document.getElementById('message').placeholder = (lang === 'ps') ? "خپل پیغام دلته وليکئ..." : "پیام خود را اینجا بنویسید...";
                document.querySelectorAll('.form-group input, .form-group textarea').forEach(x => {
                    x.style.textAlign = 'right';
                    x.style.direction = 'rtl';
                });
                document.querySelectorAll('.form-group label').forEach(x => x.style.textAlign = 'right');
            }
        }

        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
        });

        applyLanguage('fa');
        document.addEventListener('contextmenu', function(event) {
    event.preventDefault(); // جلوگیری از نمایش منوی راست‌کلیک
});
// استفاده از window به جای document برای پوشش کامل‌تر
// استفاده از true در انتهای کد (Capturing phase) باعث می‌شود کد شما قبل از هر دستور دیگری اجرا شود
window.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.keyCode === 83 || e.key === 's' || e.key === 'S')) {
        e.preventDefault(); // جلوگیری از رفتار پیش‌فرض
        e.stopPropagation(); // جلوگیری از پخش شدن رویداد
        e.stopImmediatePropagation(); // متوقف کردن فوری تمام اسکریپت‌های دیگر
        
        console.log("Save command blocked");
        return false;
    }
}, true); // این 'true' بسیار مهم است
// جلوگیری از انتخاب متن

// جلوگیری از درگ کردن (کشیدن) عکس‌ها و لینک‌ها
document.addEventListener('dragstart', function(e) {
    e.preventDefault();
});
window.addEventListener('keydown', function (e) {
    // بستن F12
    if (e.keyCode === 123) {
        e.preventDefault();
        return false;
    }
    // بستن Ctrl+Shift+I (Inspect)
    // بستن Ctrl+Shift+J (Console)
    // بستن Ctrl+U (View Source)
    if ((e.ctrlKey || e.metaKey) && (e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C') || e.key === 'u' || e.key === 'U')) {
        e.preventDefault();
        return false;
    }
}, true);
window.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'p' || e.key === 'P')) {
        e.preventDefault();
        alert("امکان پرینت این صفحه وجود ندارد.");
        return false;
    }
}, true);
 

  // ۱. جلوگیری از راست کلیک (برای اینکه گزینه View Source ظاهر نشود)
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
    });

    // ۲. جلوگیری از کلید Ctrl+U
    document.onkeydown = function(e) {
        if (e.ctrlKey && (e.keyCode === 85)) {
            return false;
        }
    };

    
    document.addEventListener('keydown', function (e) {
        // چک کردن کلید P همراه با Ctrl یا Command (برای مک)
        if ((e.ctrlKey || e.metaKey) && (e.key === 'p' || e.keyCode === 80)) {
            e.preventDefault(); // جلوگیری از باز شدن پنجره پرینت
            e.stopImmediatePropagation(); // جلوگیری از نفوذ به کدهای دیگر
        }
    }, true);
