/* ========================================
   非遗进社区网站 - JavaScript交互脚本
   高级动效版本
   ======================================== */

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    initLoading();
    initSlider();
    initNavigation();
    initScrollReveal();
    initMessageForm();
    initParticles();
    initMouseGlow();
    initScrollProgress();
    initThemeToggle();
    initStatsCounter();
    initCardEffects();
    initRippleEffect();
    initParallax();
});

/* 加载动画 */
function initLoading() {
    const overlay = document.querySelector('.loading-overlay');
    if (overlay) {
        // 页面完全加载后隐藏加载动画
        window.addEventListener('load', function() {
            setTimeout(function() {
                overlay.classList.add('hidden');
                // 启用页面过渡
                document.body.classList.add('page-transition');
            }, 800);
        });
    }
}

/* 轮播图功能 */
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slider-dot');

    if (slides.length === 0) return;

    let currentSlide = 0;
    let slideInterval;

    // 显示指定幻灯片
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (dots[i]) dots[i].classList.remove('active');
        });

        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    }

    // 下一张幻灯片
    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    // 自动播放
    function startAutoPlay() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    // 停止自动播放
    function stopAutoPlay() {
        clearInterval(slideInterval);
    }

    // 点击圆点切换
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopAutoPlay();
            showSlide(index);
            startAutoPlay();
        });
    });

    // 初始化
    showSlide(0);
    startAutoPlay();

    // 鼠标悬停暂停
    const slider = document.querySelector('.hero-slider');
    if (slider) {
        slider.addEventListener('mouseenter', stopAutoPlay);
        slider.addEventListener('mouseleave', startAutoPlay);
    }
}

/* 导航功能 */
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-links a');

    // 滚动时导航栏效果
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(44, 44, 44, 0.95)';
            navbar.style.padding = '10px 50px';
        } else {
            navbar.style.background = 'linear-gradient(135deg, #8B4513, #D2691E)';
            navbar.style.padding = '15px 50px';
        }
    });

    // 平滑滚动到锚点
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 移动端菜单切换
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-links');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
}

/* 滚动显示动画 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if (revealElements.length === 0) return;

    function checkReveal() {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('revealed');
            }
        });
    }

    window.addEventListener('scroll', checkReveal);
    checkReveal(); // 初始检查
}

/* 留言表单功能 */
function initMessageForm() {
    const form = document.getElementById('messageForm');

    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const content = document.getElementById('content').value.trim();

        if (!name || !content) {
            alert('请填写完整信息');
            return;
        }

        // 创建留言
        const message = {
            name: name,
            content: content,
            time: new Date().toLocaleString('zh-CN')
        };

        // 保存到本地存储
        saveMessage(message);

        // 显示留言
        displayMessage(message);

        // 清空表单
        form.reset();

        // 提示成功
        alert('留言成功！感谢您的参与');
    });

    // 加载已有留言
    loadMessages();
}

/* 保存留言到本地存储 */
function saveMessage(message) {
    let messages = JSON.parse(localStorage.getItem('feiyiMessages') || '[]');
    messages.unshift(message);
    // 最多保存50条留言
    if (messages.length > 50) {
        messages = messages.slice(0, 50);
    }
    localStorage.setItem('feiyiMessages', JSON.stringify(messages));
}

/* 加载留言 */
function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('feiyiMessages') || '[]');
    messages.forEach(msg => displayMessage(msg));
}

/* 显示留言 */
function displayMessage(message) {
    const list = document.getElementById('messageList');
    if (!list) return;

    const item = document.createElement('div');
    item.className = 'message-item scroll-reveal';
    item.innerHTML = `
        <div class="message-header">
            <span class="message-author">${escapeHtml(message.name)}</span>
            <span class="message-time">${message.time}</span>
        </div>
        <div class="message-content">${escapeHtml(message.content)}</div>
    `;

    // 插入到列表开头
    list.insertBefore(item, list.firstChild);

    // 触发动画
    setTimeout(() => {
        item.classList.add('revealed');
    }, 100);
}

/* HTML转义防止XSS */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/* 非遗卡片点击效果 */
document.addEventListener('click', function(e) {
    const card = e.target.closest('.feiyi-card');
    if (card) {
        const url = card.dataset.url;
        if (url) {
            window.location.href = url;
        }
    }
});

/* 体验项目点击效果 */
document.addEventListener('click', function(e) {
    const item = e.target.closest('.experience-item');
    if (item) {
        const type = item.dataset.type;
        handleExperienceClick(type);
    }
});

function handleExperienceClick(type) {
    switch(type) {
        case 'ar':
            alert('AR体验功能即将上线，敬请期待！');
            break;
        case 'game':
            alert('互动小游戏即将上线，敬请期待！');
            break;
        case 'virtual':
            alert('虚拟展厅即将上线，敬请期待！');
            break;
        case 'diy':
            alert('DIY体验即将上线，敬请期待！');
            break;
    }
}

/* 图片懒加载 */
function initLazyLoad() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

/* 页面加载完成后初始化懒加载 */
window.addEventListener('load', initLazyLoad);

/* 返回顶部功能 */
function initBackToTop() {
    const btn = document.createElement('button');
    btn.id = 'backToTop';
    btn.innerHTML = '↑';
    btn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #8B4513, #D2691E);
        color: white;
        border: none;
        font-size: 1.5em;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 3px 15px rgba(0,0,0,0.2);
    `;

    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            btn.style.opacity = '1';
            btn.style.visibility = 'visible';
        } else {
            btn.style.opacity = '0';
            btn.style.visibility = 'hidden';
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 初始化返回顶部
document.addEventListener('DOMContentLoaded', initBackToTop);

/* ========================================
   高级动效功能
   ======================================== */

/* 粒子背景效果 */
function initParticles() {
    const container = document.querySelector('.particles-container');
    if (!container) return;

    // 创建粒子
    for (let i = 0; i < 30; i++) {
        createParticle(container);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    // 随机位置和大小
    const size = Math.random() * 6 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
    particle.style.animationDelay = Math.random() * 10 + 's';

    container.appendChild(particle);
}

/* 鼠标跟随光效 */
function initMouseGlow() {
    const glow = document.querySelector('.mouse-glow');
    if (!glow) return;

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // 平滑跟随
    function animateGlow() {
        glowX += (mouseX - glowX) * 0.1;
        glowY += (mouseY - glowY) * 0.1;

        glow.style.left = glowX + 'px';
        glow.style.top = glowY + 'px';

        requestAnimationFrame(animateGlow);
    }
    animateGlow();
}

/* 滚动进度条 */
function initScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) return;

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

/* 暗黑模式切换 */
function initThemeToggle() {
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;

    // 读取保存的主题
    const savedTheme = localStorage.getItem('feiyiTheme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        toggle.textContent = '☀️';
    }

    toggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');

        if (currentTheme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('feiyiTheme', 'light');
            toggle.textContent = '🌙';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('feiyiTheme', 'dark');
            toggle.textContent = '☀️';
        }
    });
}

/* 数据统计计数器 */
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');

    if (statNumbers.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(num => observer.observe(num));
}

function animateCounter(element) {
    const target = parseInt(element.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    function updateCounter() {
        current += step;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }

    updateCounter();
}

/* 卡片高级效果 */
function initCardEffects() {
    const cards = document.querySelectorAll('.feiyi-card');

    cards.forEach(card => {
        // 创建光晕元素
        const glow = document.createElement('div');
        glow.className = 'card-glow';
        card.appendChild(glow);

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // 更新光晕位置
            glow.style.left = x - 50 + 'px';
            glow.style.top = y - 50 + 'px';

            // 3D倾斜效果
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            glow.style.opacity = '0';
        });

        card.addEventListener('mouseenter', () => {
            glow.style.opacity = '1';
        });
    });
}

/* 涟漪点击效果 */
function initRippleEffect() {
    const buttons = document.querySelectorAll('.btn, .theme-toggle');

    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.className = 'ripple';

            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
            ripple.style.top = e.clientY - rect.top - size / 2 + 'px';

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });
}

/* 视差滚动效果 */
function initParallax() {
    const parallaxElements = document.querySelectorAll('.parallax-element');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        parallaxElements.forEach(el => {
            const speed = el.dataset.speed || 0.5;
            const yPos = -(scrollY * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    });
}

/* 打字机效果 */
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

/* 平滑滚动增强 */
function smoothScrollTo(target, duration = 1000) {
    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function easeInOutCubic(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t * t + b;
        t -= 2;
        return c / 2 * (t * t * t + 2) + b;
    }

    requestAnimationFrame(animation);
}

/* 图片懒加载增强 */
function initAdvancedLazyLoad() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;

                // 创建渐入效果
                img.style.opacity = '0';
                img.src = img.dataset.src;
                img.removeAttribute('data-src');

                img.onload = () => {
                    img.style.transition = 'opacity 0.5s ease';
                    img.style.opacity = '1';
                };

                observer.unobserve(img);
            }
        });
    }, { rootMargin: '50px' });

    images.forEach(img => imageObserver.observe(img));
}

/* 防抖函数 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/* 节流函数 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
