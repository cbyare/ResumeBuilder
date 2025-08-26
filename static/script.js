document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Mobile nav
    const navToggle = document.querySelector('.nav-toggle');
    const menu = document.getElementById('site-menu');
    if (navToggle && menu) {
        navToggle.addEventListener('click', () => {
            const isOpen = menu.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });
    }

    // Pricing toggle (only on index page)
    const billingToggle = document.getElementById('billing-toggle');
    const amounts = document.querySelectorAll('.price .amount');
    function updatePrices(isAnnual) {
        amounts.forEach((el) => {
            const monthly = el.getAttribute('data-monthly');
            const annual = el.getAttribute('data-annual');
            const value = isAnnual ? annual : monthly;
            if (value === '0') {
                el.textContent = '$0';
            } else {
                el.textContent = `$${value}`;
            }
        });
        document.querySelectorAll('.plan .period').forEach((el) => {
            if (
                el
                    .closest('.plan')
                    ?.querySelector('.amount')
                    ?.getAttribute('data-annual')
            ) {
                el.textContent = isAnnual ? '/mo (billed yearly)' : '/mo';
            }
        });
    }
    if (billingToggle) {
        billingToggle.addEventListener('change', (e) =>
            updatePrices(e.target.checked)
        );
    }

    // Carousel (only on index page)
    const track = document.querySelector('.carousel-track');
    const prevBtn = document.querySelector('.carousel .prev');
    const nextBtn = document.querySelector('.carousel .next');
    let index = 0;
    function showSlide(i) {
        const slides = document.querySelectorAll(
            '.carousel-track .testimonial'
        );
        if (!slides.length) return;
        index = (i + slides.length) % slides.length;
        track.scrollTo({ left: track.clientWidth * index, behavior: 'smooth' });
    }
    if (track && prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => showSlide(index - 1));
        nextBtn.addEventListener('click', () => showSlide(index + 1));
        setInterval(() => showSlide(index + 1), 6000);
    }

    // Hero form: allow default submit to /create (only on index page)
    const heroForm = document.getElementById('cta-form');
    if (heroForm && heroForm.getAttribute('action') === '/create') {
        heroForm.addEventListener('submit', () => {
            // let the browser navigate with query params
        });
    }

    // FAQ toggle (only on index page)
    document.querySelectorAll('.faq-item .faq-q').forEach((btn) => {
        btn.addEventListener('click', () =>
            btn.parentElement.classList.toggle('open')
        );
    });

    // Resume builder logic (only on create page)
    const resumeForm = document.getElementById('resume-form');
    const resumeTextarea = document.getElementById('resumeText');
    const livePreview = document.querySelector('.resume-page');

    if (resumeForm && resumeTextarea && livePreview) {
        // Function to populate the preview from parsed JSON data
        function populatePreview(data) {
            // Personal Info
            if (data.name !== null) {
                livePreview.querySelector(
                    '[data-bind="fullName"]'
                ).textContent = data.name || '';
            }
            if (data.headline !== null) {
                livePreview.querySelector('[data-bind="title"]').textContent =
                    data.headline || '';
            }
            if (data.summary !== null) {
                livePreview.querySelector('[data-bind="summary"]').textContent =
                    data.summary || '';
            }
            if (data.location !== null) {
                livePreview.querySelector(
                    '[data-bind="location"]'
                ).textContent = data.location || '';
            }

            if (data.contact) {
                if (data.contact.email !== null) {
                    livePreview.querySelector(
                        '[data-bind="email"]'
                    ).textContent = data.contact.email || '';
                }
                if (data.contact.phone !== null) {
                    livePreview.querySelector(
                        '[data-bind="phone"]'
                    ).textContent = data.contact.phone || '';
                }
                const websiteLink = livePreview.querySelector(
                    '[data-bind="website"]'
                );
                if (data.contact.website !== null) {
                    websiteLink.textContent = data.contact.website || '';
                    websiteLink.href = data.contact.website
                        ? `http://${data.contact.website}`
                        : '#';
                }
                const linkedinLink = livePreview.querySelector(
                    '[data-bind="linkedin"]'
                );
                if (data.contact.linkedin !== null) {
                    linkedinLink.textContent = data.contact.linkedin || '';
                    linkedinLink.href = data.contact.linkedin
                        ? `https://${data.contact.linkedin}`
                        : '#';
                }
            }

            // Skills
            const hardSkillsList = document.getElementById('hardSkills-list');
            if (hardSkillsList && data.skills) {
                hardSkillsList.innerHTML = data.skills
                    .map((skill) => `<li>${skill}</li>`)
                    .join('');
            }

            const softSkillsList = document.getElementById('softSkills-list');
            if (softSkillsList && data.skills) {
                softSkillsList.innerHTML = data.skills
                    .map((skill) => `<li>${skill}</li>`)
                    .join('');
            }

            // Languages - The provided JSON schema does not have a dedicated 'languages' field. Assuming it might be part of skills or not explicitly handled for now.
            // For now, I will keep the existing language list logic, but if the backend is not providing it, it will remain empty.
            const languagesList = document.getElementById('languages-list');
            if (languagesList && data.languages) {
                languagesList.innerHTML = data.languages
                    .map(
                        (lang) =>
                            `<li>${lang.language}${
                                lang.proficiency ? `: ${lang.proficiency}` : ''
                            }</li>`
                    )
                    .join('');
            }

            // Work Experience
            const expContainer = livePreview.querySelector('#exp-container');
            if (expContainer && data.work_experience) {
                expContainer.innerHTML = '';
                data.work_experience.forEach((exp) => {
                    const expItem = document.createElement('div');
                    expItem.className = 'experience-item';
                    expItem.innerHTML = `
                        <h4 data-bind="exp_title">${exp.position || ''}</h4>
                        <p class="company" data-bind="exp_company">${
                            exp.company || ''
                        }</p>
                        <p class="duration" data-bind="exp_duration">${
                            exp.start_date || ''
                        }${exp.end_date ? ` - ${exp.end_date}` : ''}</p>
                        <p class="location" data-bind="exp_location">${
                            exp.location || ''
                        }</p>
                        <ul class="bullets">${(exp.responsibilities || [])
                            .map((b) => `<li>${b}</li>`)
                            .join('')}</ul>
                    `;
                    expContainer.appendChild(expItem);
                });
            }

            // Certificates
            const certificatesList =
                document.getElementById('certificates-list');
            if (certificatesList && data.certifications) {
                certificatesList.innerHTML = data.certifications
                    .map(
                        (cert) =>
                            `<li>${cert.name}${
                                cert.issuer ? ` - ${cert.issuer}` : ''
                            }${cert.year ? ` - ${cert.year}` : ''}</li>`
                    )
                    .join('');
            }

            // Education
            const educationList = document.getElementById('education-list');
            if (educationList && data.education) {
                educationList.innerHTML = data.education
                    .map(
                        (edu) =>
                            `<li>${edu.degree}${
                                edu.institution ? ` - ${edu.institution}` : ''
                            }${
                                edu.graduation_year
                                    ? ` - ${edu.graduation_year}`
                                    : ''
                            }</li>`
                    )
                    .join('');
            }
        }

        resumeForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const resumeText = resumeTextarea.value;
            const submitButton = resumeForm.querySelector(
                'button[type="submit"]'
            );
            submitButton.disabled = true;
            submitButton.textContent = 'Generating...';
            livePreview.classList.add('loading'); // Add a class to dim or show a spinner over the preview
            try {
                const response = await fetch('/generate_resume', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ resume_text: resumeText }),
                });
                const data = await response.json();
                populatePreview(data);
            } catch (error) {
                console.error('Error generating resume preview:', error);
                alert(
                    'Failed to generate resume preview. Please check your input.'
                );
            } finally {
                submitButton.disabled = false;
                submitButton.textContent = 'Generate Preview';
                livePreview.classList.remove('loading');
            }
        });

        document.getElementById('btn-clear')?.addEventListener('click', () => {
            resumeTextarea.value = '';
            // Clear preview by populating with empty data structure
            populatePreview({
                personal_info: {},
                work_experience: [],
                education: [],
                skills: { hard_skills: [], soft_skills: [] },
                languages: [],
                certificates: [],
            });
        });

        // Populate initial email if present
        const urlParams = new URLSearchParams(window.location.search);
        const emailParam = urlParams.get('email');
        if (emailParam) {
            resumeTextarea.value = emailParam;
            // Automatically generate preview if email is pre-filled
            resumeForm.dispatchEvent(new Event('submit'));
        }
    }
});
