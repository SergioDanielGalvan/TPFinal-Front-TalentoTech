async function fetchProducts() {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    const products = await response.json();
    renderProducts(products);
  } catch (error) {
    console.error('Error al cargar productos:', error);
  }
}