"use client";

import { useState, useTransition } from "react";

export function AddRelationForm() {
  const [message, setMessage] = useState("Rellena este formulario para relacionar piezas o salas.");
  const [isPending, startTransition] = useTransition();

  return (
    <form
      className="admin-form"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);

        startTransition(async () => {
          const response = await fetch("/api/admin/relations", {
            method: "POST",
            body: data,
          });
          const result = (await response.json()) as {
            ok: boolean;
            relationId?: string;
            error?: string;
          };

          if (!result.ok) {
            setMessage(`Error: ${result.error ?? "No se pudo guardar la relacion."}`);
            return;
          }

          setMessage(`Relacion guardada: ${result.relationId}.`);
          form.reset();
        });
      }}
    >
      <div className="field-grid">
        <label>
          <span>ID opcional</span>
          <input name="id" placeholder="rel-obra-a-obra-b" />
        </label>
        <label>
          <span>Creada por host</span>
          <input name="createdByHostId" placeholder="ghost-museum-local" />
        </label>
        <label>
          <span>Desde</span>
          <input name="fromId" required placeholder="obra-o-sala-origen" />
        </label>
        <label>
          <span>Tipo origen</span>
          <select name="fromType" defaultValue="artwork">
            <option value="artwork">artwork</option>
            <option value="seed">seed</option>
            <option value="room">room</option>
          </select>
        </label>
      </div>

      <div className="field-grid">
        <label>
          <span>Hacia</span>
          <input name="toId" required placeholder="obra-o-sala-destino" />
        </label>
        <label>
          <span>Tipo destino</span>
          <select name="toType" defaultValue="artwork">
            <option value="artwork">artwork</option>
            <option value="seed">seed</option>
            <option value="room">room</option>
          </select>
        </label>
        <label>
          <span>Tipo de relacion</span>
          <select name="relationType" defaultValue="responds_to">
            <option value="responds_to">responds_to</option>
            <option value="contradicts">contradicts</option>
            <option value="documents">documents</option>
            <option value="derives_from">derives_from</option>
            <option value="restores">restores</option>
            <option value="recalls">recalls</option>
            <option value="buries">buries</option>
            <option value="forks">forks</option>
          </select>
        </label>
      </div>

      <label>
        <span>Nota</span>
        <textarea name="note" required rows={4} placeholder="Explica la relacion de forma simple." />
      </label>

      <button type="submit" className="primary-button" disabled={isPending}>
        {isPending ? "Guardando..." : "Guardar relacion"}
      </button>
      <p className="small-note">{message}</p>
    </form>
  );
}
