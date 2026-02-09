import Axios from "axios";
import { tokenService } from "@/services/token.service";

export class AxiosService {
  constructor() {
    this.axios = this.createAxiosInstance();
  }

  createAxiosInstance = () => {
    const instance = Axios.create({
      baseURL: import.meta.env.VITE_API_HOST,
      headers: {
        "content-type": "application/json",
      },
    });

    instance.interceptors.request.use(
      (config) => {
        const token = tokenService.getLocalAccessToken();
        if (token) {
          config.headers["Authorization"] = "Bearer " + token;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );
    return instance;
  };

  processAxiosError = (error) => {
    if (
      error &&
      error.response &&
      error.response.data &&
      error.response.data.message
    ) {
      throw new Error(error.response.data.message);
    }
    throw new Error(error.message);
  };

  validateUsername = (value) => {
    if (!value) return "Please enter username!";
    if (value.length < 4) return "Minimum length is 4!";
    return "";
  };

  validatePassword = (value) => {
    if (!value) return "Please enter password!";
    if (value.length < 4) return "Minimum length is 4!";
    return "";
  };
}
