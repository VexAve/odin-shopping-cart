import Icon from "@mdi/react";
import { mdiMinusThick, mdiPlusThick, mdiDelete } from "@mdi/js";

function NumberInput({ value, onChange }) {
  return (
    <div>
      <button onClick={() => onChange(value - 1)}>
        <Icon
          path={value === 1 ? mdiDelete : mdiMinusThick}
          title={value === 1 ? "Delete" : "Minus"}
          size={1}
        />
      </button>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
      />
      <button onClick={() => onChange(value + 1)}>
        <Icon path={mdiPlusThick} title="Plus" size={1} />
      </button>
    </div>
  );
}

export default NumberInput;
