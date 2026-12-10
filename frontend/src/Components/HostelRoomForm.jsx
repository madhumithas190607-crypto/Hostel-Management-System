import { useState } from "react";

const emptyForm = {
  roomNo: "",
  block: "",
  capacity: "",
  roomType: ""
};

function HostelRoomForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(() => ({
    roomNo: initial?.roomNo ?? "",
    block: initial?.block ?? "",
    capacity: initial?.capacity ?? "",
    roomType: initial?.roomType ?? ""
  }));

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const ok = await onSave({
      ...form,
      capacity: Number(form.capacity)
    });

    if (ok && !initial) {
      setForm({ ...emptyForm });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>
        {initial ? `Edit room #${initial.id}` : "Add hostel room"}
      </h3>

      <input
        name="roomNo"
        placeholder="Room Number"
        value={form.roomNo}
        onChange={handleChange}
        required
      />

      <input
        name="block"
        placeholder="Block"
        value={form.block}
        onChange={handleChange}
        required
      />

      <input
        name="capacity"
        type="number"
        min="1"
        placeholder="Capacity"
        value={form.capacity}
        onChange={handleChange}
        required
      />

      <select
        name="roomType"
        value={form.roomType}
        onChange={handleChange}
        required
      >
        <option value="">Select Room Type</option>
        <option value="Single Sharing">Single Sharing</option>
        <option value="Double Sharing">Double Sharing</option>
        <option value="Triple Sharing">Triple Sharing</option>
        <option value="Four Sharing">Four Sharing</option>
      </select>

      <div>
        <button type="submit">
          {initial ? "Update Room" : "Add Room"}
        </button>

        {initial && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default HostelRoomForm;