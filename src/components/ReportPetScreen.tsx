import { ChangeEvent, FormEvent, useState } from 'react';
import {
  AlertStatus,
  PetAlert,
  PetSize,
  PetSpecies,
  UserAccount,
} from '../types';
import { PetImage } from './PetImage';

interface ReportPetScreenProps {
  currentUser: UserAccount;
  onCancel: () => void;
  onSubmitAlert: (newAlert: PetAlert) => void;
}

const PRESET_PHOTOS: { label: string; url: string; species: PetSpecies }[] = [
  {
    label: 'Golden Retriever',
    url: '/src/assets/images/pet_golden_thor_1796665882734.jpg',
    species: 'cachorro',
  },
  {
    label: 'Caramelo SRD',
    url: '/src/assets/images/pet_mixed_pipoca_1796665883959.jpg',
    species: 'cachorro',
  },
  {
    label: 'Gato Siamês',
    url: '/src/assets/images/pet_siamese_luna_1796665882672.jpg',
    species: 'gato',
  },
  {
    label: 'Gato Branco/Laranja',
    url: '/src/assets/images/pet_cat_mingau_1796665882588.jpg',
    species: 'gato',
  },
];

export function ReportPetScreen({
  currentUser,
  onCancel,
  onSubmitAlert,
}: ReportPetScreenProps) {
  const [status, setStatus] = useState<Extract<AlertStatus, 'perdido' | 'encontrado'>>('perdido');
  const [name, setName] = useState('');
  const [species, setSpecies] = useState<PetSpecies>('cachorro');
  const [breed, setBreed] = useState('');
  const [size, setSize] = useState<PetSize>('Médio');
  const [color, setColor] = useState('');
  const [collarInfo, setCollarInfo] = useState('');
  const [neighborhood, setNeighborhood] = useState(
    currentUser.neighborhood || 'Pinheiros'
  );
  const [referenceSpot, setReferenceSpot] = useState('');
  const [description, setDescription] = useState('');
  const [rewardText, setRewardText] = useState('');
  const [contactName, setContactName] = useState(
    currentUser.isGuest ? '' : currentUser.name
  );
  const [contactPhone, setContactPhone] = useState(
    currentUser.isGuest ? '' : currentUser.phone
  );
  const [imageUrl, setImageUrl] = useState(PRESET_PHOTOS[0].url);
  const [errorMsg, setErrorMsg] = useState('');

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!neighborhood.trim() || !referenceSpot.trim()) {
      setErrorMsg('Informe o bairro e um ponto de referência próximo.');
      return;
    }
    if (!contactName.trim() || !contactPhone.trim()) {
      setErrorMsg('Informe um nome e telefone/WhatsApp para contato.');
      return;
    }
    if (description.trim().length < 8) {
      setErrorMsg('Descreva brevemente o comportamento ou sinais do pet.');
      return;
    }

    const codeNum = Math.floor(2050 + Math.random() * 7900);
    const newAlert: PetAlert = {
      id: `alert-${Date.now()}`,
      code: `PL-${codeNum}`,
      name:
        name.trim() ||
        (status === 'encontrado' ? 'Pet encontrado (sem tag)' : 'Pet sem nome'),
      status,
      species,
      breed: breed.trim() || 'SRD',
      size,
      color: color.trim() || 'Não informada',
      collarInfo: collarInfo.trim() || 'Sem coleira informada',
      neighborhood: neighborhood.trim(),
      city: 'São Paulo',
      referenceSpot: referenceSpot.trim(),
      dateTimeLabel: 'Agora mesmo',
      timeAgoLabel: 'Agora mesmo',
      distanceKm: 0.4,
      description: description.trim(),
      rewardText:
        status === 'perdido' && rewardText.trim()
          ? rewardText.trim()
          : undefined,
      contactName: contactName.trim(),
      contactPhone: contactPhone.trim(),
      imageUrl,
      mapX: Math.floor(24 + Math.random() * 52),
      mapY: Math.floor(24 + Math.random() * 52),
      ownerId: currentUser.id,
      sightings: [],
    };

    onSubmitAlert(newAlert);
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-[26px] font-extrabold text-primary">
            Publicar alerta no PETLINK
          </h1>
          <p className="font-body text-[14px] text-on-surface-variant">
            O alerta aparece imediatamente no feed e no mapa da vizinhança.
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="min-h-[44px] px-4 rounded-[10px] border border-outline-variant bg-surface font-label text-[13px] font-bold text-primary hover:bg-surface-container cursor-pointer shrink-0"
        >
          Cancelar
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-surface border border-outline-variant rounded-[16px] p-5 sm:p-6 flex flex-col gap-6"
        noValidate
      >
        {/* Occurrence Mode Toggle */}
        <div className="flex flex-col gap-2">
          <span className="font-label text-[13px] font-bold text-primary">
            Tipo de ocorrência
          </span>
          <div className="grid grid-cols-2 gap-2 p-1 bg-surface-container rounded-[12px]">
            <button
              type="button"
              onClick={() => setStatus('perdido')}
              className={`min-h-[44px] rounded-[8px] font-label text-[13px] font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                status === 'perdido'
                  ? 'bg-error text-on-error shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                campaign
              </span>
              <span>Perdi meu pet</span>
            </button>
            <button
              type="button"
              onClick={() => setStatus('encontrado')}
              className={`min-h-[44px] rounded-[8px] font-label text-[13px] font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                status === 'encontrado'
                  ? 'bg-secondary-deep text-on-secondary-deep shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                where_to_vote
              </span>
              <span>Encontrei um pet</span>
            </button>
          </div>
        </div>

        {/* Photo selection & upload */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
          <div className="sm:col-span-5 aspect-[4/3] rounded-[12px] overflow-hidden border border-outline-variant bg-surface-container">
            <PetImage src={imageUrl} alt="Pré-visualização da foto do pet" />
          </div>
          <div className="sm:col-span-7 flex flex-col gap-3">
            <label className="min-h-[44px] px-4 py-2.5 rounded-[12px] border border-outline-variant bg-surface-container-low hover:bg-surface-container inline-flex items-center justify-center gap-2 font-label text-[13px] font-bold text-primary cursor-pointer">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                photo_camera
              </span>
              <span>Enviar foto do dispositivo</span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="sr-only"
              />
            </label>

            <div className="flex flex-col gap-1.5">
              <span className="font-body text-[12px] text-on-surface-variant">
                Ou selecione uma foto de exemplo para teste rápido:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {PRESET_PHOTOS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setImageUrl(preset.url);
                      setSpecies(preset.species);
                    }}
                    className={`min-h-[34px] px-2.5 rounded-[8px] border text-[12px] font-label font-bold cursor-pointer transition-colors ${
                      imageUrl === preset.url
                        ? 'border-secondary-deep bg-secondary-container text-on-secondary-container'
                        : 'border-outline-variant bg-surface text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pet details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-bold text-primary">
              {status === 'perdido' ? 'Nome do pet' : 'Nome na plaquinha (se houver)'}
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={status === 'perdido' ? 'Ex.: Thor' : 'Ex.: Sem identificação'}
              className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-bold text-primary">
              Espécie
            </span>
            <select
              value={species}
              onChange={(e) => setSpecies(e.target.value as PetSpecies)}
              className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
            >
              <option value="cachorro">Cachorro</option>
              <option value="gato">Gato</option>
              <option value="outro">Outro</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-bold text-primary">
              Raça ou tipo
            </span>
            <input
              type="text"
              value={breed}
              onChange={(e) => setBreed(e.target.value)}
              placeholder="Ex.: SRD, Golden, Siamês"
              className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-bold text-primary">
                Porte
              </span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as PetSize)}
                className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
              >
                <option value="Pequeno">Pequeno</option>
                <option value="Médio">Médio</option>
                <option value="Grande">Grande</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-bold text-primary">
                Cor predominante
              </span>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="Ex.: Caramelo"
                className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
              />
            </label>
          </div>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-[13px] font-bold text-primary">
            Coleira, peitoral ou sinal marcante
          </span>
          <input
            type="text"
            value={collarInfo}
            onChange={(e) => setCollarInfo(e.target.value)}
            placeholder="Ex.: Coleira azul-petróleo, mancha branca no peito"
            className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
          />
        </label>

        {/* Location */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-bold text-primary">
              Bairro *
            </span>
            <input
              type="text"
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              placeholder="Ex.: Pinheiros"
              className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
              required
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-bold text-primary">
              Rua ou ponto de referência *
            </span>
            <input
              type="text"
              value={referenceSpot}
              onChange={(e) => setReferenceSpot(e.target.value)}
              placeholder="Ex.: Próximo à Praça Benedito Calixto"
              className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
              required
            />
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-[13px] font-bold text-primary">
            Descrição e temperamento *
          </span>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Conte como foi visto pela última vez, se é dócil ou assustado, e orientações para aproximação."
            className="w-full rounded-[12px] border border-outline-variant bg-surface-container-low p-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
            required
          />
        </label>

        {status === 'perdido' && (
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-bold text-primary">
              Recompensa (opcional)
            </span>
            <input
              type="text"
              value={rewardText}
              onChange={(e) => setRewardText(e.target.value)}
              placeholder="Ex.: Recompensa para quem acolher com segurança"
              className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
            />
          </label>
        )}

        {/* Contact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-outline-variant">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-bold text-primary">
              Seu nome *
            </span>
            <input
              type="text"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Nome para contato"
              className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
              required
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-bold text-primary">
              Telefone / WhatsApp *
            </span>
            <input
              type="tel"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              placeholder="(11) 99999-0000"
              className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
              required
            />
          </label>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-[10px] bg-error-container px-3.5 py-2.5 text-[13px] font-bold text-on-error-container"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              error
            </span>
            <span>{errorMsg}</span>
          </div>
        )}

        <button
          type="submit"
          className="w-full min-h-[48px] rounded-[12px] bg-secondary text-on-secondary font-label text-[15px] font-bold inline-flex items-center justify-center gap-2 shadow-sm hover:brightness-95 active:scale-[0.98] transition-transform cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            send
          </span>
          <span>Publicar alerta agora</span>
        </button>
      </form>
    </div>
  );
}
