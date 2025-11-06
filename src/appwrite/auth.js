import { Config } from "../config/config";
import {Client, Account, ID} from "appwrite"
class AuthService {
    client = new Client();
    account; // account will me made after client is name
    constructor(){
        this.client
        .setEndpoint(Config.appwriteUrl)
        .setProject(Config.appWriteProjectId)
        this.account = new Account(this.client)
    }
async createAccount({email, password, name}) {
        try {
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            if (userAccount) {
                // call another method
                return this.login({email, password});
            } else {
               return  userAccount;
            }
        } catch (error) {
            throw error;
        }
    }

    async login({email, password}) {
        try {
            return await this.account.createEmailPasswordSession(email, password);
        } catch (error) {
            throw error;
        }
    }
 async getCurrentUser(){
    try {
        return await this.account.get();
    } catch (error) {
        throw error;
    }
   
   } 

   async logout(){
    await this.account.deleteSession('current')
   }
}
const authService = new AuthService();
export default authService