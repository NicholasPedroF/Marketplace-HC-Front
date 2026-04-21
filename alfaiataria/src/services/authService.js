const API_URL = "url"; // put your api bitch(rapha)

export async function login(email, password) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error("Erro ao fazer login");
  }

  return response.json();
}

export async function register(name, email, password, cpf, cep) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      email,
      password,
      cpf,
      cep,
    }),
  });

  if (!response.ok) {
    throw new Error("Erro ao cadastrar");
  }

  return response.json();
}