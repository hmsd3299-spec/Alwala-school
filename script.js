// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Background slideshow - للقسم البطل فقط
    const backgrounds = [
        'school.jpg',    
        'school1.jpg',
        'school2.jpg',
        'school3.jpg',
        'school4.jpg',
        'school5.jpg',
        'school6.jpg', 
        'school7.jpg',  
    ];
   
    // تحميل الصور مسبقاً لتحسين الأداء
    function preloadImages(urls) {
        urls.forEach(url => {
            const img = new Image();
            img.src = url;
        });
    }
   
    // تحميل الصور مسبقاً
    preloadImages(backgrounds);
   
    let currentBackgroundIndex = 0;
    const heroSection = document.getElementById('animated-hero');
   
    // تعيين الخلفية الأولى مباشرة إذا كان القسم موجوداً
    if (heroSection && backgrounds.length > 0) {
        heroSection.style.backgroundImage = `url('${backgrounds[0]}')`;
        heroSection.style.backgroundSize = 'cover';
        heroSection.style.backgroundPosition = 'center';
        heroSection.style.backgroundRepeat = 'no-repeat';
        heroSection.style.transition = 'background-image 1s ease-in-out';
    }
   
    function changeHeroBackground() {
        if (!heroSection || backgrounds.length === 0) return;
       
        currentBackgroundIndex = (currentBackgroundIndex + 1) % backgrounds.length;
       
        // تأثير تغيير سلس للخلفية
        heroSection.style.opacity = '0.8';
       
        setTimeout(() => {
            heroSection.style.backgroundImage = `url('${backgrounds[currentBackgroundIndex]}')`;
            heroSection.style.opacity = '1';
        }, 600);
    }
   
    // تغيير الخلفية كل 8 ثوانٍ فقط إذا كان هناك أكثر من صورة
    if (backgrounds.length > 1) {
        setInterval(changeHeroBackground, 5000);
    }
   
    // إزالة الخلفية المتحركة من body بالكامل
    document.body.style.backgroundImage = 'none';
    document.body.style.backgroundColor = '#ffffff';

    // Modal functionality
    const modal = document.getElementById('modal');
    const loginBtn = document.getElementById('loginBtn');
    const closeBtn = document.querySelector('.close');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabForms = document.querySelectorAll('.tab-form');
  
    // Open modal
    if (loginBtn) {
        loginBtn.onclick = function() {
            modal.style.display = 'block';
            activateTab('enroll');
        }
    }
  
    // Close modal
    if (closeBtn) {
        closeBtn.onclick = function() {
            modal.style.display = 'none';
        }
    }
  
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    }
  
    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            activateTab(btn.dataset.tab);
        });
    });
  
    function activateTab(tabName) {
        tabBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.tab === tabName) {
                btn.classList.add('active');
            }
        });
      
        tabForms.forEach(form => {
            form.classList.remove('active');
            if (form.id.includes(tabName)) {
                form.classList.add('active');
            }
        });
    }
  
    // Form validation and submission
    const enrollForm = document.getElementById('enrollForm');
    const loginForm = document.getElementById('loginForm');
    const contactForm = document.getElementById('contactForm');
    const admissionForm = document.getElementById('admissionForm');
    const toast = document.getElementById('toast');
  
    if (enrollForm) {
        enrollForm.addEventListener('submit', function(e) {
            e.preventDefault();
          
            const studentName = document.getElementById('studentName').value;
            const parentName = document.getElementById('parentName').value;
            const parentEmail = document.getElementById('parentEmail').value;
            const parentPhone = document.getElementById('parentPhone').value;
            const gradeLevel = document.getElementById('gradeLevel').value;
            const birthDate = document.getElementById('birthDate').value;
          
            if (!studentName || !parentName || !parentEmail || !parentPhone || !gradeLevel || !birthDate) {
                showToast('يرجى ملء جميع الحقول', 'error');
                return;
            }
          
            if (!isValidEmail(parentEmail)) {
                showToast('الرجاء إدخال بريد إلكتروني صحيح', 'error');
                return;
            }
          
            // Simulate enrollment
            showToast('تم استلام طلب تسجيل ابنك بنجاح! سنقوم بالرد عليك خلال 48 ساعة.', 'success');
            setTimeout(() => {
                modal.style.display = 'none';
                enrollForm.reset();
                activateTab('enroll');
            }, 2000);
        });
    }
  
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
          
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
          
            if (!email || !password) {
                showToast('يرجى ملء جميع الحقول', 'error');
                return;
            }
          
            if (!isValidEmail(email)) {
                showToast('الرجاء إدخال بريد إلكتروني صحيح', 'error');
                return;
            }
          
            // Simulate login
            showToast('تم تسجيل الدخول بنجاح!', 'success');
            setTimeout(() => {
                modal.style.display = 'none';
                loginForm.reset();
                activateTab('enroll');
            }, 1500);
        });
    }
  
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('تم إرسال رسالتك بنجاح! سنقوم بالرد عليك خلال 24 ساعة.', 'success');
            setTimeout(() => {
                contactForm.reset();
            }, 1500);
        });
    }
  
    if (admissionForm) {
        admissionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('تم استلام طلب التسجيل بنجاح! سنقوم بالاتصال بك خلال 48 ساعة.', 'success');
            setTimeout(() => {
                admissionForm.reset();
            }, 1500);
        });
    }
  
    // Toast notification
    function showToast(message, type = 'info') {
        if (!toast) return;
       
        toast.textContent = message;
        toast.className = 'toast show';
      
        // Set color based on type
        if (type === 'success') {
            toast.style.backgroundColor = '#10b981';
        } else if (type === 'error') {
            toast.style.backgroundColor = '#ef4444';
        } else {
            toast.style.backgroundColor = '#6366f1';
        }
      
        setTimeout(() => {
            toast.className = 'toast';
        }, 3000);
    }
  
    // Helper functions
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function checkMobile() {
        if (window.innerWidth <= 768) {
            document.body.classList.remove('mobile');
        }
    }
   
    window.addEventListener('load', checkMobile);
    window.addEventListener('resize', checkMobile);
});
