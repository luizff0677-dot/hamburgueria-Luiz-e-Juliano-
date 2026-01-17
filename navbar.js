class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                .navbar {
                    transition: all 0.3s ease;
                }
                .scrolled {
                    background-color: rgba(251, 191, 36, 0.95);
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
                }
                .nav-link {
                    position: relative;
                }
                .nav-link:after {
                    content: '';
                    position: absolute;
                    width: 0;
                    height: 2px;
                    bottom: -2px;
                    left: 0;
                    background-color: #92400e;
                    transition: width 0.3s ease;
                }
                .nav-link:hover:after {
                    width: 100%;
                }
            </style>
            <nav class="navbar fixed w-full z-50 bg-amber-500 text-white py-4">
                <div class="container mx-auto px-4 flex justify-between items-center">
                    <a href="#" class="text-2xl font-bold">Luiz & Juliano</a>
                    <div class="hidden md:flex space-x-8">
                        <a href="#" class="nav-link">Início</a>
                        <a href="#menu" class="nav-link">Cardápio</a>
                        <a href="#" class="nav-link">Sobre</a>
                        <a href="#" class="nav-link">Contato</a>
                    </div>
                    <button class="md:hidden">
                        <i data-feather="menu"></i>
                    </button>
                </div>
            </nav>
        `;

        // Add scroll effect
        const nav = this.shadowRoot.querySelector('.navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
    }
}

customElements.define('custom-navbar', CustomNavbar);