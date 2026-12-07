const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

/** DummyJSON prices are in USD. */
export function formatPrice(value: number): string {
  return currency.format(value);
}
