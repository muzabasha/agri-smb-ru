// App.js - Main application initialization with PERMANENT tab system

class App {
    constructor() {
        this.init();
    }

    init() {
        // Build sidebar navigation
        this.buildNavigation();

        // Populate Home Page Module Directory
        this.renderHomeModules();

        // Setup theme toggle
        this.setupThemeToggle();

        // Setup PERMANENT tab system (event delegation)
        this.setupTabsPermanent();

        // Initialize progress UI
        progressTracker.updateUI();

        // Setup Mobile Menu
        this.setupMobileMenu();

        // Setup Sidebar Toggle (desktop/tablet)
        this.setupSidebarToggle();

        // Setup Back-to-Top button
        this.setupBackToTop();

        // Log initialization
        console.log('🌾 Agri-LMS initialized successfully!');
    }

    buildNavigation() {
        const navContainer = document.getElementById('courseNav');
        if (!navContainer) return;

        // Top controls: Home link + Topic search
        const topControls = document.createElement('div');
        topControls.className = 'sidebar-top-controls';
        topControls.innerHTML = `
            <a href="#home" id="sidebarHomeBtn" class="sidebar-home-btn">
                <i class="fas fa-home"></i>
                <span>Home / Dashboard</span>
            </a>
            <div class="sidebar-search-wrap">
                <i class="fas fa-search"></i>
                <input type="text" id="sidebarSearchInput" class="sidebar-search-input" placeholder="Search topics & projects..." aria-label="Search topics">
            </div>
        `;
        navContainer.appendChild(topControls);

        // Use comprehensive structure if available, otherwise fallback
        const structure = (typeof comprehensiveCourseStructure !== 'undefined')
            ? comprehensiveCourseStructure
            : courseContent;

        try {
            structure.modules.forEach(module => {
                const moduleDiv = document.createElement('div');
                moduleDiv.className = 'module-item';

                const moduleHeader = document.createElement('div');
                moduleHeader.className = 'module-header clickable-module';
                moduleHeader.innerHTML = `
                <div class="header-content">
                    <i class="fas ${module.icon || 'fa-book'}"></i>
                    <span>${module.title}</span>
                </div>
                <i class="fas fa-chevron-down toggle-icon" title="Expand/Collapse topics"></i>
            `;

                const topicList = document.createElement('ul');
                topicList.className = 'topic-list';

                // Toggle collapse when clicking chevron; navigate to overview when clicking title
                const toggleIcon = moduleHeader.querySelector('.toggle-icon');
                toggleIcon.addEventListener('click', (e) => {
                    e.stopPropagation();
                    topicList.classList.toggle('collapsed');
                    toggleIcon.classList.toggle('rotated');
                });

                moduleHeader.addEventListener('click', () => {
                    window.location.hash = `module-${module.id}`;
                });

                moduleDiv.appendChild(moduleHeader);

                module.topics.forEach(topic => {
                    if (topic.isActivity) return; // Skip activity markers

                    const topicItem = document.createElement('li');
                    topicItem.className = 'topic-item';

                    const topicLink = document.createElement('a');
                    topicLink.href = `#${topic.id}`;
                    topicLink.className = 'topic-link';
                    topicLink.setAttribute('data-topic', topic.id);

                    const progress = progressTracker.isComplete(topic.id);
                    if (progress) {
                        topicLink.classList.add('completed');
                    }

                    topicLink.innerHTML = `<span>${topic.title}</span>`;
                    topicItem.appendChild(topicLink);
                    topicList.appendChild(topicItem);
                });

                moduleDiv.appendChild(topicList);
                navContainer.appendChild(moduleDiv);
            });

            // Add Final Assessment Link explicitly
            const finalDiv = document.createElement('div');
            finalDiv.className = 'module-item final-assessment';
            finalDiv.innerHTML = `
                <div class="module-header clickable-module" onclick="window.location.hash='#final-exam'">
                    <div class="header-content">
                        <i class="fas fa-graduation-cap"></i>
                        <span>Final Assessment</span>
                    </div>
                </div>
            `;
            navContainer.appendChild(finalDiv);

            // Wire live sidebar search
            const searchInput = document.getElementById('sidebarSearchInput');
            if (searchInput) {
                searchInput.addEventListener('input', (e) => {
                    const query = e.target.value.trim().toLowerCase();
                    navContainer.querySelectorAll('.module-item:not(.final-assessment)').forEach(modItem => {
                        const list = modItem.querySelector('.topic-list');
                        const icon = modItem.querySelector('.toggle-icon');
                        let visibleCount = 0;
                        modItem.querySelectorAll('.topic-item').forEach(li => {
                            const text = li.textContent.toLowerCase();
                            const match = !query || text.includes(query);
                            li.style.display = match ? '' : 'none';
                            if (match) visibleCount++;
                        });
                        if (query) {
                            modItem.style.display = visibleCount > 0 ? '' : 'none';
                            if (list && visibleCount > 0) {
                                list.classList.remove('collapsed');
                                if (icon) icon.classList.remove('rotated');
                            }
                        } else {
                            modItem.style.display = '';
                        }
                    });
                });
            }
        } catch (err) {
            console.error('Error building navigation:', err);
        }
    }

    renderHomeModules() {
        // Update smart Start / Resume CTA button
        const startBtn = document.getElementById('homeStartResumeBtn');
        if (startBtn && typeof progressTracker !== 'undefined' && progressTracker.progress && progressTracker.progress.currentTopic) {
            const lastId = progressTracker.progress.currentTopic;
            let lastTitle = lastId.toUpperCase();
            if (typeof comprehensiveCourseStructure !== 'undefined') {
                for (const m of comprehensiveCourseStructure.modules) {
                    const found = m.topics.find(t => t.id === lastId);
                    if (found) {
                        lastTitle = found.title;
                        break;
                    }
                }
            }
            const shortTitle = lastTitle.length > 32 ? lastTitle.slice(0, 30) + '...' : lastTitle;
            startBtn.innerHTML = `<i class="fas fa-play-circle"></i> Resume: ${shortTitle}`;
            startBtn.onclick = () => { window.location.hash = `#${lastId}`; };
        }

        const grid = document.getElementById('homeModulesGrid');
        if (!grid) return;

        const structure = (typeof comprehensiveCourseStructure !== 'undefined')
            ? comprehensiveCourseStructure
            : courseContent;
        if (!structure || !structure.modules) return;

        grid.innerHTML = structure.modules.map(mod => {
            const topics = mod.topics.filter(t => !t.isActivity);
            const firstTopic = topics[0];
            const completedCount = typeof progressTracker !== 'undefined'
                ? topics.filter(t => progressTracker.isComplete(t.id)).length
                : 0;
            return `
                <div class="home-module-card">
                    <div>
                        <h3><i class="fas ${mod.icon || 'fa-book'}"></i> <span>${mod.title}</span></h3>
                        <div class="home-module-meta">${topics.length} Topics &bull; ${completedCount}/${topics.length} Completed</div>
                    </div>
                    <div class="home-module-actions">
                        <a href="#module-${mod.id}" class="home-mod-btn secondary"><i class="fas fa-info-circle"></i> Overview</a>
                        ${firstTopic ? `<a href="#${firstTopic.id}" class="home-mod-btn primary"><i class="fas fa-play"></i> Open</a>` : ''}
                    </div>
                </div>
            `;
        }).join('');
    }

    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');

        // Load saved theme
        const savedTheme = localStorage.getItem('theme') || 'light';
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }

        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                document.body.classList.toggle('dark-mode');
                const isDark = document.body.classList.contains('dark-mode');
                themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';

                localStorage.setItem('theme', isDark ? 'dark' : 'light');
            });
        }
    }

    setupTabsPermanent() {
        console.log('[APP] Setting up PERMANENT tab system with event delegation...');

        // Wait for DOM to be ready
        const initTabs = () => {
            const topicContent = document.getElementById('topicContent');

            if (!topicContent) {
                console.warn('[APP] topicContent not found, will retry...');
                return;
            }

            // Use event delegation on topicContent (parent that never gets replaced)
            topicContent.addEventListener('click', function (e) {
                // Check if click was on a tab button
                const clickedTab = e.target.closest('.tab-btn');

                if (!clickedTab) return; // Not a tab click

                e.preventDefault();
                e.stopPropagation();

                const targetTabId = clickedTab.getAttribute('data-tab');
                console.log('[TAB] User clicked:', targetTabId);

                // Get all tab buttons and panels
                const allTabBtns = topicContent.querySelectorAll('.tab-btn');
                const allPanels = topicContent.querySelectorAll('.tab-panel');

                // Remove active from all tabs
                allTabBtns.forEach(btn => btn.classList.remove('active'));

                // Hide all panels
                allPanels.forEach(panel => {
                    panel.classList.remove('active');
                    panel.style.display = 'none';
                });

                // Activate clicked tab
                clickedTab.classList.add('active');

                // Show target panel
                const targetPanel = document.getElementById(targetTabId);
                if (targetPanel) {
                    targetPanel.classList.add('active');
                    targetPanel.style.display = 'block';
                    console.log('[TAB] ✓ Switched to:', targetTabId);
                } else {
                    console.error('[TAB] ✗ Panel not found:', targetTabId);
                }
            });

            console.log('[APP] ✓ PERMANENT tab system active (event delegation on topicContent)');
        };

        // Try immediately
        initTabs();

        // Also try after a short delay in case DOM isn't ready
        setTimeout(initTabs, 100);
    }

    setupMobileMenu() {
        const menuBtn = document.getElementById('mobileMenuBtn');
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.getElementById('sidebarOverlay');

        if (!menuBtn || !sidebar || !overlay) {
            console.warn("Mobile menu elements not found");
            return;
        }

        menuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            overlay.classList.toggle('active');
        });

        overlay.addEventListener('click', () => {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        });

        // Event delegation: close sidebar when clicking any link or module header inside sidebar
        sidebar.addEventListener('click', (e) => {
            if (e.target.closest('a') || (e.target.closest('.clickable-module') && !e.target.closest('.toggle-icon'))) {
                sidebar.classList.remove('active');
                overlay.classList.remove('active');
            }
        });
    }

    setupSidebarToggle() {
        const btn = document.getElementById('sidebarToggleBtn');
        if (!btn) return;

        // Restore saved collapse state from previous session
        const saved = localStorage.getItem('agri-sidebar-collapsed');
        if (saved === 'true') {
            document.body.classList.add('sidebar-collapsed');
        }

        btn.addEventListener('click', () => {
            const isCollapsed = document.body.classList.toggle('sidebar-collapsed');
            localStorage.setItem('agri-sidebar-collapsed', isCollapsed);
            btn.title = isCollapsed ? 'Expand Navigation' : 'Collapse Navigation';
        });

        // Set initial tooltip label
        btn.title = document.body.classList.contains('sidebar-collapsed')
            ? 'Expand Navigation'
            : 'Collapse Navigation';
    }

        setupBackToTop() {
        const btn = document.getElementById('backToTopBtn');
        if (!btn) return;
        window.addEventListener('scroll', () => {
            btn.classList.toggle('visible', window.scrollY > 300);
        }, { passive: true });
        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    static showToast(message, type = 'info') {
        const container = document.getElementById('toast-container') || document.body;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;

        const icons = {
            success: 'fa-check-circle',
            info: 'fa-info-circle',
            warning: 'fa-exclamation-triangle',
            error: 'fa-times-circle'
        };

        toast.innerHTML = `
            <i class="fas ${icons[type] || 'fa-info-circle'}"></i>
            <span>${message}</span>
        `;

        container.appendChild(toast);

        // Auto remove
        setTimeout(() => {
            toast.classList.add('hide');
            toast.addEventListener('animationend', () => toast.remove());
        }, 3000);
    }

    static celebrateCompletion() {
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        }
    }
}

// Make toast and celebration global
window.showToast = App.showToast;
window.celebrateCompletion = App.celebrateCompletion;


// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const app = new App();

    // Make app globally accessible (but DON'T export reinitializeTabs - not needed anymore!)
    window.appInstance = app;

    console.log('[INIT] ✓ App initialized with permanent tab system');

    console.log('[INIT] ✓ App initialized with permanent tab system');
});
