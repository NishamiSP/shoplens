/** Lifecycle of one async request, tracked by hand in each slice. */
export type Status = 'idle' | 'loading' | 'succeeded' | 'failed';
