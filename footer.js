class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background: linear-gradient(to right, #92400e, #b45309);
                }
                .footer-link:hover {
                    text-decoration: underline;
                }
                .divider {
                    height: 1px;
                    background-color: rgba(255, 255, 255, 0.2);
                }
            </style>
            <footer class="text-white py-12">
                <div class="container mx-auto px-4">
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 class="text-2xl font-bold mb-4">Luiz & Juliano</h3>
                            <p class="mb-4">Hambúrgueres artesanais feitos com amor desde 2015.</p>
                            <div class="flex space-x-4">
                                <a href="#" class="hover:text-amber-200">
                                    <i data-feather="instagram"></i>
                                </a>
                                <a href="#" class="hover:text-amber-200">
                                    <i data-feather="facebook"></i>
                                </a>
                                <a href="#" class="hover:text-amber-200">
                                    <i data-feather="twitter"></i>
                                </a>
                            </div>
                        </div>
                        <div>
                            <h4 class="text-xl font-bold mb-4">Horário</h4>
                            <p class="mb-2">Terça a Sexta: 18h - 23h</p>
                            <p class="mb-2">Sábado: 12h - 23h</p>
                            <p class="mb-2">Domingo: 12h - 21h</p>
                        </div>
                        <div>
                            <h4 class="text-xl font-bold mb-4">Contato</h4>
                            <p class="mb-2"><i data-feather="map-pin"></i> Rua dos Sabores, 123</p>
                            <p class="mb-2"><i data-feather="phone"></i> (11) 98765-4321</p>
                            <p class="mb-2"><i data-feather="mail"></i> contato@luizejuliano.com</p>
                        </div>
                    </div>
                    <div class="divider my-8"></div>
                    <div class="text-center">
                        <p>&copy; ${new Date().getFullYear()} Luiz & Juliano Hamburgueria Artesanal. Todos os direitos reservados.</p>
                    </div>
                </div>
            </footer>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);