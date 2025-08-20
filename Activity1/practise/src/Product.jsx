import ProductList from "./ProductTab";

export default function Product() {
  let styles = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
  };
  return (
    <div className="Product" style={styles}>
      <ProductList title="Logictech MX Master" idx={0} />
      <ProductList title="Logictech MX Master" idx={1} />
      <ProductList title="Logictech MX Master" idx={2} />
      <ProductList title="Logictech MX Master" idx={3} />
    </div>
  );
}
