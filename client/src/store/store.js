import { configureStore } from '@reduxjs/toolkit';
    import selectionReducer from './selectionSlice';
    import themeReducer from './themeSlice';
    
    export const store = configureStore({
        reducer: {
            selection: selectionReducer,
            theme: themeReducer,
        },
    });
    
