/* ========================================
   非遗进社区网站 - JavaScript交互脚本
   ======================================== */

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    initSlider();
    initNavigation();
    initScrollReveal();
    initMessageForm();
});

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
