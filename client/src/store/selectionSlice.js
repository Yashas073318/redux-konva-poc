import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    selectedNodeId: null,
};

const selectionSlice = createSlice({
    name: 'selection',
    initialState,
    reducers: {
        selectNode: (state, action) => {
            state.selectedNodeId = action.payload;
        },
        clearSelection: (state) => {
            state.selectedNodeId = null;
        },
    },
});

export const { selectNode, clearSelection } = selectionSlice.actions;
export default selectionSlice.reducer;
