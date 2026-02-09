import { AxiosService } from "@/services/axios.service";
import { tokenService } from "@/services/token.service";

class AuthService extends AxiosService {
  constructor() {
    super();
  }

  validateConfirmPassword = (value, password) => {
    if (!value) return "Retype your password!";
    if (value !== password) return "Password does not match!";
    return "";
  };

  login = (payload) => {
    return this.axios
      .post("/admin/login", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  // patch login state by parsing access token.
  processLoginSuccess = (token) => {
    tokenService.setLocalAccessToken(token);
    const { aud, role, act } = tokenService.parseAccessToken();
    return {
      login: true,
      username: aud,
      active: act,
      role: role,
      isSupport: false,
      loading: true,
    };
  };

  getProfile = () => {
    return this.axios
      .get("/admin/me")
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  updatePassword = (values) => {
    return this.axios
      .post("/admin/me/update-password", {
        password: values.new,
        oldPassword: values.old,
      })
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  // patch login state from the response of '/admin/me' api.
  convertProfileToAuthState = (data) => {
    const { username, active, credits, isSupport, platforms, role } = data;
    return {
      login: true,
      username,
      active,
      credits,
      isSupport,
      platforms: (platforms || "").split(","),
      role,
      loading: false,
    };
  };

  logout = () => {
    tokenService.removeUser();
  };
}

export const authService = new AuthService();
