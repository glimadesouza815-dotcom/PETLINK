import { REUNION_HERO_IMAGE } from '../data/initialData';
import { PetImage } from './PetImage';
import { PetlinkLogo } from './PetlinkLogo';

interface WelcomeScreenProps {
  onStartAuth: () => void;
  onExploreGuest: () => void;
}

export function WelcomeScreen({
  onStartAuth,
  onExploreGuest,
}: WelcomeScreenProps) {
  return (
    <div className="min-h-screen w-full bg-surface text-on-surface flex flex-col lg:flex-row">
      {/* Mobile-faithful Abertura column (exact Tela_1___Abertura.html geometry on mobile, balanced left column on desktop) */}
      <main className="min-h-screen w-full max-w-[390px] lg:max-w-[480px] mx-auto lg:mx-0 lg:shrink-0 px-5 sm:px-8 py-10 flex flex-col items-center justify-between bg-surface text-on-surface lg:border-r lg:border-outline-variant">
        <div className="w-full flex justify-end" />

        <section className="flex flex-col items-center text-center gap-6 my-auto">
          <div className="relative flex items-center justify-center animate-fade-up overflow-hidden">
            <PetlinkLogo className="w-48 h-48 object-cover object-[50%_46%] scale-[1.35]" />
          </div>

          <div className="flex flex-col items-center gap-2 animate-fade-up-delay">
            <h1 className="font-display text-[30px] leading-[36px] tracking-widest font-extrabold text-primary">
              PETLINK
            </h1>
            <p className="font-body text-[16px] leading-[24px] text-on-surface-variant max-w-[260px] text-pretty">
              Cada pet merece voltar para casa.
            </p>
          </div>
        </section>

        <footer className="w-full flex flex-col gap-3 animate-fade-up-delay">
          <button
            type="button"
            onClick={onStartAuth}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-[12px] bg-secondary text-on-secondary px-5 py-3.5 font-label text-[14px] leading-[18px] font-bold tracking-[0.2px] shadow-sm transition-transform duration-150 ease-out hover:brightness-95 active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>Começar agora</span>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>

          <button
            type="button"
            onClick={onExploreGuest}
            className="w-full min-h-[44px] inline-flex items-center justify-center py-2.5 font-label text-[12px] leading-[16px] font-bold tracking-[0.2px] text-primary hover:text-secondary-deep transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>Explorar sem login</span>
          </button>
        </footer>
      </main>

      {/* Desktop contextual showcase so 1440px viewports have rich, calm editorial balance */}
      <aside className="hidden lg:flex flex-1 bg-surface-container p-12 xl:p-16 flex-col justify-between">
        <div className="max-w-2xl mx-auto w-full flex flex-col gap-10 my-auto">
          <div className="flex flex-col gap-3">
            <p className="font-label text-[13px] font-bold text-secondary-deep">
              Rede comunitária de busca e acolhimento
            </p>
            <h2
              className="font-headline text-[32px] leading-[38px] font-extrabold text-primary tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Alertas geolocalizados e colaboração entre vizinhos em tempo real
            </h2>
          </div>

          <div className="relative aspect-[16/9] w-full rounded-[16px] overflow-hidden border border-outline-variant bg-surface">
            <PetImage
              src={REUNION_HERO_IMAGE}
              alt="Tutora abraçando seu cão reencontrado em um parque arborizado"
              className="w-full h-full object-cover"
              speciesLabel="Reencontro PETLINK"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
              <p className="font-mono text-[12px] font-semibold tracking-wide text-secondary-container tabular-nums">
                342 reencontros registrados nos últimos 12 meses
              </p>
              <p className="font-headline text-[18px] font-bold mt-1">
                Alertas imediatos por bairro conectam tutores e quem encontra um animal na rua.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-2">
            <div className="flex flex-col gap-1.5">
              <h3 className="font-headline text-[15px] font-bold text-primary">
                01. Alerta rápido
              </h3>
              <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                Publique foto, características da coleira e último ponto de avistamento.
              </p>
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-headline text-[15px] font-bold text-primary">
                02. Mapa por raio
              </h3>
              <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                Vizinhos registram pistas no mapa e reduzem o tempo médio de busca.
              </p>
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-headline text-[15px] font-bold text-primary">
                03. Contato direto
              </h3>
              <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                Comunicação segura com o tutor e cartaz pronto para compartilhar.
              </p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
