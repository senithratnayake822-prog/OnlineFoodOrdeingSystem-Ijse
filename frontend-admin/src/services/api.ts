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

export const getCategories = async () => {
    const res = await fetch(`${API_BASE_URL}/categories`);
    return handleResponse(res);
}

export const addCategory = async (data: any) => {
    const res = await fetch(`${API_BASE_URL}/categories`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return handleResponse(res);
}

export const updateCategory = async (id: number, data: any) => {
    const res = await fetch(`${API_BASE_URL}/categories/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return handleResponse(res);
}

export const deleteCategory = async (id: number) => {
    const res = await fetch(`${API_BASE_URL}/categories/${id}`, {
        method: 'DELETE',
    });
    return handleResponse(res);
}


export const getFoods = async () => {
    const res = await fetch(`${API_BASE_URL}/food-items`);
    return handleResponse(res);
}

export const addFood = async (data: any) => {
     const res = await fetch(`${API_BASE_URL}/food-items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return handleResponse(res);
}

export const updateFood = async (id: number, data: any) => {
     const res = await fetch(`${API_BASE_URL}/food-items/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return handleResponse(res);
}

export const deleteFood = async (id: number) => {
    const res = await fetch(`${API_BASE_URL}/food-items/${id}`, {
        method: 'DELETE',
    });
    return handleResponse(res);
}

export const getAllOrders = async () => {
    const res = await fetch(`${API_BASE_URL}/orders`);
    return handleResponse(res);
}

export const updateOrderStatus = async (orderId: number, status: string) => {
    const res = await fetch(`${API_BASE_URL}/orders/${orderId}/status?status=${status}`, {
        method: 'PUT'
    });
    return handleResponse(res);
}
