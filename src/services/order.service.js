import { AxiosService } from "@/services/axios.service";
import { getTimestamp } from "@/utils";

class OrderService extends AxiosService {
  constructor() {
    super();
  }

  paginate(payload) {
    const {
      filter: { dateFrom, dateTo, ...filter1 },
      ...payload1
    } = payload;

    if (dateFrom) filter1.dateFrom = getTimestamp(dateFrom);
    if (dateTo) filter1.dateTo = getTimestamp(dateTo);

    return this.axios
      .post("/admin/orders/paginate", {
        ...payload1,
        filter: filter1,
      })
      .then((res) => res.data)
      .catch(this.processAxiosError);
  }
}

export const orderService = new OrderService();
