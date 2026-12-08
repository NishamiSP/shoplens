import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../../features/products/types';
import { loadProduct, saveTitle } from '../thunks';
import type { Status } from '../types';

interface ProductDetailState {
  /** Which product the modal shows. In Phase 2 this becomes ?product=<id>. */
  selectedId: number | null;
  product: Product | null;
  status: Status;
  error: string | null;
}

const initialState: ProductDetailState = {
  selectedId: null,
  product: null,
  status: 'idle',
  error: null,
};

const productDetailSlice = createSlice({
  name: 'productDetail',
  initialState,
  reducers: {
    openProduct(state, action: PayloadAction<number>) {
      state.selectedId = action.payload;
    },
    closeProduct(state) {
      state.selectedId = null;
      state.product = null;
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadProduct.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadProduct.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.product = action.payload;
      })
      .addCase(loadProduct.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Something went wrong';
      })
      // ...and here is the second copy of the same product to keep in sync.
      .addCase(saveTitle.fulfilled, (state, action) => {
        if (state.product?.id === action.payload.id) {
          state.product.title = action.payload.title;
        }
      });
  },
});

export const { openProduct, closeProduct } = productDetailSlice.actions;
export default productDetailSlice.reducer;

// ---------- Selectors ----------

interface WithProductDetail {
  productDetail: ProductDetailState;
}

export const selectSelectedProductId = (state: WithProductDetail) => state.productDetail.selectedId;
export const selectProductDetail = (state: WithProductDetail) => state.productDetail.product;
export const selectProductDetailStatus = (state: WithProductDetail) => state.productDetail.status;
export const selectProductDetailError = (state: WithProductDetail) => state.productDetail.error;