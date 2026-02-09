import { AxiosService } from "@/services/axios.service";

class SubresellerService extends AxiosService {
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
      .post("/admin/resellers-2/create", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  update = (payload) => {
    return this.axios
      .post("/admin/resellers-2/update", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  delete = (id) => {
    return this.axios
      .post("/admin/resellers-2/delete", { id })
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  paginate = (payload) => {
    return this.axios
      .post("/admin/resellers-2/paginate", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };
}

export const subresellerService = new SubresellerService();
