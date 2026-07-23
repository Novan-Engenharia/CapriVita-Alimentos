document.addEventListener('DOMContentLoaded', () => {
    // Botões e Notificação
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCountElement = document.getElementById('cart-count');
    const toast = document.getElementById('toast');
    
    // Elementos do Pop-up
    const cartIcon = document.querySelector('.cart-icon');
    const cartOverlay = document.getElementById('cart-overlay');
    const closeCartBtn = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');

    let cart = [];

    // Só adiciona os eventos de clique se os elementos existirem no HTML
    if (cartIcon && cartOverlay && closeCartBtn) {
        
        // Função para abrir/fechar o pop-up
        function toggleCart() {
            cartOverlay.classList.toggle('show');
        }

        // Abrir clicando no ícone do header
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            toggleCart();
        });

        // Fechar no "X"
        closeCartBtn.addEventListener('click', toggleCart);

        // Fechar clicando no fundo escuro fora do pop-up
        cartOverlay.addEventListener('click', (e) => {
            if (e.target === cartOverlay) {
                toggleCart();
            }
        });
    } else {
        console.error("Faltou algum elemento do carrinho no HTML!");
    }

    // Função que desenha os itens dentro do pop-up
    function updateCartUI() {
        // Atualiza a bolinha vermelha
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCountElement) cartCountElement.textContent = totalItems;

        // Atualiza a lista
        if (cartItemsContainer) {
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p class="empty-cart">Seu carrinho está vazio.</p>';
            } else {
                cartItemsContainer.innerHTML = '';
                cart.forEach(item => {
                    const itemDiv = document.createElement('div');
                    itemDiv.classList.add('cart-item');
                    
                    const precoFormatado = item.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
                    
                    itemDiv.innerHTML = `
                        <div class="cart-item-info">
                            <h4>${item.name}</h4>
                            <span class="cart-item-price">${precoFormatado} (x${item.quantity})</span>
                        </div>
                    `;
                    cartItemsContainer.appendChild(itemDiv);
                });
            }
        }

        // Atualiza o total
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        if (cartTotalPrice) {
            cartTotalPrice.textContent = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        }
    }

    // Lógica do botão "Comprar" nos produtos
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            const productName = button.getAttribute('data-name');
            const priceText = button.previousElementSibling.textContent;
            const priceValue = parseFloat(priceText.replace('R$ ', '').replace(',', '.'));

            const existingItem = cart.find(item => item.name === productName);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ name: productName, price: priceValue, quantity: 1 });
            }

            // Efeito visual no carrinho
            if (cartCountElement) {
                cartCountElement.style.transform = 'scale(1.3)';
                setTimeout(() => cartCountElement.style.transform = 'scale(1)', 200);
            }

            showToast(`"${productName}" adicionado ao carrinho!`);
            updateCartUI();
        });
    });

    // Notificação verde
    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }
});