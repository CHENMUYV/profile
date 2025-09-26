// DOM操作示例和交互功能

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM已加载完成');
    
    // 初始化所有功能
    initMobileMenu();
    initScrollEffects();
    initSkillBars();
    initFormValidation();
    initSmoothScroll();
    initLanguageSwitcher();
});

// 移动端菜单切换
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            console.log('移动端菜单切换');
        });

        // 点击导航链接时关闭菜单
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// 平滑滚动到指定部分
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        console.log(`滚动到 ${sectionId} 部分`);
    }
}

// 初始化平滑滚动
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
}

// 滚动效果
function initScrollEffects() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // 导航栏滚动效果
        if (navbar) {
            if (scrollTop > 100) {
                navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
            } else {
                navbar.style.backgroundColor = '#fff';
                navbar.style.backdropFilter = 'none';
            }
        }

        // 显示/隐藏导航栏
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            // 向下滚动
            if (navbar) {
                navbar.style.transform = 'translateY(-100%)';
            }
        } else {
            // 向上滚动
            if (navbar) {
                navbar.style.transform = 'translateY(0)';
            }
        }
        
        lastScrollTop = scrollTop;
    });
}

// 技能条动画
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.style.width;
                progressBar.style.width = '0%';
                
                setTimeout(() => {
                    progressBar.style.width = width;
                }, 200);
                
                console.log('技能条动画触发');
            }
        });
    }, observerOptions);

    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

// 表单验证和提交处理
function initFormValidation() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        const inputs = contactForm.querySelectorAll('input, textarea');
        
        // 实时验证
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validateField(this);
                }
            });
        });
    }
}

// 验证单个字段
function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';

    // 移除之前的错误状态
    field.classList.remove('error');
    removeErrorMessage(field);

    // 验证规则
    if (value === '') {
        isValid = false;
        errorMessage = '此字段不能为空';
    } else if (fieldName === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = '请输入有效的邮箱地址';
        }
    } else if (fieldName === 'name' && value.length < 2) {
        isValid = false;
        errorMessage = '姓名至少需要2个字符';
    } else if (fieldName === 'subject' && value.length < 5) {
        isValid = false;
        errorMessage = '主题至少需要5个字符';
    } else if (fieldName === 'message' && value.length < 10) {
        isValid = false;
        errorMessage = '消息至少需要10个字符';
    }

    if (!isValid) {
        field.classList.add('error');
        showErrorMessage(field, errorMessage);
    }

    return isValid;
}

// 显示错误消息
function showErrorMessage(field, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.color = '#dc3545';
    errorDiv.style.fontSize = '14px';
    errorDiv.style.marginTop = '5px';
    
    field.parentNode.appendChild(errorDiv);
}

// 移除错误消息
function removeErrorMessage(field) {
    const errorMessage = field.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

// 处理表单提交
function handleSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const inputs = form.querySelectorAll('input, textarea');
    
    // 验证所有字段
    let isFormValid = true;
    inputs.forEach(input => {
        if (!validateField(input)) {
            isFormValid = false;
        }
    });
    
    if (isFormValid) {
        // 模拟提交过程
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        submitButton.textContent = '发送中...';
        submitButton.disabled = true;
        
        // 模拟API调用
        setTimeout(() => {
            // 显示成功消息
            showSuccessMessage('消息发送成功！我会尽快回复您。');
            
            // 重置表单
            form.reset();
            
            // 恢复按钮状态
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            
            console.log('表单提交成功', Object.fromEntries(formData));
        }, 2000);
    } else {
        console.log('表单验证失败');
    }
}

// 显示成功消息
function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;
    successDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(successDiv);
    
    // 3秒后自动移除
    setTimeout(() => {
        successDiv.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            successDiv.remove();
        }, 300);
    }, 3000);
}

// 项目卡片动画
function initProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    projectCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
}

// 添加CSS动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .error {
        border-color: #dc3545 !important;
    }
    
    .error-message {
        animation: fadeIn 0.3s ease;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(style);

// 页面加载完成后初始化项目卡片动画
window.addEventListener('load', function() {
    initProjectCards();
    console.log('页面加载完成，所有功能已初始化');
});

// 工具函数：防抖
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

// 工具函数：节流
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// 导出函数供全局使用
window.scrollToSection = scrollToSection;
window.handleSubmit = handleSubmit;

// 多语言支持
const translations = {
    zh: {
        nav_home: '首页',
        nav_about: '关于我',
        nav_projects: '项目',
        nav_contact: '联系我',
        hero_title: 'Python开发者',
        hero_desc1: '专注于消息中间件、实时数据处理、高可用架构设计',
        hero_desc2: '喜欢Rust、幸运星、孤独摇滚、摇曳露营',
        about_title: '关于我',
        about_intro: '我是一名经验丰富的Python开发者，专注于构建高性能、可扩展的系统架构。',
        about_hobby: '在技术之外，我喜欢探索Rust语言，享受动漫文化，特别是《幸运星》、《孤独摇滚》和《摇曳露营》等作品。',
        experience_title: '专业经历',
        achievements_title: '个人成就',
        skills_title: '技能专长',
        projects_title: '我的项目',
        contact_title: '联系我',
        contact_info: '联系方式',
        contact_form: '发送消息',
        contact_name: '姓名',
        contact_email: '邮箱',
        contact_subject: '主题',
        contact_message: '消息',
        contact_send: '发送消息',
        contact_web: '个人网页',
        contact_mail: '邮箱',
        contact_wechat: '微信',
        contact_address: '地址',
        contact_linkedin: 'LinkedIn',
        contact_github: 'GitHub',
        footer_copyright: 'Python开发者. 保留所有权利.',
        project1_title: '分布式消息中间件',
        project1_desc: '基于Python开发的高性能消息队列系统，支持百万级并发，具备高可用性和容错机制。',
        project2_title: '实时数据处理平台',
        project2_desc: '使用Python和Next.js构建的实时数据流处理系统，支持毫秒级数据分析和可视化展示。',
        project3_title: '高可用架构监控系统',
        project3_desc: '基于Rust和Python开发的分布式系统监控平台，提供实时健康检查和自动故障恢复。',
        view_demo: '查看演示',
        view_code: '源代码',
        timeline_edu: '清华大学，计算机科学与技术 本科',
        timeline_master: '斯坦福大学，计算机科学 硕士',
        timeline_google: 'Google，软件工程师',
        timeline_openai: 'OpenAI，软件工程师',
        achievement1: '清华大学优秀毕业生',
        achievement2: '微软MVP',
        achievement3: '华为开发者认证'
    },
    en: {
        nav_home: 'Home',
        nav_about: 'About',
        nav_projects: 'Projects',
        nav_contact: 'Contact',
        hero_title: 'Python Developer',
        hero_desc1: 'Specializing in message middleware, real-time data processing, and high-availability architecture design',
        hero_desc2: 'Enjoy Rust, Lucky Star, Bocchi the Rock, and Laid-Back Camp',
        about_title: 'About Me',
        about_intro: 'I am an experienced Python developer focused on building high-performance, scalable system architectures.',
        about_hobby: 'Beyond technology, I enjoy exploring Rust language and anime culture, especially works like Lucky Star, Bocchi the Rock, and Laid-Back Camp.',
        experience_title: 'Professional Experience',
        achievements_title: 'Achievements',
        skills_title: 'Skills',
        projects_title: 'My Projects',
        contact_title: 'Contact Me',
        contact_info: 'Contact Information',
        contact_form: 'Send Message',
        contact_name: 'Name',
        contact_email: 'Email',
        contact_subject: 'Subject',
        contact_message: 'Message',
        contact_send: 'Send Message',
        contact_web: 'Personal Website',
        contact_mail: 'Email',
        contact_wechat: 'WeChat',
        contact_address: 'Address',
        contact_linkedin: 'LinkedIn',
        contact_github: 'GitHub',
        footer_copyright: 'Python Developer. All rights reserved.',
        project1_title: 'Distributed Message Middleware',
        project1_desc: 'High-performance message queue system developed with Python, supporting millions of concurrent connections with high availability and fault tolerance.',
        project2_title: 'Real-time Data Processing Platform',
        project2_desc: 'Real-time data stream processing system built with Python and Next.js, supporting millisecond-level data analysis and visualization.',
        project3_title: 'High-Availability Architecture Monitoring System',
        project3_desc: 'Distributed system monitoring platform developed with Rust and Python, providing real-time health checks and automatic fault recovery.',
        view_demo: 'View Demo',
        view_code: 'Source Code',
        timeline_edu: 'Tsinghua University, Computer Science & Technology Bachelor',
        timeline_master: 'Stanford University, Computer Science Master',
        timeline_google: 'Google, Software Engineer',
        timeline_openai: 'OpenAI, Software Engineer',
        achievement1: 'Tsinghua University Outstanding Graduate',
        achievement2: 'Microsoft MVP',
        achievement3: 'Huawei Developer Certification'
    }
};

let currentLang = 'zh';

// 初始化语言切换器
function initLanguageSwitcher() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    // 从本地存储获取语言偏好
    const savedLang = localStorage.getItem('preferred-language');
    if (savedLang && translations[savedLang]) {
        currentLang = savedLang;
    }
    
    // 设置初始语言状态
    updateLanguageButtons();
    updatePageLanguage();
    
    // 绑定语言切换事件
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            switchLanguage(this.dataset.lang);
        });
    });
}

// 切换语言函数
function switchLanguage(lang) {
    if (lang === currentLang) return;
    
    currentLang = lang;
    
    // 更新语言按钮状态
    updateLanguageButtons();
    
    // 更新页面文本
    updatePageLanguage();
    
    // 保存语言偏好
    localStorage.setItem('preferred-language', lang);
    
    console.log(`语言切换到: ${lang}`);
}

// 更新语言按钮状态
function updateLanguageButtons() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
}

// 更新页面语言
function updatePageLanguage() {
    const t = translations[currentLang];
    
    // 导航栏
    document.querySelector('a[href="#home"]').textContent = t.nav_home;
    document.querySelector('a[href="#about"]').textContent = t.nav_about;
    document.querySelector('a[href="#projects"]').textContent = t.nav_projects;
    document.querySelector('a[href="#contact"]').textContent = t.nav_contact;
    
    // 英雄区域
    document.querySelector('.hero h2').textContent = t.hero_title;
    document.querySelectorAll('.hero p')[0].textContent = t.hero_desc1;
    document.querySelectorAll('.hero p')[1].textContent = t.hero_desc2;
    
    // 关于我部分
    document.querySelector('#about h2').textContent = t.about_title;
    document.querySelectorAll('.personal-info p')[0].textContent = t.about_intro;
    document.querySelectorAll('.personal-info p')[1].textContent = t.about_hobby;
    document.querySelector('.timeline h3').textContent = t.experience_title;
    document.querySelector('.achievements h3').textContent = t.achievements_title;
    document.querySelector('#about .skills h3').textContent = t.skills_title;
    
    // 时间线
    document.querySelectorAll('.timeline-content p')[0].textContent = t.timeline_edu;
    document.querySelectorAll('.timeline-content p')[1].textContent = t.timeline_master;
    document.querySelectorAll('.timeline-content p')[2].textContent = t.timeline_google;
    document.querySelectorAll('.timeline-content p')[3].textContent = t.timeline_openai;
    
    // 成就
    document.querySelectorAll('.achievement-item')[0].textContent = '🏆 ' + t.achievement1;
    document.querySelectorAll('.achievement-item')[1].textContent = '🏅 ' + t.achievement2;
    document.querySelectorAll('.achievement-item')[2].textContent = '🎯 ' + t.achievement3;
    
    // 项目部分
    document.querySelector('#projects h2').textContent = t.projects_title;
    document.querySelectorAll('.project-info h3')[0].textContent = t.project1_title;
    document.querySelectorAll('.project-info p')[0].textContent = t.project1_desc;
    document.querySelectorAll('.project-info h3')[1].textContent = t.project2_title;
    document.querySelectorAll('.project-info p')[1].textContent = t.project2_desc;
    document.querySelectorAll('.project-info h3')[2].textContent = t.project3_title;
    document.querySelectorAll('.project-info p')[2].textContent = t.project3_desc;
    
    // 项目按钮
    document.querySelectorAll('.project-links .btn-primary').forEach(btn => {
        btn.textContent = t.view_demo;
    });
    document.querySelectorAll('.project-links .btn-secondary').forEach(btn => {
        btn.textContent = t.view_code;
    });
    
    // 联系部分
    document.querySelector('#contact h2').textContent = t.contact_title;
    document.querySelector('.contact-info h3').textContent = t.contact_info;
    document.querySelector('.contact-form h3').textContent = t.contact_form;
    
    // 联系信息
    document.querySelectorAll('.contact-item strong')[0].textContent = '🌐 ' + t.contact_web + '：';
    document.querySelectorAll('.contact-item strong')[1].textContent = '📧 ' + t.contact_mail + '：';
    document.querySelectorAll('.contact-item strong')[2].textContent = '📱 ' + t.contact_wechat + '：';
    document.querySelectorAll('.contact-item strong')[3].textContent = '📍 ' + t.contact_address + '：';
    document.querySelectorAll('.contact-item strong')[4].textContent = '💼 ' + t.contact_linkedin + '：';
    document.querySelectorAll('.contact-item strong')[5].textContent = '🐙 ' + t.contact_github + '：';
    
    // 表单标签
    document.querySelector('label[for="name"]').textContent = t.contact_name;
    document.querySelector('label[for="email"]').textContent = t.contact_email;
    document.querySelector('label[for="subject"]').textContent = t.contact_subject;
    document.querySelector('label[for="message"]').textContent = t.contact_message;
    document.querySelector('.contact-form button[type="submit"]').textContent = t.contact_send;
    
    // 页脚
    document.querySelector('footer p').textContent = `© 2024 ${t.footer_copyright}`;
}

console.log('main.js 加载完成');