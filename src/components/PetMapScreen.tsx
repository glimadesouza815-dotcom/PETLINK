import { useMemo, useState } from 'react';
import { AlertStatus, PetAlert } from '../types';
import { statusMeta } from './PetFeedScreen';
import { PetImage } from './PetImage';

interface PetMapScreenProps {
  alerts: PetAlert[];
  onSelectAlert: (alert: PetAlert) => void;
}

export function PetMapScreen({ alerts, onSelectAlert }: PetMapScreenProps) {
  const [statusFilter, setStatusFilter] = useState<'todos' | AlertStatus>('todos');
  const [radiusKm, setRadiusKm] = useState<number>(5);
  const [zoom, setZoom] = useState<number>(1);
  const [selectedId, setSelectedId] = useState<string>(alerts[0]?.id ?? '');

  const visibleAlerts = useMemo(() => {
    return alerts.filter((pet) => {
      if (statusFilter !== 'todos' && pet.status !== statusFilter) return false;
      if (pet.distanceKm > radiusKm) return false;
      return true;
    });
  }, [alerts, statusFilter, radiusKm]);

  const activePet =
    visibleAlerts.find((p) => p.id === selectedId) || visibleAlerts[0] || null;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-headline text-[26px] sm:text-[30px] leading-[34px] font-extrabold text-primary">
            Mapa de ocorrências
          </h1>
          <p className="font-body text-[15px] text-on-surface-variant tabular-nums">
            Toque em um marcador para consultar o último ponto de avistamento ({visibleAlerts.length} no raio de {radiusKm} km)
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="inline-flex items-center gap-1 p-1 bg-surface border border-outline-variant rounded-[10px]">
            {[1, 3, 5].map((km) => (
              <button
                key={km}
                type="button"
                onClick={() => setRadiusKm(km)}
                className={`min-h-[36px] px-3 rounded-[8px] font-label text-[12px] font-bold cursor-pointer transition-colors tabular-nums ${
                  radiusKm === km
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {km} km
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-surface border border-outline-variant rounded-[10px]">
            {(
              [
                { id: 'todos', label: 'Todos' },
                { id: 'perdido', label: 'Perdidos' },
                { id: 'encontrado', label: 'Encontrados' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatusFilter(opt.id)}
                className={`min-h-[36px] px-3 rounded-[8px] font-label text-[12px] font-bold cursor-pointer transition-colors ${
                  statusFilter === opt.id
                    ? 'bg-secondary text-on-secondary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Map + Selected Card Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8 relative rounded-[16px] border border-outline-variant bg-surface overflow-hidden min-h-[380px] sm:min-h-[460px]">
          {/* Interactive vector neighborhood grid */}
          <div
            className="absolute inset-0 transition-transform duration-200 ease-out origin-center"
            style={{ transform: `scale(${zoom})` }}
          >
            <svg
              viewBox="0 0 800 520"
              className="w-full h-full object-cover"
              aria-label="Mapa ilustrativo dos bairros de São Paulo"
            >
              <rect width="800" height="520" fill="#F5F7FB" />
              {/* Parks */}
              <rect x="230" y="70" width="110" height="75" rx="14" fill="#DDF4EE" />
              <rect x="460" y="320" width="140" height="95" rx="18" fill="#DDF4EE" />
              <rect x="130" y="210" width="85" height="60" rx="12" fill="#DDF4EE" />

              {/* River */}
              <path
                d="M 40 520 C 90 380, 120 260, 150 0"
                fill="none"
                stroke="#CFE3FF"
                strokeWidth="22"
              />

              {/* Major Avenues */}
              <g stroke="#E0E2EA" strokeWidth="6" fill="none">
                <line x1="0" y1="140" x2="800" y2="165" />
                <line x1="0" y1="280" x2="800" y2="255" />
                <line x1="0" y1="395" x2="800" y2="410" />
                <line x1="210" y1="0" x2="245" y2="520" />
                <line x1="430" y1="0" x2="410" y2="520" />
                <line x1="620" y1="0" x2="650" y2="520" />
              </g>

              {/* Secondary streets */}
              <g stroke="#ECEEF5" strokeWidth="2.5" fill="none">
                <line x1="0" y1="80" x2="800" y2="90" />
                <line x1="0" y1="210" x2="800" y2="205" />
                <line x1="0" y1="340" x2="800" y2="330" />
                <line x1="320" y1="0" x2="330" y2="520" />
                <line x1="520" y1="0" x2="535" y2="520" />
              </g>

              {/* Search Radius Circle */}
              <circle
                cx="390"
                cy="255"
                r={radiusKm === 1 ? 80 : radiusKm === 3 ? 155 : 230}
                fill="#13B8A6"
                fillOpacity="0.06"
                stroke="#13B8A6"
                strokeOpacity="0.45"
                strokeWidth="2"
                strokeDasharray="6 6"
              />

              {/* Neighborhood labels */}
              <g
                fill="#74777E"
                fontSize="12"
                fontFamily="Mulish, sans-serif"
                fontWeight="700"
              >
                <text x="245" y="112">Perdizes</text>
                <text x="195" y="195">Pinheiros</text>
                <text x="115" y="255">Vila Madalena</text>
                <text x="485" y="365">Vila Mariana</text>
                <text x="415" y="428">Moema</text>
              </g>
            </svg>

            {/* Interactive Pet Pins */}
            {visibleAlerts.map((pet) => {
              const isSelected = activePet?.id === pet.id;
              const pinBg =
                pet.status === 'perdido'
                  ? 'bg-error text-on-error'
                  : pet.status === 'encontrado'
                  ? 'bg-secondary-deep text-on-secondary-deep'
                  : 'bg-primary text-on-primary';

              return (
                <button
                  key={pet.id}
                  type="button"
                  onClick={() => setSelectedId(pet.id)}
                  style={{ left: `${pet.mapX}%`, top: `${pet.mapY}%` }}
                  aria-label={`${pet.name} — ${statusMeta(pet.status).label} em ${pet.neighborhood}`}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer transition-transform ${
                    isSelected ? 'scale-110 z-20' : 'hover:scale-105 z-10'
                  }`}
                >
                  <span
                    className={`px-2.5 py-1.5 rounded-[10px] shadow-md border-2 border-surface inline-flex items-center gap-1.5 font-label text-[12px] font-bold whitespace-nowrap ${pinBg}`}
                  >
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      {statusMeta(pet.status).icon}
                    </span>
                    <span>{pet.name}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Map Zoom Controls */}
          <div className="absolute right-3 bottom-3 flex flex-col gap-1.5 z-20">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
              aria-label="Aumentar zoom"
              className="w-11 h-11 rounded-[10px] bg-surface border border-outline-variant shadow-sm flex items-center justify-center text-primary hover:bg-surface-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                add
              </span>
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
              aria-label="Diminuir zoom"
              className="w-11 h-11 rounded-[10px] bg-surface border border-outline-variant shadow-sm flex items-center justify-center text-primary hover:bg-surface-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                remove
              </span>
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Centralizar mapa"
              className="w-11 h-11 rounded-[10px] bg-surface border border-outline-variant shadow-sm flex items-center justify-center text-primary hover:bg-surface-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                my_location
              </span>
            </button>
          </div>
        </div>

        {/* Selected Pet Preview Panel */}
        <aside className="lg:col-span-4 bg-surface border border-outline-variant rounded-[16px] p-4 flex flex-col justify-between gap-4">
          {activePet ? (
            <>
              <div className="flex flex-col gap-3">
                <div className="aspect-[4/3] w-full rounded-[12px] overflow-hidden bg-surface-container">
                  <PetImage
                    src={activePet.imageUrl}
                    alt={`${activePet.name} em ${activePet.neighborhood}`}
                    speciesLabel={activePet.name}
                  />
                </div>

                <div className="flex items-center gap-1.5 text-[12px] font-label font-bold">
                  <span
                    className={`inline-flex items-center gap-1 ${
                      statusMeta(activePet.status).textClass
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-[15px]"
                      aria-hidden="true"
                    >
                      {statusMeta(activePet.status).icon}
                    </span>
                    <span>{statusMeta(activePet.status).label}</span>
                  </span>
                  <span className="text-outline" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-on-surface-variant">
                    {activePet.neighborhood}
                  </span>
                </div>

                <div>
                  <h2 className="font-headline text-[20px] font-extrabold text-primary">
                    {activePet.name}
                  </h2>
                  <p className="font-body text-[13px] text-on-surface-variant">
                    {activePet.breed} · {activePet.referenceSpot}
                  </p>
                </div>

                <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                  {activePet.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectAlert(activePet)}
                className="w-full min-h-[46px] rounded-[12px] bg-secondary text-on-secondary font-label text-[14px] font-bold inline-flex items-center justify-center gap-2 hover:brightness-95 active:scale-[0.98] transition-transform cursor-pointer"
              >
                <span>Ver ficha e avistamentos</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </>
          ) : (
            <div className="my-auto text-center py-8 flex flex-col items-center gap-2">
              <span
                className="material-symbols-outlined text-[36px] text-outline"
                aria-hidden="true"
              >
                location_off
              </span>
              <p className="font-body text-[14px] text-on-surface-variant">
                Nenhum pet dentro do raio de {radiusKm} km para este filtro.
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
