import { AxiosService } from "@/services/axios.service";
import { getTimestamp } from "@/utils";
// import { tokenService } from "@/services/token.service";

class DeviceService extends AxiosService {
  constructor() {
    super();
  }

  paginate = async (payload) => {
    const {
      filter: { dateFrom, dateTo, ...filter1 },
      ...payload1
    } = payload;
    if (dateFrom) filter1.dateFrom = getTimestamp(dateFrom);
    if (dateTo) filter1.dateTo = getTimestamp(dateTo);
    return this.axios
      .post("/admin/devices/paginate", { ...payload1, filter: filter1 })
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  getByMacAddress = async (mac_address) => {
    return this.axios
      .post("admin/devices/info", { mac_address })
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  activate = async (payload) => {
    return this.axios
      .post("/admin/devices/activate", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  deactivate = async (mac_address) => {
    return this.axios
      .post("/admin/devices/deactivate", { mac_address })
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  recoverMacAddress = async (new_mac, old_mac) => {
    return this.axios
      .post("/admin/devices/recover-mac", { new_mac, old_mac })
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  updateAdditionalInfo = async (payload) => {
    return this.axios
      .post("/admin/devices/update-additional", payload)
      .catch(this.processAxiosError);
  };

  deleteById = async (id) => {
    return this.axios
      .post("/admin/devices/delete", { id })
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  addPaidDevice = async (mac_address) => {
    return this.axios
      .post("/admin/devices/add-paid-device", { mac_address })
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  getDeviceProfile = (mac_address) => {
    return this.axios
      .get(`/reseller/device-profiles/${mac_address}`)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };

  paginateDevicePlaylists = (payload) => {
    return this.axios
      .post("/admin/devices/playlists/paginate", payload)
      .then((res) => res.data)
      .catch(this.processAxiosError);
  };
}

export const deviceService = new DeviceService();
