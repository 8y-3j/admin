import { AxiosService } from "@/services/axios.service";

class PlaylistService extends AxiosService {
  constructor() {
    super();
  }

  paginate = (payload) => {
    return this.axios
      .post("/admin/devices/playlists/paginate", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  createOrUpdate = (payload) => {
    return this.axios
      .post("/admin/devices/playlist", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  deleteById = (payload) => {
    return this.axios
      .post("/admin/devices/playlists/delete", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };
}

export const playlistService = new PlaylistService();
