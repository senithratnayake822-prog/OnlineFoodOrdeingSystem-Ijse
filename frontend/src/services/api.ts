const API_BASE_URL = 'http://localhost:8080/api';

export const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'API request failed');
  }
  
  const contentType = response.headers.get("content-type");
  if (contentType && contentType.indexOf("application/json") !== -1) {
    return response.json();
  } else {
    return null;
  }
};

export const registerUser = async (data: any) => {
    const res = await fetch(`${API_BASE_URL}/users/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return handleResponse(res);
}

export const loginUser = async (data: any) => {
    const res = await fetch(`${API_BASE_URL}/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return handleResponse(res);
}

export const getCategories = async () => {
    const res = await fetch(`${API_BASE_URL}/categories`);
    return handleResponse(res);
}

export const getFoods = async () => {
    const res = await fetch(`${API_BASE_URL}/food-items`);
    return handleResponse(res);
}

export const getCart = async (userId: number) => {
    const res = await fetch(`${API_BASE_URL}/cart?userId=${userId}`);
    return handleResponse(res);
}

export const addToCart = async (userId: number, foodId: number, quantity: number) => {
    const res = await fetch(`${API_BASE_URL}/cart/items?userId=${userId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ foodId, quantity }),
    });
    return handleResponse(res);
}

export const updateCartItem = async (userId: number, cartItemId: number, quantity: number) => {
    const res = await fetch(`${API_BASE_URL}/cart/items?userId=${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cartItemId, quantity }),
    });
    return handleResponse(res);
}

export const removeCartItem = async (userId: number, cartItemId: number) => {
    const res = await fetch(`${API_BASE_URL}/cart/items/${cartItemId}?userId=${userId}`, {
        method: 'DELETE',
    });
    return handleResponse(res);
}

export const placeOrder = async (userId: number, deliveryAddress: string) => {
    const res = await fetch(`${API_BASE_URL}/orders?userId=${userId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deliveryAddress }),
    });
    return handleResponse(res);
}

export const getUserOrders = async (userId: number) => {
    const res = await fetch(`${API_BASE_URL}/orders/user?userId=${userId}`);
    return handleResponse(res);
}

export const processPayment = async (userId: number, orderId: number, paymentMethod: string) => {
     const res = await fetch(`${API_BASE_URL}/payments?userId=${userId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, paymentMethod }),
    });
    return handleResponse(res);
}
