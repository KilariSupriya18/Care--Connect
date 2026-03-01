// =============================================
// TriageBharat – SPA Router
// =============================================

const Router = (() => {
    const routes = {};
    let currentRoute = null;

    function register(path, renderFn) {
        routes[path] = renderFn;
    }

    function navigate(path) {
        window.location.hash = path;
    }

    function getCurrentRoute() {
        const hash = window.location.hash.slice(1) || 'home';
        return hash;
    }

    function render() {
        const route = getCurrentRoute();
        if (currentRoute === route) return;
        currentRoute = route;

        const mainContent = document.getElementById('main-content');
        if (!mainContent) return;

        const renderFn = routes[route];
        if (renderFn) {
            mainContent.innerHTML = '';
            const wrapper = document.createElement('div');
            wrapper.className = 'page-wrapper';
            wrapper.innerHTML = renderFn();
            mainContent.appendChild(wrapper);
            // Run page-specific init if exists
            const initFn = window[`init_${route}`];
            if (typeof initFn === 'function') initFn();
        } else {
            mainContent.innerHTML = `
        <div class="page-wrapper">
          <div class="empty-state">
            <div class="icon">🔍</div>
            <h2>Page not found</h2>
            <p>Route: #${route}</p>
          </div>
        </div>`;
        }

        // Update sidebar active state
        document.querySelectorAll('.sidebar-item').forEach(el => {
            el.classList.toggle('active', el.dataset.route === route);
        });
    }

    function init() {
        window.addEventListener('hashchange', render);
        render();
    }

    return { register, navigate, init, getCurrentRoute };
})();
