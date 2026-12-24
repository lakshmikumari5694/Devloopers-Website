/* The Devloopers | Shared JavaScript */
(function () {
    const STORAGE_KEYS = {
        registrations: 'devloopers_registrations',
        member: 'devloopers_member',
        messages: 'devloopers_messages',
        applications: 'devloopers_applications'
    };

    function readJSON(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (err) {
            return fallback;
        }
    }

    function writeJSON(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (err) {
            /* ignore storage quota errors */
        }
    }

    function showToast(message) {
        let toast = document.getElementById('devloopers-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'devloopers-toast';
            toast.className = 'toast';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => toast.classList.remove('show'), 3200);
    }

    // Mobile navbar toggle
    function initNavToggle() {
        const toggle = document.querySelector('.nav-toggle');
        const links = document.querySelector('.nav-links');
        if (!toggle || !links) return;
        toggle.addEventListener('click', () => {
            const isOpen = links.classList.toggle('open');
            toggle.setAttribute('aria-expanded', String(isOpen));
        });
    }

    // Close modals on Escape or backdrop click
    function initModals() {
        document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
            backdrop.addEventListener('click', (e) => {
                if (e.target === backdrop) backdrop.classList.remove('open');
            });
        });
        document.querySelectorAll('[data-close-modal]').forEach(btn => {
            btn.addEventListener('click', () => {
                const modal = btn.closest('.modal-backdrop');
                if (modal) modal.classList.remove('open');
            });
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
            }
        });
    }

    // Expose helpers globally for page-specific scripts
    window.Devloopers = {
        STORAGE_KEYS,
        readJSON,
        writeJSON,
        showToast,
        getRegistrations() {
            return readJSON(STORAGE_KEYS.registrations, [
                {
                    event: 'Tech Fest 2026',
                    name: 'Demo Member',
                    email: 'member@devloopers.ysm',
                    branch: 'BCA / CS',
                    date: 'Default Demo Entry'
                }
            ]);
        },
        addRegistration(entry) {
            const list = window.Devloopers.getRegistrations();
            if (!list.some(item => item.event === entry.event)) {
                list.unshift(entry);
                writeJSON(STORAGE_KEYS.registrations, list);
            }
            return list;
        },
        isRegistered(eventName) {
            return window.Devloopers.getRegistrations().some(item => item.event === eventName);
        },
        getMember() {
            return readJSON(STORAGE_KEYS.member, {
                name: 'User',
                role: 'Club Member',
                college: 'YSM College, Ranchi',
                email: 'student@ysmcollege.edu'
            });
        },
        saveMember(member) {
            writeJSON(STORAGE_KEYS.member, member);
        }
    };

    document.addEventListener('DOMContentLoaded', () => {
        initNavToggle();
        initModals();
    });
})();
