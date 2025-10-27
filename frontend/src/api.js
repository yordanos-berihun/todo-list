const API_BASE_URL = 'http://localhost:5000/api';

export const todoAPI = {
  // Get all todos
  getTodos: async () => {
    const response = await fetch(`${API_BASE_URL}/todos`);
    return response.json();
  },

  // Create new todo
  createTodo: async (todo) => {
    const response = await fetch(`${API_BASE_URL}/todos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todo),
    });
    return response.json();
  },

  // Update todo
  updateTodo: async (id, todo) => {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todo),
    });
    return response.json();
  },

  // Delete todo
  deleteTodo: async (id) => {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },
};
