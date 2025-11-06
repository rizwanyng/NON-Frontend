import axios from "axios";
import ToastMessage from "../../Utils/ToastMessage";
import { Endpoints } from "../Endpoints";

export const FatechApi = (endpoint, data, option = false, isPost = false) => {
  return new Promise(async (resolve, reject) => {
    let options = {
      'Content-Type': 'application/json',
      Authorization:  "Bearer " + localStorage.getItem("token"),
    };
    try {
      let resp = await axios({
          headers: option ? option : options,
          baseURL: Endpoints.baseUrl,
          url: endpoint,
          data: data ? data : null,
          method: "GET",
      });
      if (resp && resp.data.status == 401) {
        ToastMessage.Error("Session Expired! Please login again.");
        return;
      }
      if (resp.data.status == 210) {
        if (resp.data.message) {
          ToastMessage.Error(resp.data.message);
        } else if (resp.data.errors && typeof resp.data.errors == "string") {
          ToastMessage.Error(resp.data.errors);
        } else if (typeof resp.data.errors == "object") {
          ToastMessage.Error(resp.data.errors.errorCode);
        }
        reject(resp.data);
        return;
      } else {
        // console.log('step2')
        resolve(resp.data);
      }
    } catch (e) {
      if (e.response && e.response.status == 401) {
      }
      reject(e);
    }
  });
};
