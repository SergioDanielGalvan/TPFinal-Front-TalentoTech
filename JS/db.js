let db;
const request = indexedDB.open('EcommerceDB', 1);
request.onupgradeneeded = (event) => {
  db = event.target.result;
  if (!db.objectStoreNames.contains('cart')) {
    const store = db.createObjectStore('cart', { keyPath: 'id' });
    // store.createIndex('title', 'title', { unique: false });
  }
};
request.onsuccess = (event) => {
  db = event.target.result;
  loadCart(); // Cargar carrito al iniciar
};