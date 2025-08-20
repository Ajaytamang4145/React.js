import Price from "./Price";
import "./ProductTab.css";

export default function ProductTab({ title, idx }) {
  let oldPrices = ["12,569", "11,900", "1,599", "599"];
  let newPrices = ["8,999", "9,199", "899", "399"];
  let descriptions = [
    ["8,000 DPI", "5 Programmable buttons"],
    ["intuitive surface", "designed for ipad pro"],
    ["designed for ipad pro", "intuitive surface"],
    ["wireless", "optical orientation"],
  ];
  return (
    <div className="ProductTab">
      <h3>{title}</h3>
      <p>{descriptions[idx][0]}</p>
      <p>{descriptions[idx][1]}</p>
      <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]} />
    </div>
  );
}
