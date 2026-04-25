const API_URL = "http://localhost:8080";

function getToken() {
  return localStorage.getItem("token");
}

function getHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`
  };
}

async function handleResponse(response) {
  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || data?.error || "Erro na requisição.");
  }

  return data;
}

export async function getProducts(filters = {}) {
  const params = new URLSearchParams();

  if (filters.name) params.append("name", filters.name);
  if (filters.categoryId) params.append("categoryId", filters.categoryId);
  if (filters.minPrice) params.append("minPrice", filters.minPrice);
  if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);
  if (filters.sort) params.append("sort", filters.sort);

  const response = await fetch(`${API_URL}/products/filter?${params.toString()}`);
  return handleResponse(response);
}

export async function getCategories() {
  const response = await fetch(`${API_URL}/categories`);
  return handleResponse(response);
}

export async function createCart() {
  const response = await fetch(`${API_URL}/carts`, {
    method: "POST",
    headers: getHeaders()
  });

  return handleResponse(response);
}

export async function getMyCart() {
  const response = await fetch(`${API_URL}/carts/me`, {
    headers: getHeaders()
  });

  return handleResponse(response);
}

export async function getCartItems(cartId) {
  const response = await fetch(`${API_URL}/carts/${cartId}/items`, {
    headers: getHeaders()
  });

  return handleResponse(response);
}

export async function addCartItem(cartId, productId, quantity = 1) {
  const response = await fetch(`${API_URL}/carts/${cartId}/items`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({ productId, quantity })
  });

  return handleResponse(response);
}

export async function updateCartItem(cartItemId, productId, quantity) {
  const response = await fetch(`${API_URL}/carts/items/${cartItemId}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify({ productId, quantity })
  });

  return handleResponse(response);
}

export async function removeCartItem(cartItemId) {
  const response = await fetch(`${API_URL}/carts/items/${cartItemId}`, {
    method: "DELETE",
    headers: getHeaders()
  });

  return handleResponse(response);
}

export async function clearCart(cartId) {
  const response = await fetch(`${API_URL}/carts/${cartId}/items`, {
    method: "DELETE",
    headers: getHeaders()
  });

  return handleResponse(response);
}

export async function createOrder(items) {
  const response = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({ items })
  });

  return handleResponse(response);
}

export async function getMyOrders() {
  const response = await fetch(`${API_URL}/orders/me`, {
    headers: getHeaders()
  });

  return handleResponse(response);
}