import {configureStore} from "@reduxjs/toolkit";
import reducer from './authSlice.js'
const Store = configureStore({
    reducer: {
        auth: reducer
    }
})
export default Store; 