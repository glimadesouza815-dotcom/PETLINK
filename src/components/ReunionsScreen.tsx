import { REUNION_HERO_IMAGE } from '../data/initialData';
import { PetAlert } from '../types';
import { PetImage } from './PetImage';

interface ReunionsScreenProps {
  alerts: PetAlert[];
  onSelectAlert: (alert: PetAlert) => void;
}

export function ReunionsScreen({ alerts, onSelectAlert }: ReunionsScreenProps) {
  const reunited = alerts.filter((a) => a.status === 'reencontrado');

  return (
    <div className="flex flex-col gap-8">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 relative aspect-[16/9] rounded-[16px] overflow-hidden border border-outline-variant bg-surface">
          <PetImage
            src={REUNION_HERO_IMAGE}
            alt="Tutora reencontrando seu cão em parque da vizinhança"
            className="w-full h-full object-cover"
            speciesLabel="Reencontros PETLINK"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
            <p className="font-mono text-[12px] font-semibold text-secondary-container tabular-nums">
              342 reencontros confirmados em São Paulo
            </p>
            <h1 className="font-headline text-[24px] sm:text-[28px] font-extrabold mt-1">
              Histórias de quem voltou para casa
            </h1>
          </div>
        </div>

        <div className="lg:col-span-5 bg-surface border border-outline-variant rounded-[16px] p-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-[20px] font-extrabold text-primary">
              Como a rede acelera o reencontro
            </h2>
            <p className="font-body text-[14px] leading-[21px] text-on-surface-variant">
              Quando um alerta é publicado com foto nítida, descrição da coleira e ponto de referência, vizinhos da mesma região recebem visibilidade imediata no mapa.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-outline-variant">
            <div>
              <p className="font-display text-[28px] font-extrabold text-primary tabular-nums">
                11h
              </p>
              <p className="font-body text-[13px] text-on-surface-variant">
                Tempo médio até o primeiro avistamento válido
              </p>
            </div>
            <div>
              <p className="font-display text-[28px] font-extrabold text-secondary-deep tabular-nums">
                84%
              </p>
              <p className="font-body text-[13px] text-on-surface-variant">
                Dos alertas com avistamentos no mapa terminam em reencontro
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="font-headline text-[20px] font-extrabold text-primary">
          Reencontros recentes
        </h2>

        {reunited.length === 0 ? (
          <div className="bg-surface border border-outline-variant rounded-[16px] p-8 text-center">
            <p className="font-body text-[14px] text-on-surface-variant">
              Ainda não há reencontros marcados nesta sessão.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {reunited.map((pet) => (
              <article
                key={pet.id}
                className="bg-surface border border-outline-variant rounded-[16px] overflow-hidden grid grid-cols-1 sm:grid-cols-5"
              >
                <div className="sm:col-span-2 aspect-[4/3] sm:aspect-auto bg-surface-container">
                  <PetImage
                    src={pet.imageUrl}
                    alt={`${pet.name} reencontrado`}
                    speciesLabel={pet.name}
                  />
                </div>
                <div className="sm:col-span-3 p-5 flex flex-col justify-between gap-3">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-1.5 text-[12px] font-label font-bold text-secondary-deep">
                      <span
                        className="material-symbols-outlined text-[16px]"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span>Reencontrado</span>
                      <span className="text-outline" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-on-surface-variant">
                        {pet.neighborhood}
                      </span>
                    </div>
                    <h3 className="font-headline text-[19px] font-extrabold text-primary">
                      {pet.name}
                    </h3>
                    <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                      {pet.reunionSummary || pet.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectAlert(pet)}
                    className="self-start min-h-[40px] px-3.5 rounded-[10px] bg-primary-soft text-primary font-label text-[13px] font-bold hover:bg-primary-container transition-colors cursor-pointer"
                  >
                    Ver linha do tempo
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
