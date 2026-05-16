"use client";

import { useState, useTransition } from "react";

const initialMessage = "Rellena el formulario para registrar una obra en local.";

export function AddArtworkForm() {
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
          const response = await fetch("/api/admin/artworks", {
            method: "POST",
            body: data,
          });
          const result = (await response.json()) as {
            ok: boolean;
            artworkId?: string;
            localPath?: string;
            torrentMagnet?: string;
            error?: string;
          };

          if (!result.ok) {
            setMessage(`Error: ${result.error ?? "No se pudo guardar la obra."}`);
            return;
          }

          setMessage(
            `Obra guardada: ${result.artworkId}. Archivo: ${result.localPath}. ${
              result.torrentMagnet ? "Torrent generado." : "Sin torrent por ahora."
            }`
          );
          form.reset();
        });
      }}
    >
      <div className="field-grid">
        <label>
          <span>ID opcional</span>
          <input name="id" placeholder="mi-obra" />
        </label>
        <label>
          <span>Titulo</span>
          <input name="title" required placeholder="Mi Obra" />
        </label>
        <label>
          <span>Autoria</span>
          <input name="author" required placeholder="Tu nombre o colectivo" />
        </label>
        <label>
          <span>Ano</span>
          <input name="year" type="number" required defaultValue={new Date().getFullYear()} />
        </label>
        <label>
          <span>Tipo de medio</span>
          <input name="mediaType" required placeholder="image, video, text, audio..." />
        </label>
        <label>
          <span>Estado</span>
          <select name="status" defaultValue="fragile">
            <option value="alive">alive</option>
            <option value="fragile">fragile</option>
            <option value="missing">missing</option>
            <option value="archived">archived</option>
          </select>
        </label>
      </div>

      <label>
        <span>Descripcion</span>
        <textarea
          name="description"
          required
          rows={5}
          placeholder="Describe la pieza, su forma y su situacion dentro del museo."
        />
      </label>

      <div className="field-grid">
        <label>
          <span>Tags</span>
          <input name="tags" placeholder="archivo,sonido,mapa" />
        </label>
        <label>
          <span>Ruta local manual</span>
          <input name="localPath" placeholder="public/media/mi-obra.jpg" />
        </label>
        <label>
          <span>Imagen de portada</span>
          <input name="coverImage" placeholder="public/uploads/portada.jpg" />
        </label>
        <label>
          <span>CID IPFS opcional</span>
          <input name="ipfsCid" placeholder="bafy..." />
        </label>
        <label>
          <span>Referencia permanente opcional</span>
          <input name="arweaveTx" placeholder="arweave tx" />
        </label>
      </div>

      <label>
        <span>Subir archivo local</span>
        <input name="file" type="file" />
      </label>

      <label className="checkbox-row">
        <input name="generateTorrent" type="checkbox" />
        <span>Generar .torrent local si el archivo queda dentro de `public/`</span>
      </label>

      <button type="submit" className="primary-button" disabled={isPending}>
        {isPending ? "Guardando..." : "Guardar obra"}
      </button>

      <p className="small-note">{message}</p>
    </form>
  );
}
