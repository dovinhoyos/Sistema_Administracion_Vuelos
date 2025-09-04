export function useAuthApi() {
  async function login(username: string, password: string) {
    const res = await fetch("http://localhost:3333/dorado/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
      credentials: "include", // importante para cookies
    });
    if (!res.ok) throw new Error("Error al loguearse");
    return res.json();
  }

  async function logout() {
    const res = await fetch("http://localhost:3333/dorado/logout", {
      method: "POST",
      credentials: "include",
    });
    if (!res.ok) throw new Error("Error al cerrar sesión");
    return res.json();
  }

  return { login, logout };
}
