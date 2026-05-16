"use client";

import { useState, useTransition } from "react";

const initialMessage =
  "Rellena este formulario para registrar una semilla curatorial: una propuesta inicial.";

export function AddSeedForm() {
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
          const response = await fetch("/api/admin/seeds", {
            method: "POST",
            body: data,
          });
          const result = (await response.json()) as {
            ok: boolean;
            seedId?: string;
            error?: string;
          };

          if (!result.ok) {
            setMessage(`Error: ${result.error ?? "No se pudo guardar la semilla."}`);
            return;
          }

          setMessage(`Semilla guardada: ${result.seedId}. Ya deberia aparecer en /museum.`);
          form.reset();
        });
      }}
    >
      <div className="field-grid">
        <label>
          <span>ID opcional</span>
          <input name="id" placeholder="mi-semilla" />
        </label>
        <label>
          <span>Titulo</span>
          <input name="title" required placeholder="Propuesta de sala domestica" />
        </label>
        <label>
          <span>Artwork ID opcional</span>
          <input name="artworkId" placeholder="obra-existente" />
        </label>
        <label>
          <span>Host ID</span>
          <input name="proposerHostId" placeholder="ghost-museum-local" />
        </label>
      </div>

      <div className="field-grid">
        <label>
          <span>Autoria</span>
          <input name="author" placeholder="Tu nombre o colectivo" />
        </label>
        <label>
          <span>Licencia</span>
          <input name="license" placeholder="CC BY-SA, pending..." />
        </label>
        <label>
          <span>Estado legal</span>
          <input name="legalStatus" placeholder="clear, unknown..." />
        </label>
        <label>
          <span>Estado</span>
          <select name="status" defaultValue="seed">
            <option value="seed">seed</option>
            <option value="alive">alive</option>
            <option value="fragile">fragile</option>
            <option value="controversial">controversial</option>
            <option value="orphaned">orphaned</option>
            <option value="ghost">ghost</option>
            <option value="lost">lost</option>
            <option value="invoked">invoked</option>
          </select>
        </label>
      </div>

      <label>
        <span>Declaracion curatorial</span>
        <textarea
          name="declaration"
          required
          rows={4}
          placeholder="Explica por que esta propuesta existe y que pide al museo."
        />
      </label>

      <div className="field-grid">
        <label>
          <span>Ruta local opcional</span>
          <input name="localPath" placeholder="public/uploads/mi-archivo.jpg" />
        </label>
        <label>
          <span>Imagen de portada</span>
          <input name="coverImage" placeholder="public/uploads/mi-portada.jpg" />
        </label>
        <label>
          <span>CID IPFS opcional</span>
          <input name="ipfsCid" placeholder="bafy..." />
        </label>
        <label>
          <span>Magnet opcional</span>
          <input name="torrentMagnet" placeholder="magnet:?..." />
        </label>
        <label>
          <span>Relacion con obras</span>
          <input name="relatedArtworkIds" placeholder="obra-1,obra-2" />
        </label>
      </div>

      <label>
        <span>Tags</span>
        <input name="tags" placeholder="seed,archivo,propuesta" />
      </label>

      <button type="submit" className="primary-button" disabled={isPending}>
        {isPending ? "Guardando..." : "Guardar semilla"}
      </button>

      <p className="small-note">{message}</p>
    </form>
  );
}
