"use client";

import { useState, useTransition } from "react";

export function AddHostForm() {
  const [message, setMessage] = useState("Rellena este formulario para crear un huesped.");
  const [isPending, startTransition] = useTransition();

  return (
    <form
      className="admin-form"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);

        startTransition(async () => {
          const response = await fetch("/api/admin/hosts", {
            method: "POST",
            body: data,
          });
          const result = (await response.json()) as { ok: boolean; hostId?: string; error?: string };

          if (!result.ok) {
            setMessage(`Error: ${result.error ?? "No se pudo guardar el huesped."}`);
            return;
          }

          setMessage(`Huesped guardado: ${result.hostId}.`);
          form.reset();
        });
      }}
    >
      <div className="field-grid">
        <label>
          <span>ID opcional</span>
          <input name="id" placeholder="mi-host" />
        </label>
        <label>
          <span>Alias</span>
          <input name="alias" required placeholder="Casa del museo" />
        </label>
        <label>
          <span>Clave publica</span>
          <input name="publicKey" required placeholder="ed25519:..." />
        </label>
        <label>
          <span>Localizacion</span>
          <input name="location" required placeholder="Gijon, Raspberry Pi..." />
        </label>
      </div>

      <label>
        <span>Declaracion del huesped</span>
        <textarea
          name="statement"
          required
          rows={4}
          placeholder="Explica que cuida este huesped y por que existe."
        />
      </label>

      <div className="field-grid">
        <label>
          <span>Modos de almacenamiento</span>
          <input name="storageModes" placeholder="local,torrent,ipfs" />
        </label>
        <label>
          <span>Care score</span>
          <input name="careScore" type="number" defaultValue={1} />
        </label>
        <label>
          <span>Obras alojadas</span>
          <input name="hostedArtworkIds" placeholder="obra-1,obra-2" />
        </label>
        <label>
          <span>Semillas alojadas</span>
          <input name="hostedSeedIds" placeholder="seed-1,seed-2" />
        </label>
      </div>

      <label>
        <span>Salas adoptadas</span>
        <input name="adoptedRoomIds" placeholder="sala-1,sala-2" />
      </label>

      <button type="submit" className="primary-button" disabled={isPending}>
        {isPending ? "Guardando..." : "Guardar huesped"}
      </button>
      <p className="small-note">{message}</p>
    </form>
  );
}
