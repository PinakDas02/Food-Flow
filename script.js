function addToCart(id, name, price, image) {
    let cart = JSON.parse(localStorage.getItem('foodCart')) || [];
    let existing = cart.find(item => item.id === id);
    
    if (existing) existing.qty += 1;
    else cart.push({ id, name, price, image, qty: 1 });
    
    localStorage.setItem('foodCart', JSON.stringify(cart));
    alert(name + " added to cart!");
}