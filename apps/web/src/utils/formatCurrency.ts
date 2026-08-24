export function formatPriceFa(price?: number) {
  // return new Intl.NumberFormat('fa-IR', {
  //   style: 'currency',
  //   currency: currency,
  //   minimumFractionDigits: 0,
  // }).format(price);
  return price?.toLocaleString('fa-IR');
}

export function formatPrice(price?: number) {
  return price?.toLocaleString('en-US'); // خروجی: 1,500,000
}
