"use client";

import { useState, useTransition } from "react";

export function AddEventForm() {
  const [message, setMessage] = useState(
    "Rellena este formulario para registrar un acto de cuidado."
  );
  const [isPending, startTransition] = useTransition();

  return (
    <form
      className="admin-form"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);

        startTransition(async () => {
          const response = await fetch("/api/admin/events", {
            method: "POST",
            body: data,
          });
          const result = (await response.json()) as {
            ok: boolean;
            eventId?: string;
            error?: string;
          };

          if (!result.ok) {
            setMessage(`Error: ${result.error ?? "No se pudo guardar el acto."}`);
            return;
          }

          setMessage(`Acto guardado: ${result.eventId}.`);
          form.reset();
        });
      }}
    >
      <div className="field-grid">
        <label>
          <span>ID opcional</span>
          <input name="id" placeholder="acto-cuidado-1" />
        </label>
        <label>
          <span>Host actor</span>
          <input name="actorHostId" placeholder="ghost-museum-local" />
        </label>
        <label>
          <span>Tipo de acto</span>
          <select name="eventType" defaultValue="proposed">
            <option value="proposed">proposed</option>
            <option value="hosted">hosted</option>
            <option value="restored">restored</option>
            <option value="annotated">annotated</option>
            <option value="forked">forked</option>
            <option value="translated">translated</option>
            <option value="linked">linked</option>
            <option value="adopted">adopted</option>
            <option value="invoked">invoked</option>
          </select>
        </label>
        <label>
          <span>Tipo de sujeto</span>
          <select name="subjectType" defaultValue="artwork">
            <option value="artwork">artwork</option>
            <option value="seed">seed</option>
            <option value="room">room</option>
            <option value="host">host</option>
          </select>
        </label>
      </div>

      <div className="field-grid">
        <label>
          <span>ID del sujeto</span>
          <input name="subjectId" required placeholder="obra-o-sala" />
        </label>
        <label>
          <span>Firma opcional</span>
          <input name="signature" placeholder="sig-..." />
        </label>
      </div>

      <label>
        <span>Nota</span>
        <textarea
          name="note"
          required
          rows={4}
          placeholder="Describe la accion realizada: proponer, alojar, traducir, restaurar..."
        />
      </label>

      <button type="submit" className="primary-button" disabled={isPending}>
        {isPending ? "Guardando..." : "Guardar acto"}
      </button>
      <p className="small-note">{message}</p>
    </form>
  );
}
