import axios from "axios";

const API_URL = "http://localhost:4000/api/auth"; // backend

export class AuthService {

  async login(email: string, password: string) {
    try {
      const response = await axios.post(`${API_URL}/login`, {
        email,
        password
      });

      // Guardar token
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      return response.data;

    } catch (error: any) {
      throw new Error(
        error.response?.data?.error || "Error al iniciar sesión"
      );
    }
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem("token");
  }

  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }

}

export default new AuthService();
