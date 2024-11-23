import { configureStore } from "@reduxjs/toolkit";
import questionApi from "src/features/question/questionApi.js";

const reduxStore = configureStore({
    reducer: {
        [questionApi.reducerPath]: questionApi.reducer,
    },
    middleware: (getDefaltMiddleware) => 
        getDefaltMiddleware().concat(questionApi.middleware),
});

export default reduxStore;
