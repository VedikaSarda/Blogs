export const Config = {
    appwriteUrl: String(import.meta.env.VITE_REACT_APP_APPWRITE_URL),
    appWriteProjectId: String(import.meta.env.VITE_REACT_APP_PROJECT_ID),
    appWriteDatabaseId: String(import.meta.env.VITE_REACT_APP_DATABASE_ID),
    appWriteCollectionID:String(import.meta.env.VITE_REACT_APP_COLLECTION_ID),
    appWriteBucketId:String(import.meta.env.VITE_REACT_APP_BUCKET_ID),
    tinymce_apikey: String(import.meta.env.VITE_REACT_APP_TINYMCE_APIKEY)
}