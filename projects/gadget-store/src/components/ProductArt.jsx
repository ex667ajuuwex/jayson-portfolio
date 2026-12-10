/** Product "photo": a soft gradient tile with the product's icon. */
export default function ProductArt({ product, size = 72 }) {
  const Icon = product.icon;
  return (
    <div className="art" style={{ "--a": product.tint[0], "--b": product.tint[1] }}>
      <Icon size={size} strokeWidth={1.4} />
    </div>
  );
}
