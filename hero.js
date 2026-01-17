class CustomHero extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                .hero {
                    background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), 
                                url('http://static.photos/food/1200x630/10');
                    background-size: cover;
                    background-position: center;
                }
                .hero-content {
                    animation: fadeInUp 1s ease-out;
                }
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            </style>
            <section class="hero h-screen flex items-center justify-center text-white pt-16">
                <div class="hero-content text-center px-4">
                    <h1 class="text-5xl md:text-7xl font-bold mb-6">Luiz & Juliano</h1>
                    <p class="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">Hambúrgueres artesanais feitos com paixão e ingredientes selecionados</p>
                    <div class="flex flex-col sm:flex-row justify-center gap-4">
                        <a href="#menu" class="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-6 rounded-full transition duration-300">
                            Ver Cardápio
                        </a>
                        <a href="#" class="bg-white hover:bg-gray-100 text-amber-800 font-bold py-3 px-6 rounded-full transition duration-300">
                            Faça seu pedido
                        </a>
                    </div>
                </div>
            </section>
        `;
    }
}

customElements.define('custom-hero', CustomHero);