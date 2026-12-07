import { useMemo, useState } from 'react';
import { AlertStatus, PetAlert, PetSpecies } from '../types';
import { PetImage } from './PetImage';

interface PetFeedScreenProps {
  alerts: PetAlert[];
  onSelectAlert: (alert: PetAlert) => void;
  onReportClick: () => void;
}

const STATUS_FILTERS: { id: 'todos' | AlertStatus; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'perdido', label: 'Perdidos' },
  { id: 'encontrado', label: 'Encontrados' },
  { id: 'reencontrado', label: 'Reencontrados' },
];

const SPECIES_FILTERS: { id: 'todos' | PetSpecies; label: string }[] = [
  { id: 'todos', label: 'Todas as espécies' },
  { id: 'cachorro', label: 'Cães' },
  { id: 'gato', label: 'Gatos' },
];

export function statusMeta(status: AlertStatus) {
  switch (status) {
    case 'perdido':
      return {
        label: 'Perdido',
        icon: 'campaign',
        textClass: 'text-error',
      };
    case 'encontrado':
      return {
        label: 'Encontrado',
        icon: 'where_to_vote',
        textClass: 'text-secondary-deep',
      };
    case 'reencontrado':
      return {
        label: 'Reencontrado',
        icon: 'check_circle',
        textClass: 'text-primary',
      };
  }
}

export function PetFeedScreen({
  alerts,
  onSelectAlert,
  onReportClick,
}: PetFeedScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'todos' | AlertStatus>('todos');
  const [speciesFilter, setSpeciesFilter] = useState<'todos' | PetSpecies>('todos');
  const [neighborhoodFilter, setNeighborhoodFilter] = useState('todos');

  const neighborhoods = useMemo(() => {
    const unique = Array.from(new Set(alerts.map((a) => a.neighborhood)));
    return unique.sort((a, b) => a.localeCompare(b));
  }, [alerts]);

  const filteredAlerts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return alerts.filter((item) => {
      if (statusFilter !== 'todos' && item.status !== statusFilter) return false;
      if (speciesFilter !== 'todos' && item.species !== speciesFilter) return false;
      if (neighborhoodFilter !== 'todos' && item.neighborhood !== neighborhoodFilter)
        return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.breed.toLowerCase().includes(q) ||
        item.neighborhood.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [alerts, searchQuery, statusFilter, speciesFilter, neighborhoodFilter]);

  const activeCount = useMemo(
    () => alerts.filter((a) => a.status !== 'reencontrado').length,
    [alerts]
  );

  const resetFilters = () => {
    setSearchQuery('');
    setStatusFilter('todos');
    setSpeciesFilter('todos');
    setNeighborhoodFilter('todos');
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header summary + quick action */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1
            className="font-headline text-[26px] sm:text-[30px] leading-[34px] font-extrabold text-primary"
            style={{ textWrap: 'balance' }}
          >
            Alertas na sua região
          </h1>
          <p className="font-body text-[15px] text-on-surface-variant tabular-nums">
            {activeCount} ocorrências ativas agora · São Paulo e bairros próximos
          </p>
        </div>

        <button
          type="button"
          onClick={onReportClick}
          className="sm:hidden w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-[12px] bg-secondary text-on-secondary font-label text-[14px] font-bold shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            add_alert
          </span>
          <span>Reportar pet perdido ou encontrado</span>
        </button>
      </section>

      {/* Search & Filter Toolbar */}
      <section className="bg-surface border border-outline-variant rounded-[16px] p-4 flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <span
              className="material-symbols-outlined text-[20px] text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por nome, raça, bairro ou código (#PL)..."
              className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low pl-10 pr-4 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filtrar por espécie"
              value={speciesFilter}
              onChange={(e) =>
                setSpeciesFilter(e.target.value as 'todos' | PetSpecies)
              }
              className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
            >
              {SPECIES_FILTERS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filtrar por bairro"
              value={neighborhoodFilter}
              onChange={(e) => setNeighborhoodFilter(e.target.value)}
              className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
            >
              <option value="todos">Todos os bairros</option>
              {neighborhoods.map((nb) => (
                <option key={nb} value={nb}>
                  {nb}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Interactive Segmented Status Filter */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="inline-flex items-center gap-1 p-1 bg-surface-container rounded-[10px] overflow-x-auto max-w-full">
            {STATUS_FILTERS.map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`min-h-[36px] px-3.5 py-1.5 rounded-[8px] font-label text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-surface text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[12px] font-semibold text-outline tabular-nums">
            {filteredAlerts.length}{' '}
            {filteredAlerts.length === 1 ? 'resultado' : 'resultados'}
          </span>
        </div>
      </section>

      {/* Alert Cards Grid */}
      {filteredAlerts.length === 0 ? (
        <div className="bg-surface border border-outline-variant rounded-[16px] p-10 text-center flex flex-col items-center gap-3">
          <span
            className="material-symbols-outlined text-[40px] text-outline"
            aria-hidden="true"
          >
            search_off
          </span>
          <h2 className="font-headline text-[18px] font-bold text-primary">
            Nenhum alerta encontrado com esses filtros
          </h2>
          <p className="font-body text-[14px] text-on-surface-variant max-w-md">
            Tente ampliar a busca para outros bairros ou limpar os filtros aplicados.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 min-h-[44px] px-5 rounded-[12px] bg-primary text-on-primary font-label text-[13px] font-bold cursor-pointer hover:opacity-95"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredAlerts.map((pet) => {
            const meta = statusMeta(pet.status);
            return (
              <article
                key={pet.id}
                className="bg-surface border border-outline-variant rounded-[16px] overflow-hidden flex flex-col transition-transform duration-150 ease-out hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => onSelectAlert(pet)}
                  className="text-left flex flex-col flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <div className="aspect-[4/3] w-full bg-surface-container overflow-hidden">
                    <PetImage
                      src={pet.imageUrl}
                      alt={`${pet.name} — ${pet.breed} em ${pet.neighborhood}`}
                      speciesLabel={pet.name}
                    />
                  </div>

                  <div className="p-4 flex flex-col gap-2.5 flex-1">
                    {/* Unboxed Status & Location Metadata (Zero-pill discipline) */}
                    <div className="flex items-center flex-wrap gap-1.5 text-[12px] font-label font-bold">
                      <span
                        className={`inline-flex items-center gap-1 ${meta.textClass}`}
                      >
                        <span
                          className="material-symbols-outlined text-[15px]"
                          aria-hidden="true"
                        >
                          {meta.icon}
                        </span>
                        <span>{meta.label}</span>
                      </span>
                      <span className="text-outline" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-on-surface-variant">
                        {pet.neighborhood}
                      </span>
                      <span className="text-outline" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-outline font-semibold">
                        {pet.timeAgoLabel}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-headline text-[18px] leading-[24px] font-extrabold text-primary">
                        {pet.name}
                      </h2>
                      <p className="font-body text-[13px] text-on-surface-variant">
                        {pet.breed} · Porte {pet.size.toLowerCase()} · {pet.color}
                      </p>
                    </div>

                    <p className="font-body text-[14px] leading-[20px] text-on-surface-variant line-clamp-2">
                      {pet.description}
                    </p>

                    <div className="mt-auto pt-3 border-t border-outline-variant flex items-center justify-between text-[12px] text-on-surface-variant">
                      <span className="font-mono font-semibold text-primary tabular-nums">
                        #{pet.code}
                      </span>
                      <span className="font-body tabular-nums">
                        {pet.distanceKm.toFixed(1).replace('.', ',')} km ·{' '}
                        {pet.sightings.length}{' '}
                        {pet.sightings.length === 1 ? 'avistamento' : 'avistamentos'}
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
