export const buildCartResponse = (cart, products) => {
  const items = (cart?.items ?? [])
    .map((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      if (!product) {
        return null;
      }

      const unitPrice = Number(product.price);
      const quantity = Number(item.quantity);

      return {
        productId: product.id,
        name: product.name,
        price: unitPrice,
        quantity,
        image: product.image,
        subtotal: Number((unitPrice * quantity).toFixed(2))
      };
    })
    .filter(Boolean);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = Number(
    items.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2)
  );

  return {
    items,
    summary: {
      totalItems,
      totalAmount
    }
  };
};