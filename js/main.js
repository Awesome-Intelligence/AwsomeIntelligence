document.addEventListener('DOMContentLoaded', function () {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');

            if (targetId === '#') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: scrollBehavior });
                return;
            }

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: scrollBehavior,
                    block: 'start'
                });

                // 跳转链接需要把键盘焦点一并带到目标区域
                if (this.classList.contains('skip-link')) {
                    if (!targetElement.hasAttribute('tabindex')) {
                        targetElement.setAttribute('tabindex', '-1');
                    }
                    targetElement.focus({ preventScroll: true });
                }
            }
        });
    });

    // 返回顶部按钮功能
    const backToTopButton = document.querySelector('.back-to-top');

    if (backToTopButton) {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        };

        const scrollToTop = () => {
            window.scrollTo({
                top: 0,
                behavior: scrollBehavior
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        backToTopButton.addEventListener('click', scrollToTop);

        handleScroll();
    }

    // 滚动进度条
    const scrollProgress = document.querySelector('.scroll-progress');

    if (scrollProgress) {
        const updateProgress = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            scrollProgress.style.width = `${Math.min(100, Math.max(0, scrollPercent))}%`;
        };

        window.addEventListener('scroll', updateProgress, { passive: true });
        window.addEventListener('resize', updateProgress);
        updateProgress();
    }

    // Footer 社交按钮 - 二维码小浮窗（悬浮在按钮上方）
    const qrMap = {
        'wechat-official': { img: 'images/wechat-official-account.jpg', label: '微信公众号' },
        'wechat-channel': { img: 'images/wechat-channel.jpg', label: '视频号' },
        'xiaohongshu': { img: 'images/xiaohongshu-qr.png', label: '小红书' },
        'bilibili': { img: 'images/bilibili-qr.png', label: '哔哩哔哩' }
    };

    const qrTooltip = document.getElementById('qr-tooltip');
    const qrTooltipImg = document.getElementById('qr-tooltip-img');
    const qrTooltipLabel = document.getElementById('qr-tooltip-label');

    if (qrTooltip && qrTooltipImg && qrTooltipLabel) {
        let activeBtn = null;

        qrTooltipImg.addEventListener('load', () => {
            qrTooltipImg.hidden = false;
            qrTooltipLabel.textContent = qrTooltipLabel.dataset.label || '';
        });

        qrTooltipImg.addEventListener('error', () => {
            // 二维码资源缺失时给出明确文字，而不是显示破图
            qrTooltipImg.hidden = true;
            qrTooltipLabel.textContent = `${qrTooltipLabel.dataset.label || '二维码'}（二维码暂缺）`;
        });

        const closeTooltip = (returnFocus) => {
            qrTooltip.classList.remove('active');
            qrTooltip.setAttribute('aria-hidden', 'true');
            if (activeBtn) {
                activeBtn.setAttribute('aria-expanded', 'false');
                if (returnFocus) {
                    activeBtn.focus();
                }
                activeBtn = null;
            }
        };

        const positionTooltip = (btn) => {
            const rect = btn.getBoundingClientRect();
            const tooltipWidth = qrTooltip.offsetWidth;
            const gap = 10;
            let left = rect.left + rect.width / 2;

            if (left - tooltipWidth / 2 < 8) left = tooltipWidth / 2 + 8;
            if (left + tooltipWidth / 2 > window.innerWidth - 8) {
                left = window.innerWidth - tooltipWidth / 2 - 8;
            }

            qrTooltip.style.left = left + 'px';
            qrTooltip.style.bottom = (window.innerHeight - rect.top + gap) + 'px';
        };

        document.querySelectorAll('.social-circle').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();

                if (activeBtn === btn) {
                    closeTooltip(false);
                    return;
                }

                const data = qrMap[btn.dataset.qr];
                if (!data) return;

                if (activeBtn) {
                    activeBtn.setAttribute('aria-expanded', 'false');
                }

                qrTooltipLabel.dataset.label = data.label;
                qrTooltipLabel.textContent = data.label;
                // 加载完成前不显示旧二维码，避免切换时出现错误图像
                qrTooltipImg.hidden = true;
                qrTooltipImg.src = data.img;
                if (qrTooltipImg.complete && qrTooltipImg.naturalWidth > 0) {
                    qrTooltipImg.hidden = false;
                }
                qrTooltipImg.alt = data.label + '二维码';

                qrTooltip.classList.add('active');
                qrTooltip.setAttribute('aria-hidden', 'false');
                activeBtn = btn;
                btn.setAttribute('aria-expanded', 'true');

                requestAnimationFrame(() => positionTooltip(btn));
            });
        });

        document.addEventListener('click', (e) => {
            if (!qrTooltip.contains(e.target) && !e.target.closest('.social-circle')) {
                closeTooltip(false);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && qrTooltip.classList.contains('active')) {
                closeTooltip(true);
            }
        });

        window.addEventListener('scroll', () => {
            if (qrTooltip.classList.contains('active')) closeTooltip(false);
        }, { passive: true });

        window.addEventListener('resize', () => {
            if (qrTooltip.classList.contains('active')) closeTooltip(false);
        });
    }
});

