import { AxiosService } from "@/services/axios.service";
import { getTimestamp } from "@/utils";

class SupportService extends AxiosService {
  constructor() {
    super();
  }

  recoverMacAddress(payload) {
    return this.axios
      .post("/admin/support/recover-mac", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  }

  getOverview({ dateFrom, dateTo, ...payload}) {
    payload.dateFrom = getTimestamp(dateFrom);
    payload.dateTo = getTimestamp(dateTo);
    return this.axios
      .post("/admin/overview", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  }
}

export const supportService = new SupportService();
