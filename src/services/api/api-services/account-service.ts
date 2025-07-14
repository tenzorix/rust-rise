import { axiosInstance } from "../axios";

export default class AccountService {
    static getAccount = async () => {
        return await axiosInstance.get("/account/me/get");
    };
}
