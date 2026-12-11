(() => {
  // Customer completes the payment in Cash App; this site does not collect payment card details.
  const CASH_APP_PAYMENT_URL = 'https://cash.app/$vangu4rd';
  const wrap = document.getElementById('vesperWrap');
  const figure = document.getElementById('vesper');
  const status = document.getElementById('status');
  let statusTimer;
  const say = (message) => { status.textContent = message; status.classList.add('show'); clearTimeout(statusTimer); statusTimer = setTimeout(() => status.classList.remove('show'), 2200); };
  // Pointer motion makes the apparition subtly lean away, then settle back.
  if (wrap && figure && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const move = (event) => {
      const box = wrap.getBoundingClientRect();
      const x = (event.clientX - (box.left + box.width / 2)) / (box.width / 2);
      const y = (event.clientY - (box.top + box.height / 2)) / (box.height / 2);
      const rx = Math.max(-1, Math.min(1, x));
      const ry = Math.max(-1, Math.min(1, y));
      figure.style.transform = `translate3d(${rx * -8}px, ${ry * 6}px, 0) rotate(${rx * -2.3}deg) scale(${1 + Math.abs(rx) * .018})`;
      wrap.classList.add('is-hovered');
    };
    const reset = () => { figure.style.transform = 'translate3d(0,0,0) rotate(0deg) scale(1)'; wrap.classList.remove('is-hovered'); };
    document.addEventListener('pointermove', move, {passive:true});
    document.addEventListener('pointerleave', reset);
    document.addEventListener('visibilitychange', () => { if (document.hidden) reset(); });
  }

  const backdrop = document.getElementById('modalBackdrop');
  const modalTitle = document.getElementById('modalTitle');
  const modalKicker = document.getElementById('modalKicker');
  const modalText = document.getElementById('modalText');
  const modalAction = document.getElementById('modalAction');
  const close = () => { backdrop.classList.remove('open'); backdrop.setAttribute('aria-hidden','true'); };
  const content = {
    notes: { kicker:'A NOTE LEFT IN THE WALL', title:'Notes', text:'The lights flicker even when the power is gone. Do not follow the sound beneath the floor. If the figure moves, look away only once.', action:'OPEN THE GALLERY ↗', href:'gallery.html' },
    shop: { kicker:'SHOP / AVAILABLE', title:'Full Auto Chain', text:'', action:'', href:'' },
    help: { kicker:'HOW TO MOVE THROUGH THIS PLACE', title:'Help', text:'Choose one of the eye markers. Gallery opens the photo archive. Notes and shop reveal hidden rooms. Music opens the MADMAN AWOKEN Spotify artist page. Move your pointer over Vesper and she will shift toward it. The game entrance is hidden here.', action:'ENTER THE GAME ↗', href:'https://madmanawoken.base44.app/' }
  };
  const shopProduct = document.getElementById('shopProduct');
  const shopProductImage = document.getElementById('shopProductImage');
  const shopProductCount = document.getElementById('shopProductCount');
  const shopProductVisual = document.getElementById('shopProductVisual');
  const shopProductView = document.getElementById('shopProductView');
  const shopCartView = document.getElementById('shopCartView');
  const shopCheckoutView = document.getElementById('shopCheckoutView');
  const shopCartCount = document.getElementById('shopCartCount');
  const cashAppCheckoutLink = document.getElementById('cashAppCheckoutLink');
  const cashAppSetupMessage = document.getElementById('cashAppSetupMessage');
  const shippingForm = document.getElementById('shippingForm');
  const shippingFormStatus = document.getElementById('shippingFormStatus');
  const shippingSubmitButton = document.getElementById('shippingSubmitButton');
  const shippingSuccess = document.getElementById('shippingSuccess');
  let cartHasChain = false;
  let shippingSubmitted = false;

  const showShopStage = (stage) => {
    shopProductView.hidden = stage !== 'product';
    shopCartView.hidden = stage !== 'cart';
    shopCheckoutView.hidden = stage !== 'checkout';
    shopCartCount.textContent = cartHasChain ? '1' : '0';
    cashAppCheckoutLink.href = CASH_APP_PAYMENT_URL;
    cashAppCheckoutLink.hidden = !CASH_APP_PAYMENT_URL || !shippingSubmitted;
    cashAppSetupMessage.hidden = true;
    shippingForm.hidden = shippingSubmitted;
    shippingSuccess.hidden = !shippingSubmitted;
  };

  shippingForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!shippingForm.reportValidity()) return;

    shippingSubmitButton.disabled = true;
    shippingSubmitButton.textContent = 'SENDING SHIPPING DETAILS…';
    shippingFormStatus.textContent = 'Submitting securely…';
    shippingFormStatus.className = 'shipping-form-status shipping-full is-pending';

    try {
      const formData = Object.fromEntries(new FormData(shippingForm).entries());
      const response = await fetch('https://formsubmit.co/ajax/inquiriesrebel@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false || result.success === 'false') {
        throw new Error(result.message || 'The shipping form could not be sent. Please try again.');
      }

      shippingSubmitted = true;
      shippingFormStatus.textContent = '';
      shippingFormStatus.className = 'shipping-form-status shipping-full';
      shippingSuccess.hidden = false;
      shippingForm.hidden = true;
      cashAppCheckoutLink.hidden = false;
    } catch (error) {
      shippingFormStatus.textContent = error.message || 'Could not send your shipping details. Please try again.';
      shippingFormStatus.className = 'shipping-form-status shipping-full is-error';
    } finally {
      shippingSubmitButton.disabled = false;
      shippingSubmitButton.innerHTML = 'SUBMIT SHIPPING DETAILS <span>→</span>';
    }
  });
  document.getElementById('addToCartButton').addEventListener('click', () => {
    cartHasChain = true;
    showShopStage('cart');
  });
  document.getElementById('openCartButton').addEventListener('click', () => {
    showShopStage(cartHasChain ? 'cart' : 'product');
  });
  document.getElementById('removeFromCartButton').addEventListener('click', () => {
    cartHasChain = false;
    shippingSubmitted = false;
    shippingForm.reset();
    shippingFormStatus.textContent = '';
    shippingSuccess.hidden = true;
    cashAppCheckoutLink.hidden = true;
    showShopStage('product');
  });
  document.getElementById('backToProductButton').addEventListener('click', () => showShopStage('product'));
  document.getElementById('continueCheckoutButton').addEventListener('click', () => {
    if (cartHasChain) showShopStage('checkout');
  });
  document.getElementById('backToCartButton').addEventListener('click', () => showShopStage('cart'));
  const shopSlides = [
    { src:'assets/bullet-chain-main.webp', alt:'The Bullet Chain pendant displayed alone against a black background', label:'THE PENDANT' },
    { src:'assets/bullet-chain-worn-1.webp', alt:'The Bullet Chain worn with a blue-and-white checked shirt', label:'WORN VIEW' },
    { src:'assets/bullet-chain-worn-2.webp', alt:'The Bullet Chain worn, seen from a second angle', label:'WORN VIEW' },
    { src:'assets/bullet-chain-worn-close.webp', alt:'Close-up of the Bullet Chain worn at the neck', label:'DETAIL' }
  ];
  let currentShopSlide = 0;
  const showShopSlide = (index) => {
    currentShopSlide = (index + shopSlides.length) % shopSlides.length;
    const slide = shopSlides[currentShopSlide];
    shopProductVisual.dataset.bottomGlitch = currentShopSlide === 0 ? 'false' : 'true';
    shopProductImage.src = slide.src;
    shopProductImage.alt = slide.alt;
    shopProductCount.textContent = String(currentShopSlide + 1).padStart(2,'0') + ' / ' + String(shopSlides.length).padStart(2,'0') + ' — ' + slide.label;
    document.querySelectorAll('[data-shop-slide]').forEach((dot, i) => {
      const active = i === currentShopSlide;
      dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
  };
  document.getElementById('shopProductPrev').addEventListener('click', () => showShopSlide(currentShopSlide - 1));
  document.getElementById('shopProductNext').addEventListener('click', () => showShopSlide(currentShopSlide + 1));
  document.querySelectorAll('[data-shop-slide]').forEach(dot => dot.addEventListener('click', () => showShopSlide(Number(dot.dataset.shopSlide))));
  let swipeStartX = null;
  shopProductVisual.addEventListener('pointerdown', event => {
    if (event.target.closest('button')) return;
    swipeStartX = event.clientX;
  });
  shopProductVisual.addEventListener('pointerup', event => {
    if (swipeStartX === null) return;
    const distance = event.clientX - swipeStartX;
    swipeStartX = null;
    if (Math.abs(distance) > 35) showShopSlide(currentShopSlide + (distance < 0 ? 1 : -1));
  });
  shopProductVisual.addEventListener('pointercancel', () => { swipeStartX = null; });

  document.querySelectorAll('[data-modal]').forEach(button => button.addEventListener('click', () => {
    const item = content[button.dataset.modal]; if (!item) return;
    const isShop = button.dataset.modal === 'shop';
    modalKicker.textContent = item.kicker; modalTitle.textContent = item.title; modalText.textContent = item.text;
    modalText.hidden = isShop;
    shopProduct.hidden = !isShop;
    if (isShop) {
      showShopSlide(0);
      showShopStage('product');
    }
    modalAction.textContent = item.action; modalAction.href = item.href; modalAction.hidden = isShop || !item.action;
    backdrop.classList.add('open'); backdrop.setAttribute('aria-hidden','false'); document.getElementById('modalClose').focus();
  }));
  document.getElementById('modalClose').addEventListener('click', close);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });


})();
