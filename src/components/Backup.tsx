import { useRef } from 'react';
import type { Progress } from '../types';
import { downloadProgress, parseProgress } from '../lib/storage';
import { toast } from '../lib/toast';
import { UiIcon } from './Icons';

/** Exportar/importar o progresso num ficheiro JSON (substitui a sincronização online). */
export default function Backup({ progress, onImport }: { progress: Progress; onImport: (p: Progress) => void }) {
  const fileRef = useRef<HTMLInputElement>(null);
  return (
    <div className="card backup">
      <h2>Cópia de segurança</h2>
      <p className="mut">O progresso fica guardado neste navegador. Exporta um ficheiro para o levares para outro dispositivo ou para não o perderes se limpares os dados.</p>
      <div className="ract">
        <button
          className="btn ghost"
          onClick={() => {
            downloadProgress(progress);
            toast('Ficheiro de progresso exportado.', { kind: 'ok' });
          }}
        >
          <UiIcon name="download" size={18} /> Exportar progresso
        </button>
        <button className="btn ghost" onClick={() => fileRef.current?.click()}>
          <UiIcon name="upload" size={18} /> Importar progresso
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.target.value = '';
            if (!file) return;
            const p = parseProgress(await file.text());
            if (!p) {
              toast('Esse ficheiro não é um progresso válido desta app.', { kind: 'warn' });
              return;
            }
            onImport(p);
          }}
        />
      </div>
    </div>
  );
}
