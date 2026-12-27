import { useState } from "react";
import { INITIAL_FORM, STATUS_OPTIONS } from "../../constants/applications";
import { formatDateTime } from "../../utils/date";
import './index.css'

export default function AddApplicationButton({ onAdd }) {
    const [isOpen, setIsOpen] = useState(false);
    const [form, setForm] = useState(INITIAL_FORM);
    const [openedAt, setOpenedAt] = useState("");

    function handleOpen() {
        setIsOpen(true);
        setOpenedAt(new Date().toISOString());
    }

    function handleClose() {
        setIsOpen(false);
        setForm({ ...INITIAL_FORM });
    }

    function handleChange(e) {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        const newApplication = {
            id: crypto.randomUUID(),
            role: form.role.trim(),
            company: form.company.trim(),
            location: form.location.trim(),
            status: form.status,
            createdAt: new Date().toISOString()
        };

        onAdd(newApplication);
        handleClose();
    }

    return (
        <div>
            <button type="button" onClick={handleOpen}>
                + Add
            </button>
            {isOpen && (
                <div className="modal" onClick={(e) => {
                    if (e.target === e.currentTarget) {
                        handleClose();
                    }
                }}
                >
                    <div role="dialog" aria-modal="true">
                        <div className="modal-top">
                            <h2>Add Application</h2>

                            <button type="button" onClick={handleClose} className="cross">
                                X
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="form-inputs">
                            <label>
                                Role
                                <input
                                    name="role"
                                    value={form.role}
                                    onChange={handleChange}
                                    required
                                />
                            </label>

                            <label>
                                Company
                                <input
                                    name="company"
                                    value={form.company}
                                    onChange={handleChange}
                                    required
                                />
                            </label>

                            <label>
                                Location
                                <input
                                    name="location"
                                    value={form.location}
                                    onChange={handleChange}
                                    required
                                />
                            </label>

                            <label>
                                Status
                                <select
                                    name="status"
                                    value={form.status}
                                    onChange={handleChange}
                                >
                                    {STATUS_OPTIONS.map((option) => (
                                        <option key={option} value={option}>
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <p>Opened at: {formatDateTime(openedAt)}</p>

                            <button type="button" onClick={handleClose} className="cancel">
                                Cancel
                            </button>

                            <button type="submit" className="save">
                                Save
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}