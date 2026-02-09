import { AxiosService } from "@/services/axios.service";

class ResellerService extends AxiosService {
  constructor() {
    super();
  }
  /**
   *
   * @param {object} payload
   * @member {string} email
   * @member {string} password
   * @member {number} credits
   * @member {boolean} active
   */
  create = (payload) => {
    return this.axios
      .post("/admin/resellers/create", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  update = (payload) => {
    return this.axios
      .post("/admin/resellers/update", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  delete = (id) => {
    return this.axios
      .post("/admin/resellers/delete", { id })
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  paginate = (payload) => {
    return this.axios
      .post("/admin/resellers/paginate", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };
}

export const resellerService = new ResellerService();
