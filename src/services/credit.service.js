import { AxiosService } from "@/services/axios.service";

class CreditService extends AxiosService {
  constructor() {
    super();
  }

  paginate(payload) {
    return this.axios
      .post("/admin/credit-history/paginate", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  }
}

export const creditService = new CreditService();
