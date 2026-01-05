import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";

export default function CustomerForm() {
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", notes: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const { data } = await api.get(`/customers/${id}`);
        setForm({
          name: data.name, email: data.email, phone: data.phone,
          company: data.company || "", notes: data.notes || ""
        });
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load customer");
      }
    })();
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (id) {
        await api.put(`/customers/${id}`, form);
      } else {
        await api.post("/customers", form);
      }
      nav("/");
    } catch (err) {
      const msg = err.response?.data?.message;
      const errs = err.response?.data?.errors;
      setError(msg || (errs ? errs.map(e => e.msg).join(", ") : "Save failed"));
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-xl font-semibold mb-4">{id ? "Edit customer" : "Add customer"}</h1>
      {error && <p className="text-red-600 mb-2">{error}</p>}
      <form onSubmit={submit} className="grid grid-cols-1 gap-3">
        <input className="border p-2 rounded" placeholder="Name" value={form.name}
               onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input className="border p-2 rounded" placeholder="Email" type="email" value={form.email}
               onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input className="border p-2 rounded" placeholder="Phone" value={form.phone}
               onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
        <input className="border p-2 rounded" placeholder="Company" value={form.company}
               onChange={(e) => setForm({ ...form, company: e.target.value })} />
        <textarea className="border p-2 rounded" placeholder="Notes" rows={4} value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <button className="bg-blue-600 text-white p-2 rounded">{id ? "Update" : "Create"}</button>
      </form>
    </div>
  );
}