import { FormEvent, useState } from 'react';
import { MyPetProfile, PetSize, PetSpecies } from '../types';
import { PetImage } from './PetImage';

interface MyPetsScreenProps {
  myPets: MyPetProfile[];
  onAddPet: (pet: MyPetProfile) => void;
  onActivateLostAlert: (pet: MyPetProfile) => void;
}

export function MyPetsScreen({
  myPets,
  onAddPet,
  onActivateLostAlert,
}: MyPetsScreenProps) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [species, setSpecies] = useState<PetSpecies>('cachorro');
  const [breed, setBreed] = useState('');
  const [size, setSize] = useState<PetSize>('Médio');
  const [color, setColor] = useState('');
  const [microchip, setMicrochip] = useState('');
  const [collarTag, setCollarTag] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const defaultImg =
      species === 'gato'
        ? '/src/assets/images/pet_cat_mingau_1796665882588.jpg'
        : '/src/assets/images/pet_golden_thor_1796665882734.jpg';

    onAddPet({
      id: `mypet-${Date.now()}`,
      name: name.trim(),
      species,
      breed: breed.trim() || 'SRD',
      size,
      color: color.trim() || 'Não informada',
      microchip: microchip.trim() || 'Não cadastrado',
      collarTag: collarTag.trim() || 'Sem tag',
      imageUrl: defaultImg,
      notes: notes.trim() || 'Perfil preventivo cadastrado no PETLINK.',
    });

    setName('');
    setBreed('');
    setColor('');
    setMicrochip('');
    setCollarTag('');
    setNotes('');
    setShowForm(false);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-headline text-[26px] sm:text-[30px] leading-[34px] font-extrabold text-primary">
            Meus pets e identificação preventiva
          </h1>
          <p className="font-body text-[15px] text-on-surface-variant">
            Mantenha fotos, microchip e características salvos para gerar um alerta em segundos caso necessário.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="min-h-[44px] px-4 rounded-[12px] bg-primary text-on-primary font-label text-[13px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0 hover:opacity-95"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            {showForm ? 'close' : 'add'}
          </span>
          <span>{showForm ? 'Fechar cadastro' : 'Cadastrar meu pet'}</span>
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-surface border border-outline-variant rounded-[16px] p-5 flex flex-col gap-4"
        >
          <h2 className="font-headline text-[18px] font-extrabold text-primary">
            Novo perfil de identificação
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-bold text-primary">
                Nome *
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex.: Amora"
                className="min-h-[44px] rounded-[10px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] focus:border-secondary-deep focus:outline-none"
                required
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-bold text-primary">
                Espécie
              </span>
              <select
                value={species}
                onChange={(e) => setSpecies(e.target.value as PetSpecies)}
                className="min-h-[44px] rounded-[10px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] focus:border-secondary-deep focus:outline-none"
              >
                <option value="cachorro">Cachorro</option>
                <option value="gato">Gato</option>
                <option value="outro">Outro</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-bold text-primary">
                Porte
              </span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as PetSize)}
                className="min-h-[44px] rounded-[10px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] focus:border-secondary-deep focus:outline-none"
              >
                <option value="Pequeno">Pequeno</option>
                <option value="Médio">Médio</option>
                <option value="Grande">Grande</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-bold text-primary">
                Raça
              </span>
              <input
                type="text"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                placeholder="Ex.: Poodle"
                className="min-h-[44px] rounded-[10px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] focus:border-secondary-deep focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-bold text-primary">
                Microchip
              </span>
              <input
                type="text"
                value={microchip}
                onChange={(e) => setMicrochip(e.target.value)}
                placeholder="Código do microchip"
                className="min-h-[44px] rounded-[10px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] focus:border-secondary-deep focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-bold text-primary">
                Coleira / Tag
              </span>
              <input
                type="text"
                value={collarTag}
                onChange={(e) => setCollarTag(e.target.value)}
                placeholder="Ex.: Tag QR azul"
                className="min-h-[44px] rounded-[10px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] focus:border-secondary-deep focus:outline-none"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-bold text-primary">
              Observações de saúde ou comportamento
            </span>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex.: Usa medicação contínua, dócil com crianças"
              className="min-h-[44px] rounded-[10px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] focus:border-secondary-deep focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="self-start min-h-[44px] px-5 rounded-[12px] bg-secondary text-on-secondary font-label text-[14px] font-bold cursor-pointer hover:brightness-95"
          >
            Salvar perfil do pet
          </button>
        </form>
      )}

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {myPets.map((pet) => (
          <article
            key={pet.id}
            className="bg-surface border border-outline-variant rounded-[16px] overflow-hidden flex flex-col sm:flex-row"
          >
            <div className="sm:w-44 aspect-[4/3] sm:aspect-auto shrink-0 bg-surface-container">
              <PetImage
                src={pet.imageUrl}
                alt={pet.name}
                speciesLabel={pet.name}
              />
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-headline text-[20px] font-extrabold text-primary">
                    {pet.name}
                  </h2>
                  <span className="font-mono text-[12px] font-semibold text-secondary-deep">
                    {pet.collarTag}
                  </span>
                </div>
                <p className="font-body text-[13px] text-on-surface-variant">
                  {pet.breed} · Porte {pet.size.toLowerCase()} · {pet.color}
                </p>
                <p className="font-mono text-[12px] text-outline tabular-nums">
                  Microchip: {pet.microchip}
                </p>
                <p className="font-body text-[14px] text-on-surface-variant mt-1">
                  {pet.notes}
                </p>
              </div>

              <div className="pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
                {pet.activeAlertId ? (
                  <span className="inline-flex items-center gap-1.5 font-label text-[13px] font-bold text-error">
                    <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                      campaign
                    </span>
                    <span>Alerta de busca ativo</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onActivateLostAlert(pet)}
                    className="min-h-[42px] px-4 rounded-[10px] border border-error/40 text-error hover:bg-error-container/50 font-label text-[13px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                      notification_important
                    </span>
                    <span>Ativar alerta de perda</span>
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
