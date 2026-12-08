// The inline "edit title" form in the product modal.
// Form drafts in Redux are common in "one big store" apps;
// Phase 2 keeps the draft in local useState instead.

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { saveTitle } from '../thunks';
import type { Status } from '../types';
import { closeProduct, openProduct } from './productDetailSlice';

interface EditState {
  isEditing: boolean;
  draft: string;
  status: Status;
  error: string | null;
}

const initialState: EditState = {
  isEditing: false,
  draft: '',
  status: 'idle',
  error: null,
};

const editSlice = createSlice({
  name: 'edit',
  initialState,
  reducers: {
    startEdit(state, action: PayloadAction<string>) {
      state.isEditing = true;
      state.draft = action.payload;
      state.error = null;
    },
    changeDraft(state, action: PayloadAction<string>) {
      state.draft = action.payload;
    },
    cancelEdit() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      // Reset the form whenever a different product is opened or the modal closes.
      .addCase(openProduct, () => initialState)
      .addCase(closeProduct, () => initialState)
      .addCase(saveTitle.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(saveTitle.fulfilled, () => initialState)
      .addCase(saveTitle.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Could not save the title';
      });
  },
});

export const { startEdit, changeDraft, cancelEdit } = editSlice.actions;
export default editSlice.reducer;

// ---------- Selectors ----------

interface WithEdit {
  edit: EditState;
}

export const selectEdit = (state: WithEdit) => state.edit;