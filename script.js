/**
 * Pongpawee Pongngam - Resume JavaScript
 * สคริปต์สำหรับเว็บไซต์ Resume
 * เพิ่มความสามารถและเอฟเฟกต์ต่างๆ
 */

// ============================================
// DOM Content Loaded Event
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // เริ่มต้นฟังก์ชันทั้งหมด
    initSkillBars();
    initSmoothScroll();
    initScrollAnimations();
    initContactCards();
});

/**
 * เอฟเฟกต์แถบทักษะ (Skill Bars)
 * แสดงแถบความก้าวหน้าเมื่อเลื่อนมาถึง
 */
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    // สร้าง Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const progress = bar.style.getPropertyValue('--progress');
                
                // เพิ่ม class เพื่อเริ่มแอนิเมชัน
                bar.style.width = progress;
                
                // หยุด observe หลังจากแสดงแล้ว
                observer.unobserve(bar);
            }
        });
    }, {
        threshold: 0.5 // เริ่มทำงานเมื่อ 50% ของ element แสดงใน viewport
    });
    
    // Observe แต่ละ skill bar
    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

/**
 * Smooth Scroll สำหรับลิงก์ภายในหน้า
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // ตรวจสอบว่าไม่ใช่ #
            if (href !== '#') {
                e.preventDefault();
                
                const target = document.querySelector(href);
                
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

/**
 * Scroll Animations
 * เพิ่มเอฟเฟกต์แสดงขึ้นมาเมื่อเลื่อนหน้า
 */
function initScrollAnimations() {
    // เลือก elements ที่ต้องการเพิ่มเอฟเฟกต์
    const animatedElements = document.querySelectorAll('.section');
    
    // สร้าง observer
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe แต่ละ section
    animatedElements.forEach(section => {
        section.classList.add('animate-on-scroll');
        scrollObserver.observe(section);
    });
}

/**
 * Contact Cards Interactions
 * เพิ่มเอฟเฟกต์พิเศษสำหรับการ์ดติดต่อ
 */
function initContactCards() {
    const contactCards = document.querySelectorAll('.contact-card');
    
    contactCards.forEach(card => {
        // เอฟเฟกต์เมื่อ hover (CSS จัดการส่วนใหญ่แล้ว)
        // เพิ่มเสียงเอฟเฟกต์สำหรับ mobile
        card.addEventListener('click', function(e) {
            // สำหรับ contact card ที่เป็น link
            if (this.tagName === 'A') {
                const href = this.getAttribute('href');
                
                // ถ้าเป็น tel: หรือ mailto: ให้ทำงานปกติ
                if (href && (href.startsWith('tel:') || href.startsWith('mailto:'))) {
                    return true;
                }
            }
        });
    });
}

/**
 * Dynamic Year Update
 * อัปเดตปีปัจจุบันใน footer
 */
function updateYear() {
    const footerYear = document.querySelector('.footer .container p:first-child');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.innerHTML = `&copy; ${currentYear} Pongpawee Pongngam. All rights reserved.`;
    }
}

/**
 * Print Functionality
 * ฟังก์ชันสำหรับพิมพ์ resume
 */
function printResume() {
    window.print();
}

// เรียกใช้ฟังก์ชันอัปเดตปี
updateYear();

/**
 * Optional: เพิ่ม Console Message
 * แสดงข้อความต้อนรับสำหรับนักพัฒนา
 */
console.log('%c🎉 Welcome to Pongpawee Pongngam\'s Resume!', 'color: #2563eb; font-size: 16px; font-weight: bold;');
console.log('%c💼 Built with pure HTML, CSS, and JavaScript', 'color: #64748b; font-size: 12px;');
console.log('%c📧 Contact: pongpawee.pongngam@gmail.com', 'color: #06b6d4; font-size: 12px;');
