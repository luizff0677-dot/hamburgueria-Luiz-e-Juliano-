class CustomMenuCard extends HTMLElement {
    static get observedAttributes() {
        return ['title', 'price', 'description', 'image'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (this.shadowRoot) {
            this.render();
        }
    }

    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.render();
    }

    render() {
        const title = this.getAttribute('title') || '';
        const price = this.getAttribute('price') || '';
        const description = this.getAttribute('description') || '';
        const image = this.getAttribute('image') || 'http://static.photos/food/640x360';

        this.shadowRoot.innerHTML = `
            <style>
                .card {
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                }
                .card:hover {
                    transform: translateY(-10px);
                    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
                }
                .image-container {
                    height: 200px;
                }
                .price-tag {
                    transition: all 0.3s ease;
                }
                .card:hover .price-tag {
                    transform: scale(1.1);
                    background-color: #92400e;
                }
            </style>
            <div class="card menu-item bg-white rounded-xl overflow-hidden shadow-lg animate-on-scroll">
                <div class="image-container">
                    <img src="${image}" alt="${title}" class="w-full h-full object-cover">
                </div>
                <div class="p-6">
                    <div class="flex justify-between items-start mb-4">
                        <h3 class="text-xl font-bold text-amber-900">${title}</h3>
                        <span class="price-tag bg-amber-600 text-white font-bold py-1 px-3 rounded-full">${price}</span>
                    </div>
                    <p class="text-amber-800 mb-4">${description}</p>
                    <button class="w-full bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold py-2 px-4 rounded transition duration-300">
                        Adicionar ao pedido
                    </button>
                </div>
            </div>
        `;
    }
}

customElements.define('custom-menu-card', CustomMenuCard);