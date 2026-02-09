import { AxiosService } from "@/services/axios.service";

class DomainService extends AxiosService {
  constructor() {
    super();
  }

  create(payload) {
    return this.axios
      .post("/admin/domains/create", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  }

  update(payload) {
    return this.axios
      .post("/admin/domains/update", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  }

  paginate(payload) {
    return this.axios
      .post("/admin/domains/paginate", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  }

  deleteById = (id) => {
    return this.axios
      .post("/admin/domains/delete", { id })
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  getActiveDomains = () => {
    return this.axios
      .post("/admin/domains/list-active", {})
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  massChange = (oldDns, newDns) => {
    return this.axios
      .post("/admin/playlists/mass-change", {
        old: {
          host: oldDns.host,
          domain: oldDns.domain,
        },
        new: {
          domain: newDns.domain,
          host: newDns.host,
        },
      })
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };
}

export const domainService = new DomainService();
