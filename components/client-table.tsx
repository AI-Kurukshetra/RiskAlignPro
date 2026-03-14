"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { useClients } from "@/hooks/use-clients";
import type { Client } from "@/types/domain";

export function ClientTable({ initialClients }: { initialClients: Client[] }) {
  const router = useRouter();
  const { data: clients } = useClients(initialClients);
  const [form, setForm] = useState({ name: "", email: "", age: "35" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function createClient() {
    setError("");
    setSuccess("");

    if (!form.name.trim() || !form.email.trim()) {
      setError("Name and email are required.");
      return;
    }

    setSubmitting(true);

    const response = await fetch("/api/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim(),
        age: Number(form.age),
      }),
    });

    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as { error?: string } | null;
      setError(payload?.error ?? "Could not create the client.");
      setSubmitting(false);
      return;
    }

    setForm({ name: "", email: "", age: "35" });
    setSuccess("Client added successfully.");
    setSubmitting(false);
    router.refresh();
  }

  async function deleteClient(id: string) {
    await fetch(`/api/clients/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
          <div className="grid flex-1 gap-4 md:grid-cols-3">
            <label className="text-sm font-medium text-slate-700">
              Client name
              <input
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-500"
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                placeholder="Olivia Carter"
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Email
              <input
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-500"
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                placeholder="olivia@example.com"
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Age
              <input
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-500"
                value={form.age}
                onChange={(event) => setForm((current) => ({ ...current, age: event.target.value }))}
                type="number"
              />
            </label>
          </div>
          <button
            className="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
            onClick={createClient}
            disabled={submitting}
          >
            {submitting ? "Saving..." : "Add client"}
          </button>
        </div>
        {error ? <p className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p> : null}
        {success ? <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</p> : null}
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-slate-500">
            <tr>
              <th className="px-5 py-4 font-medium">Client</th>
              <th className="px-5 py-4 font-medium">Email</th>
              <th className="px-5 py-4 font-medium">Age</th>
              <th className="px-5 py-4 font-medium">Profile</th>
              <th className="px-5 py-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {clients.map((client) => (
              <tr key={client.id}>
                <td className="px-5 py-4 font-medium text-slate-900">{client.name}</td>
                <td className="px-5 py-4 text-slate-500">{client.email}</td>
                <td className="px-5 py-4 text-slate-500">{client.age}</td>
                <td className="px-5 py-4 text-slate-500">Suitability ready</td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <Link href={`/dashboard/clients/${client.id}`} className="font-medium text-indigo-600 hover:text-indigo-700">
                      View
                    </Link>
                    <button className="text-rose-600 hover:text-rose-700" onClick={() => deleteClient(client.id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
