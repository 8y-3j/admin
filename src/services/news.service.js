import { AxiosService } from "@/services/axios.service";

class NewsService extends AxiosService {
  constructor() {
    super();
  }

  create(payload) {
    return this.axios
      .post("/admin/news/create", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  }

  update(payload) {
    return this.axios
      .post("/admin/news/update", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  }

  paginate(payload) {
    return this.axios
      .post("/admin/news/paginate", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  }

  deleteById = (id) => {
    return this.axios
      .post("/admin/news/delete", { id })
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };
}

export const newsService = new NewsService();
