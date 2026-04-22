import { useNavigate } from "react-router-dom";
import { logout } from "@/utils/auth";

export function AdminArea() {
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/home", { replace: true });
  }

  return (
    <div>
      <h1>Área do Admin</h1>
      <p>Login realizado com sucesso.</p>
      <button onClick={handleLogout}>Sair</button>
    </div>
  );
}