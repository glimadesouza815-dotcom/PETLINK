import { FormEvent, useState } from 'react';
import { PetAlert, Sighting } from '../types';
import { statusMeta } from './PetFeedScreen';
import { PetImage } from './PetImage';

interface PetDetailModalProps {
  pet: PetAlert;
  onClose: () => void;
  onAddSighting: (petId: string, sighting: Sighting) => void;
  onMarkReunited: (petId: string) => void;
}

export function PetDetailModal({
  pet,
  onClose,
  onAddSighting,
  onMarkReunited,
}: PetDetailModalProps) {
  const [sightingLocation, setSightingLocation] = useState('');
  const [sightingNote, setSightingNote] = useState('');
  const [sightingAuthor, setSightingAuthor] = useState('');
  const [showPoster, setShowPoster] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [contactMsg, setContactMsg] = useState('');

  const meta = statusMeta(pet.status);

  const handleSightingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!sightingLocation.trim() || !sightingNote.trim()) return;

    onAddSighting(pet.id, {
      id: `s-${Date.now()}`,
      authorName: sightingAuthor.trim() || 'Vizinho da comunidade',
      location: sightingLocation.trim(),
      timeLabel: 'Agora mesmo',
      note: sightingNote.trim(),
    });
    setSightingLocation('');
    setSightingNote('');
    setSightingAuthor('');
  };

  const handleSendContact = (e: FormEvent) => {
    e.preventDefault();
    if (!contactMsg.trim()) return;
    setContactSent(true);
    setContactMsg('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pet-detail-title"
    >
      <div className="w-full max-w-3xl max-h-[92vh] bg-surface rounded-t-[24px] sm:rounded-[20px] border border-outline-variant overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="px-5 py-3.5 border-b border-outline-variant flex items-center justify-between gap-4 bg-surface shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`inline-flex items-center gap-1 font-label text-[13px] font-bold ${meta.textClass}`}
            >
              <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                {meta.icon}
              </span>
              <span>{meta.label}</span>
            </span>
            <span className="text-outline" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-[13px] font-semibold text-primary tabular-nums">
              #{pet.code}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes"
            className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center rounded-full text-primary hover:bg-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-5 sm:p-6 flex flex-col gap-6">
          {/* Top Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
            <div className="sm:col-span-5 aspect-[4/3] rounded-[14px] overflow-hidden bg-surface-container border border-outline-variant">
              <PetImage
                src={pet.imageUrl}
                alt={`${pet.name} — ${pet.breed}`}
                speciesLabel={pet.name}
              />
            </div>

            <div className="sm:col-span-7 flex flex-col gap-3">
              <div>
                <h2
                  id="pet-detail-title"
                  className="font-headline text-[24px] leading-[30px] font-extrabold text-primary"
                >
                  {pet.name}
                </h2>
                <p className="font-body text-[14px] text-on-surface-variant">
                  {pet.breed} · Porte {pet.size.toLowerCase()} · {pet.color}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2 text-[14px] bg-surface-container rounded-[12px] p-3.5">
                <div className="flex items-start gap-2">
                  <span
                    className="material-symbols-outlined text-[18px] text-secondary-deep mt-0.5"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <span>
                    <strong className="text-primary">{pet.neighborhood}</strong> —{' '}
                    {pet.referenceSpot} ({pet.dateTimeLabel})
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span
                    className="material-symbols-outlined text-[18px] text-secondary-deep mt-0.5"
                    aria-hidden="true"
                  >
                    sell
                  </span>
                  <span>{pet.collarInfo}</span>
                </div>
                {pet.rewardText && (
                  <div className="flex items-start gap-2 text-on-highlight-container font-bold">
                    <span
                      className="material-symbols-outlined text-[18px] text-highlight mt-0.5"
                      aria-hidden="true"
                    >
                      stars
                    </span>
                    <span>{pet.rewardText}</span>
                  </div>
                )}
              </div>

              <p className="font-body text-[14px] leading-[21px] text-on-surface-variant">
                {pet.description}
              </p>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowPoster((v) => !v)}
                  className="min-h-[42px] px-4 rounded-[10px] border border-outline-variant bg-surface font-label text-[13px] font-bold text-primary hover:bg-surface-container inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    description
                  </span>
                  <span>{showPoster ? 'Ocultar cartaz' : 'Cartaz de busca'}</span>
                </button>

                {pet.status !== 'reencontrado' && (
                  <button
                    type="button"
                    onClick={() => onMarkReunited(pet.id)}
                    className="min-h-[42px] px-4 rounded-[10px] bg-primary text-on-primary font-label text-[13px] font-bold hover:opacity-95 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Marcar como reencontrado</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Printable Search Poster Preview */}
          {showPoster && (
            <section className="rounded-[14px] border-2 border-dashed border-primary bg-primary-soft/40 p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-[13px] font-extrabold tracking-widest text-primary">
                  CARTAZ OFICIAL PETLINK · #{pet.code}
                </span>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="min-h-[36px] px-3 rounded-[8px] bg-primary text-on-primary font-label text-[12px] font-bold cursor-pointer"
                >
                  Imprimir / PDF
                </button>
              </div>
              <div className="bg-surface border border-outline-variant rounded-[12px] p-5 text-center flex flex-col items-center gap-3">
                <p className="font-display text-[22px] font-extrabold tracking-wide text-error">
                  {pet.status === 'perdido'
                    ? 'Procura-se'
                    : pet.status === 'encontrado'
                    ? 'Pet encontrado'
                    : 'Pet reencontrado'}
                </p>
                <div className="w-56 aspect-[4/3] rounded-[10px] overflow-hidden border border-outline-variant">
                  <PetImage src={pet.imageUrl} alt={pet.name} />
                </div>
                <p className="font-headline text-[20px] font-extrabold text-primary">
                  {pet.name} — {pet.breed}
                </p>
                <p className="font-body text-[14px] text-on-surface-variant max-w-md">
                  Visto em <strong>{pet.neighborhood}</strong> ({pet.referenceSpot}).{' '}
                  {pet.collarInfo}.
                </p>
                <p className="font-mono text-[16px] font-bold text-primary">
                  Contato: {pet.contactName} · {pet.contactPhone}
                </p>
              </div>
            </section>
          )}

          {/* Direct Contact Card */}
          <section className="bg-surface-container rounded-[14px] p-4 sm:p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="font-headline text-[16px] font-extrabold text-primary">
                  Contato responsável: {pet.contactName}
                </h3>
                <p className="font-mono text-[13px] font-semibold text-secondary-deep tabular-nums">
                  {pet.contactPhone}
                </p>
              </div>
            </div>

            {contactSent ? (
              <div className="rounded-[10px] bg-secondary-container text-on-secondary-container px-4 py-3 text-[13px] font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  mark_email_read
                </span>
                <span>
                  Mensagem enviada para {pet.contactName}. O contato recebeu seu recado com o código #{pet.code}.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSendContact} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={contactMsg}
                  onChange={(e) => setContactMsg(e.target.value)}
                  placeholder="Envie uma mensagem rápida para o responsável..."
                  className="flex-1 min-h-[44px] rounded-[10px] border border-outline-variant bg-surface px-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[44px] px-4 rounded-[10px] bg-secondary text-on-secondary font-label text-[13px] font-bold whitespace-nowrap cursor-pointer hover:brightness-95"
                >
                  Enviar mensagem
                </button>
              </form>
            )}
          </section>

          {/* Sightings Timeline + Add Sighting */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-[17px] font-extrabold text-primary">
                Linha do tempo de avistamentos
              </h3>
              <span className="font-mono text-[12px] font-semibold text-outline tabular-nums">
                {pet.sightings.length}{' '}
                {pet.sightings.length === 1 ? 'registro' : 'registros'}
              </span>
            </div>

            {pet.sightings.length === 0 ? (
              <p className="font-body text-[14px] text-on-surface-variant">
                Nenhum avistamento registrado até o momento. Se você viu este pet, adicione uma pista abaixo.
              </p>
            ) : (
              <ul className="flex flex-col gap-2.5">
                {pet.sightings.map((s) => (
                  <li
                    key={s.id}
                    className="rounded-[12px] border border-outline-variant bg-surface p-3.5 flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between gap-2 text-[12px] font-label font-bold">
                      <span className="text-primary">{s.location}</span>
                      <span className="text-outline shrink-0">{s.timeLabel}</span>
                    </div>
                    <p className="font-body text-[14px] text-on-surface-variant">
                      {s.note}
                    </p>
                    <span className="font-body text-[12px] text-outline">
                      Informado por {s.authorName}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <form
              onSubmit={handleSightingSubmit}
              className="rounded-[12px] border border-outline-variant bg-surface-container-low p-4 flex flex-col gap-3"
            >
              <span className="font-label text-[13px] font-bold text-primary">
                Registrar novo avistamento
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={sightingLocation}
                  onChange={(e) => setSightingLocation(e.target.value)}
                  placeholder="Rua ou ponto onde foi visto *"
                  className="w-full min-h-[42px] rounded-[10px] border border-outline-variant bg-surface px-3 text-[14px] focus:border-secondary-deep focus:outline-none"
                  required
                />
                <input
                  type="text"
                  value={sightingAuthor}
                  onChange={(e) => setSightingAuthor(e.target.value)}
                  placeholder="Seu nome (opcional)"
                  className="w-full min-h-[42px] rounded-[10px] border border-outline-variant bg-surface px-3 text-[14px] focus:border-secondary-deep focus:outline-none"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={sightingNote}
                  onChange={(e) => setSightingNote(e.target.value)}
                  placeholder="Detalhes (ex.: direção que seguiu, se estava com coleira) *"
                  className="flex-1 min-h-[42px] rounded-[10px] border border-outline-variant bg-surface px-3 text-[14px] focus:border-secondary-deep focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="min-h-[42px] px-4 rounded-[10px] bg-primary text-on-primary font-label text-[13px] font-bold whitespace-nowrap cursor-pointer hover:opacity-95"
                >
                  Adicionar pista
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
