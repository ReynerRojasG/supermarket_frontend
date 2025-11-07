export async function fetchProductsByName(name) {
  try {
    const response = await fetch(`http://localhost:8080/products?name=${encodeURIComponent(name)}`);
    const data = await response.json(); // The API always returns an array, even if empty
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return [];
  }
}

export async function fetchProductsByCategory(type) {
  try {
    const response = await fetch(`http://localhost:8080/category?type=${encodeURIComponent(type)}`);
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Failed to fetch category products:', error);
    return [];
  }
}

export async function updateProductStock(code, quantity) {
  try {
    const response = await fetch(`http://localhost:8080/update?code=${encodeURIComponent(code)}&quantity=${quantity}`);
    const data = await response.json(); // Assuming the API returns confirmation or updated product
    return data;
  } catch (error) {
    console.error('Failed to update product stock:', error);
    return null;
  }
}
