/* ==================== BOOK LOGIC (Turn Pages) ==================== */
const pageTurnBtn = document.querySelectorAll('.nextprev-btn');

pageTurnBtn.forEach((el, index) => {
    el.onclick = () => {
        const pageTurnId = el.getAttribute('data-page');
        const pageTurn = document.getElementById(pageTurnId);

        // پاکسازی خطاهای فرم هنگام تغییر صفحات
        if (pageTurnId === 'turn-2') {
            clearContactFormErrors();
        }

        if (pageTurn.classList.contains('turn')) {
            pageTurn.classList.remove('turn');
            setTimeout(() => {
                pageTurn.style.zIndex = 20 - index;
            }, 500);
        } else {
            pageTurn.classList.add('turn');
            setTimeout(() => {
                pageTurn.style.zIndex = 20 + index;
            }, 500);
        }
    }
});

// تابع پاکسازی خطاهای فرم
function clearContactFormErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    const inputs = document.querySelectorAll('.contact__input');
    
    errorMessages.forEach(error => {
        error.textContent = '';
        error.style.display = 'none';
    });
    
    inputs.forEach(input => {
        input.classList.remove('error');
    });
}

// تابع اعتبارسنجی فیلد
function validateField(field, errorElement) {
    const value = field.value.trim();
    
    if (!value) {
        let fieldName = field.getAttribute('name');
        let displayName = '';
        
        switch(fieldName) {
            case 'user_name':
                displayName = 'Name';
                break;
            case 'user_email':
                displayName = 'Email';
                break;
            case 'message':
                displayName = 'Message';
                break;
            default:
                displayName = 'This field';
        }
        
        errorElement.textContent = `${displayName} is required`;
        errorElement.style.display = 'block';
        field.classList.add('error');
        return false;
    }
    
    // اعتبارسنجی ایمیل
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            errorElement.textContent = 'Please enter a valid email address';
            errorElement.style.display = 'block';
            field.classList.add('error');
            return false;
        }
    }
    
    errorElement.textContent = '';
    errorElement.style.display = 'none';
    field.classList.remove('error');
    return true;
}

// Contact Me Button
const pages = document.querySelectorAll('.book-page.page-right');
const contactMeBtn = document.querySelector('.btn.contact-me');

contactMeBtn.onclick = () => {
    // پاکسازی خطاهای فرم هنگام کلیک روی Contact Me
    clearContactFormErrors();
    
    // فقط صفحات 1، 2 و 3 رو باز می‌کنیم تا به صفحه Contact برسیم
    const pagesToTurn = [pages[0], pages[1]]; // turn-1, turn-2, turn-3

    pagesToTurn.forEach((page, index) => {
        setTimeout(() => {
            page.classList.add('turn');
            setTimeout(() => {
                page.style.zIndex = 20 + index;
            }, 500);
        }, (index + 1) * 200 + 100)
    });

    resetTyping(); // پاکسازی متن قبلی (در صورت وجود)
    setTimeout(() => {
        startTyping();
    }, 1500);
}

// Reverse Index
let totalPages = pages.length;
let pageNumber = 0;

function reverseIndex() {
    pageNumber--;
    if (pageNumber < 0) {
        pageNumber = totalPages - 1;
    }
}

// Back Profile Button
const backProfileBtn = document.querySelector('.back-profile');

backProfileBtn.onclick = () => {
    // پاکسازی خطاهای فرم هنگام بازگشت به پروفایل
    clearContactFormErrors();
    
    pages.forEach((_, index) => {
        setTimeout(() => {
            reverseIndex();
            pages[pageNumber].classList.remove('turn');
            setTimeout(() => {
                reverseIndex();
                pages[pageNumber].style.zIndex = 10 + index;
            }, 500)
        }, (index + 1) * 200 + 100)
    })
}

// Opening Animation (MODIFIED: CLICK TO OPEN)
const coverRight = document.querySelector('.cover.cover-right');
const coverLeft = document.querySelector('.cover.cover-left'); // انتخاب جلد چپ
const bookContainer = document.querySelector('.book'); // انتخاب کانتینر صفحات

coverRight.onclick = () => {
    // پاکسازی خطاهای فرم هنگام باز کردن کتاب
    clearContactFormErrors();
    
    // 1. شروع چرخش جلد راست
    coverRight.classList.add('turn');

    // 2. نمایان کردن جلد چپ و صفحات (بلافاصله بعد از کلیک)
    coverLeft.classList.add('visible-element');
    bookContainer.classList.add('visible-element');

    // 3. تنظیم Z-Index جلد راست (برای رفتن به زیر)
    setTimeout(() => {
        coverRight.style.zIndex = -1;
    }, 800); 

    // 4. باز شدن صفحات به ترتیب
    pages.forEach((_, index) => {
        setTimeout(() => {
            reverseIndex();
            pages[pageNumber].classList.remove('turn');
            setTimeout(() => {
                reverseIndex();
                pages[pageNumber].style.zIndex = 10 + index;
            }, 500)
        }, (index + 1) * 200 + 100)
    });
};

/* ==================== EMAILJS LOGIC ==================== */
document.addEventListener("DOMContentLoaded", function () {
    emailjs.init("01DP55z4IT14nN_aQ");

    const contactForm = document.getElementById('contactForm');
    const contactSubmit = document.getElementById('contactSubmit');
    const nameInput = document.getElementById('user_name');
    const emailInput = document.getElementById('user_email');
    const messageInput = document.getElementById('message');
    
    // عناصر پیام خطا
    const nameError = document.querySelector('#user_name').parentElement.querySelector('.error-message');
    const emailError = document.querySelector('#user_email').parentElement.querySelector('.error-message');
    const messageError = document.querySelector('#message').parentElement.querySelector('.error-message');

    // اعتبارسنجی real-time برای هر فیلد
    if (nameInput) {
        nameInput.addEventListener('input', () => {
            validateField(nameInput, nameError);
        });
        
        nameInput.addEventListener('blur', () => {
            validateField(nameInput, nameError);
        });
    }
    
    if (emailInput) {
        emailInput.addEventListener('input', () => {
            validateField(emailInput, emailError);
        });
        
        emailInput.addEventListener('blur', () => {
            validateField(emailInput, emailError);
        });
    }
    
    if (messageInput) {
        messageInput.addEventListener('input', () => {
            validateField(messageInput, messageError);
        });
        
        messageInput.addEventListener('blur', () => {
            validateField(messageInput, messageError);
        });
    }

    if (contactSubmit) {
        contactSubmit.addEventListener('click', function (e) {
            e.preventDefault();
            
            // اعتبارسنجی همه فیلدها
            const isNameValid = validateField(nameInput, nameError);
            const isEmailValid = validateField(emailInput, emailError);
            const isMessageValid = validateField(messageInput, messageError);
            
            if (!isNameValid || !isEmailValid || !isMessageValid) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Validation Error',
                    text: 'Please fill in all fields correctly.',
                    showConfirmButton: true,
                    confirmButtonColor: '#3085d6',
                });
                return;
            }

            contactSubmit.classList.add('loading');
            contactSubmit.disabled = true;

            // تغییر متن دکمه به حالت لودینگ با آیکون چرخنده
            contactSubmit.innerHTML = "<i class='bx bx-loader-alt bx-spin' style='margin-right: 5px;'></i> Submitting...";

            emailjs.sendForm('service_19d6kpg', 'template_fruq6c6', contactForm)
                .then(() => {
                    Swal.fire({
                        icon: 'success',
                        title: 'Sent!',
                        text: 'Thank you for your feedback.',
                        showConfirmButton: false,
                        timer: 2000
                    });
                    contactSubmit.classList.remove('loading');
                    contactSubmit.disabled = false;

                    // بازگرداندن آیکون‌های اصلی (موشک کاغذی)
                    contactSubmit.innerHTML = `
                    <i class="bx bxs-paper-plane icon-default" style="margin-right: 5px;"></i>
                    <i class="bx bx-paper-plane icon-hover" style="margin-right: 5px;"></i>
                    Send Message
                `;
                    
                    // پاکسازی فرم و خطاها بعد از ارسال موفق
                    contactForm.reset();
                    clearContactFormErrors();
                })
                .catch((error) => {
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: 'Something went wrong. Please try again.',
                        showConfirmButton: false,
                        timer: 2000
                    });
                    contactSubmit.classList.remove('loading');
                    contactSubmit.disabled = false;

                    // بازگرداندن آیکون‌های اصلی در صورت خطا
                    contactSubmit.innerHTML = `
                    <i class="bx bxs-paper-plane icon-default" style="margin-right: 5px;"></i>
                    <i class="bx bx-paper-plane icon-hover" style="margin-right: 5px;"></i>
                    Send Message
                `;
                    console.error('EmailJS error:', error);
                });
        });
    }
});

/* ==================== PROJECT POPUP & SELECTION LOGIC ==================== */

// دیتای پروژه‌ها
const projects = {
    project1: {
        title: "Lugx Gaming",
        description: "A professional gaming store template built with modern web technologies.",
        cover: "assets/img/logo-lugx(1).jpg",
        media: ["assets/img/g1.png", "assets/img/gm1.mp4"]
    },
    project2: {
        title: "Online Game Shop",
        description: "Complete e-commerce solution for digital game assets.",
        cover: "assets/img/logo-ogs-1.png",
        media: ["assets/img/og1.png", "assets/img/ogm1.mp4"]
    },
    project3: {
        title: "Barista Cafe",
        description: "A beautiful cafe website design.",
        cover: "assets/img/coffee-beans-1.png",
        media: ["assets/img/cafe.png", "assets/img/mcafe.mp4"]
    },
    project4: {
        title: "Vue SPA",
        description: "Single Page Application using Vue.js.",
        cover: "assets/img/logo-vue-1.png",
        media: ["assets/img/vue.png", "assets/img/mvue.mp4"]
    },
    project5: {
        title: "Orkideh Sewing Machine Store",
        description: "Online store for buying, selling and repairing sewing machines and their accessories",
        cover: "assets/img/logo-sewing-1.png",
        media: ["assets/img/sewing.png", "assets/img/sewing1.mp4"]
    }
};

const popup = document.getElementById('projectPopup');
const popupTitle = document.querySelector('.popup__title');
const popupGallery = document.querySelector('.popup__gallery');
const popupDescription = document.querySelector('.popup__description');
const closePopup = document.querySelector('.popup__close');

// المان‌های مربوط به انتخاب پروژه
const mainImageContainer = document.getElementById('mainProjectImg');
const mainImageTag = mainImageContainer.querySelector('img');
const projectItems = document.querySelectorAll('.project-item');

// 1. منطق کلیک روی نام پروژه‌ها
projectItems.forEach(item => {
    item.addEventListener('click', () => {
        projectItems.forEach(el => el.classList.remove('active-project'));
        item.classList.add('active-project');

        const targetId = item.getAttribute('data-target');
        const projectData = projects[targetId];

        if (projectData) {
            mainImageContainer.setAttribute('data-project', targetId);

            mainImageTag.style.opacity = 0;
            setTimeout(() => {
                mainImageTag.src = projectData.cover;
                mainImageTag.style.opacity = 1;
            }, 200);
        }
    });
});

// 2. منطق باز کردن پاپ‌آپ با کلیک روی عکس اصلی
mainImageContainer.addEventListener('click', () => {
    const projectId = mainImageContainer.getAttribute('data-project');
    const project = projects[projectId];

    if (project) {
        popupTitle.textContent = project.title;
        popupDescription.textContent = project.description || "";
        popupGallery.innerHTML = '';

        project.media.forEach(mediaPath => {
            const isVideo = mediaPath.endsWith('.mp4') || mediaPath.endsWith('.webm') || mediaPath.endsWith('.ogg');

            if (isVideo) {
                const video = document.createElement('video');
                video.src = mediaPath;
                video.controls = true;
                video.className = 'popup__media';
                popupGallery.appendChild(video);
            } else {
                const img = document.createElement('img');
                img.src = mediaPath;
                img.className = 'popup__media';
                popupGallery.appendChild(img);
            }
        });

        popup.style.display = 'flex';
    }
});

// بستن پاپ‌آپ
if (closePopup) {
    closePopup.onclick = () => popup.style.display = 'none';
}

window.onclick = (e) => {
    if (e.target === popup) popup.style.display = 'none';
};

window.addEventListener('DOMContentLoaded', () => {
    const mainImg = document.querySelector('#mainProjectImg img');
    if (mainImg && projects.project1) {
        mainImg.src = projects.project1.cover;
    }
});

/* ==================== BUTTON ICON HOVER ANIMATION ==================== */
const callBtn = document.getElementById('callBtn');
const callIcon = document.getElementById('callIcon');
const contactBtn = document.getElementById('contactBtn');
const contactIcon = document.getElementById('contactIcon');

if (callBtn && callIcon) {
    callBtn.addEventListener('mouseenter', () => {
        callIcon.classList.replace('bxs-phone', 'bx-tada');
        callIcon.classList.add('bx-phone-call');
    });
    callBtn.addEventListener('mouseleave', () => {
        callIcon.classList.replace('bx-tada', 'bxs-phone');
        callIcon.classList.remove('bx-phone-call');
    });
}

if (contactBtn && contactIcon) {
    contactBtn.addEventListener('mouseenter', () => {
        contactIcon.classList.replace('bxs-envelope', 'bx-envelope-open');
    });
    contactBtn.addEventListener('mouseleave', () => {
        contactIcon.classList.replace('bx-envelope-open', 'bxs-envelope');
    });
}

/* ==================== TYPING EFFECT FOR PAGE 6 ==================== */
const typingElement = document.getElementById('typingText');
const textToType = "Thanks for watching My CV!🙏";
let typingTimeout;

function startTyping() {
    typingElement.textContent = '';
    clearTimeout(typingTimeout);
    let charIndex = 0;
    function type() {
        if (charIndex < textToType.length) {
            typingElement.textContent += textToType.charAt(charIndex);
            charIndex++;
            typingTimeout = setTimeout(type, 100);
        }
    }
    type();
}

function resetTyping() {
    clearTimeout(typingTimeout);
    if (typingElement) {
        typingElement.textContent = '';
    }
}

// وقتی دکمه Next زده می‌شود تا صفحه ۶ دیده شود
const btnRevealPage6 = document.querySelector('[data-page="turn-2"]:not(.back)');
if (btnRevealPage6) {
    btnRevealPage6.addEventListener('click', () => {
        resetTyping();
        setTimeout(() => {
            startTyping();
        }, 1000);
    });
}

// وقتی دکمه Back زده می‌شود تا صفحه ۶ مخفی شود
const btnHidePage6 = document.querySelector('.nextprev-btn.back[data-page="turn-2"]');
if (btnHidePage6) {
    btnHidePage6.addEventListener('click', () => {
        // ایجاد تاخیر در پاک شدن متن تا انیمیشن بسته شدن تمام شود
        setTimeout(() => {
            resetTyping();
        }, 1000);
    });
}

// دکمه بازگشت کلی به پروفایل
const btnResetAll = document.querySelector('.back-profile');
if (btnResetAll) {
    btnResetAll.addEventListener('click', () => {
        // پاکسازی خطاهای فرم
        clearContactFormErrors();
        
        // پاکسازی متن تایپینگ
        setTimeout(() => {
            resetTyping();
        }, 500);
    });
}