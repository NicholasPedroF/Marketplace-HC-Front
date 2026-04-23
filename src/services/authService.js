const API_URL = `${import.meta.env.VITE_API_URL}/auth`;

export async function register(data) {
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    let errorMessage = "Erro ao cadastrar.";

    try {
      const errorData = await response.json();
      errorMessage = errorData.message || errorMessage;
    } catch {
      
    }

    throw new Error(errorMessage);
  }

  if (response.status === 204) return null;
  return await response.json();
}

export async function login(data) {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Email ou senha inválidos.");
  }

  const result = await response.json();

  localStorage.setItem("token", result.token);

  localStorage.setItem("user", JSON.stringify({
    id: result.id,
    name: result.name,
    email: result.email,
    role: result.role
  }));

  return result;
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}