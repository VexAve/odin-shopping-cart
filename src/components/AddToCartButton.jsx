import Icon from "@mdi/react";
import { mdiCartPlus } from "@mdi/js";

function AddToCartButton({ onClick }) {
  return (
    <button onClick={onClick}>
      <Icon path={mdiCartPlus} title="Cart" size={1} />
      <span>Add</span>
    </button>
  )
}

export default AddToCartButton;
