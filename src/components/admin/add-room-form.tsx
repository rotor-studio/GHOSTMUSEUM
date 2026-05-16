"use client";

import { useState, useTransition } from "react";

const initialMessage = "Rellena este formulario para crear una sala o una bifurcacion simple.";

export function AddRoomForm() {
  const [message, setMessage] = useState(initialMessage);
  const [isPending, startTransition] = useTransition();

  return (
    <form
      className="admin-form"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);

        startTransition(async () => {
          const response = await fetch("/api/admin/rooms", {
            method: "POST",
            body: data,
          });
          const result = (await response.json()) as {
            ok: boolean;
            roomId?: string;
            error?: string;
          };

          if (!result.ok) {
            setMessage(`Error: ${result.error ?? "No se pudo guardar la sala."}`);
            return;
          }

          setMessage(`Sala guardada: ${result.roomId}. Ya deberia aparecer en /museum.`);
          form.reset();
        });
      }}
    >
      <div className="field-grid">
        <label>
          <span>ID opcional</span>
          <input name="id" placeholder="mi-sala" />
        </label>
        <label>
          <span>Titulo</span>
          <input name="title" required placeholder="Sala de archivos frágiles" />
        </label>
        <label>
          <span>Host ID</span>
          <input name="hostId" placeholder="ghost-museum-local" />
        </label>
        <label>
          <span>Estado</span>
          <select name="status" defaultValue="active">
            <option value="active">active</option>
            <option value="forked">forked</option>
            <option value="archived">archived</option>
          </select>
        </label>
      </div>

      <label>
        <span>Manifiesto de la sala</span>
        <textarea
          name="manifesto"
          required
          rows={4}
          placeholder="Explica por que existe esta sala y que relacion crea entre las piezas."
        />
      </label>

      <div className="field-grid">
        <label>
          <span>IDs de obras</span>
          <input name="artworkIds" placeholder="obra-1,obra-2" />
        </label>
        <label>
          <span>IDs de semillas</span>
          <input name="seedIds" placeholder="seed-1,seed-2" />
        </label>
        <label>
          <span>Tags</span>
          <input name="tags" placeholder="archivo,rescate,fork" />
        </label>
        <label>
          <span>Fork de otra sala</span>
          <input name="parentRoomId" placeholder="sala-original" />
        </label>
      </div>

      <div className="field-grid">
        <label>
          <span>Imagen de portada</span>
          <input name="coverImage" placeholder="public/uploads/portada-sala.jpg" />
        </label>
        <label>
          <span>CID IPFS opcional</span>
          <input name="ipfsCid" placeholder="bafy..." />
        </label>
      </div>

      <button type="submit" className="primary-button" disabled={isPending}>
        {isPending ? "Guardando..." : "Guardar sala"}
      </button>

      <p className="small-note">{message}</p>
    </form>
  );
}
