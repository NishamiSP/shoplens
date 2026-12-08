// Typed versions of the react-redux hooks. Use these instead of
// plain useDispatch/useSelector everywhere in the app.

import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './index';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
