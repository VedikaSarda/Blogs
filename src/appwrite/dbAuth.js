import { Config } from "../config/config";
import { Client, ID, Databases, Storage, Query } from "appwrite";
export class DBAuthService{
    client = new Client();
    databases;
    storage;
    constructor(){
        this.client
        .setEndpoint(Config.appwriteUrl)
        .setProject(Config.appWriteProjectId)

        this.databases = new Databases(this.client);
        this.storage = new Storage(this.client);
    }
    async createPost({title, slug, content, featuredImg, status, userId}){
         try {
            return await this.databases.createDocument(
                Config.appWriteDatabaseId,
                Config.appWriteCollectionID,
                slug, //document ID
                {
                title,
                content,
                featuredImg,
                status,
                userId
                }

            )
         } catch (error) {
            throw error
         }
    }
    async updatePost(slug, {title, content, featuredImg, status}){
        try {
            return await this.databases.updateDocument(
           Config.appWriteDatabaseId,
           Config.appWriteCollectionID,
           slug,
           {
            title,
            featuredImg,
            content,
            status
           }
        )
        } catch (error) {
          throw error  
        }
    }
    async deletePost({slug}){
       try {
         await this.databases.deleteDocument(
            Config.appWriteDatabaseId,
            Config.appWriteCollectionID,
            slug
        )
        return true;
       } catch (error) {
       console.log(error)
        return false;
       }
    } 
    async getPost(slug){
        try {
            return await this.databases.getDocument(
                Config.appWriteDatabaseId,
                Config.appWriteCollectionID,
                slug
            )
        } catch (error) {
            throw error
        }
    }
        async listAllPost(
            queries=[
                Query.equal("status", "Active")
            ]
        ) {
            try {
                return await this.databases.listDocuments(
                    Config.appWriteDatabaseId,
                    Config.appWriteCollectionID,
                    queries,
                    100, //pagination
                )
            } catch (error) {
                throw error
        }
    }
    async uploadFile(File){
        try {
           return  await this.storage.uploadFile(
            Config.appWriteBucketId,
            ID.unique(),
            File
           )
        } catch (error) {
           console.log(error)
           return false;
        }
    }
    async deleteFile(fileID){
        try {
           await this.storage.deleteFile(
  Config.appWriteBucketId,
   fileID
           )
           return true
        } catch (error) {
            console.log(error)
            return false;
        }
    }
    
   filePreview(FileId){
return this.storage.getFilePreview(
    Config.appWriteBucketId,
    FileId
)
    }
}

const dbAuthService = new DBAuthService();
export default dbAuthService;