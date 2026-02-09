import { AxiosService } from "@/services/axios.service";

class DashboardService extends AxiosService {
  constructor() {
    super();
  }

  getStats = ({ site }) => {
    const tzoffset = new Date().getTimezoneOffset();
    return this.axios
      .post("/admin/statistics", { tzoffset, site })
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  getAnalytics = ({ site }) => {
    const tzoffset = new Date().getTimezoneOffset();
    return this.axios
      .post("/admin/analytics", { tzoffset, site })
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  getWorldDistribution = ({ site }) => {
    const tzoffset = new Date().getTimezoneOffset();
    return this.axios
      .post("/admin/world-distribution", { tzoffset, site })
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };
}

export const dashboardService = new DashboardService();
