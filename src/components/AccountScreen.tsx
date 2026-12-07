import { FormEvent, useState } from 'react';
import { UserAccount } from '../types';

interface AccountScreenProps {
  user: UserAccount;
  onUpdateUser: (user: UserAccount) => void;
  onGoToAuth: () => void;
  onGoToWelcome: () => void;
  onResetDemo: () => void;
}

export function AccountScreen({
  user,
  onUpdateUser,
  onGoToAuth,
  onGoToWelcome,
  onResetDemo,
}: AccountScreenProps) {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [neighborhood, setNeighborhood] = useState(user.neighborhood);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      name: name.trim() || user.name,
      phone: phone.trim() || user.phone,
      neighborhood: neighborhood.trim() || user.neighborhood,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-[26px] font-extrabold text-primary">
          Sua conta e preferências
        </h1>
        <p className="font-body text-[14px] text-on-surface-variant">
          {user.isGuest
            ? 'Você está navegando no modo visitante. Entre ou crie sua conta para salvar alertas no seu perfil.'
            : `Conectado como ${user.email}`}
        </p>
      </div>

      {user.isGuest ? (
        <div className="bg-surface border border-outline-variant rounded-[16px] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-[18px] font-extrabold text-primary">
              Entre ou crie sua conta PETLINK
            </h2>
            <p className="font-body text-[14px] text-on-surface-variant">
              Receba avisos de avistamentos próximos ao seu bairro.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToAuth}
            className="min-h-[44px] px-5 rounded-[12px] bg-secondary text-on-secondary font-label text-[14px] font-bold whitespace-nowrap cursor-pointer hover:brightness-95"
          >
            Entrar / Cadastrar
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSave}
          className="bg-surface border border-outline-variant rounded-[16px] p-6 flex flex-col gap-4"
        >
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-bold text-primary">
              Nome completo
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="min-h-[44px] rounded-[10px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] focus:border-secondary-deep focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-bold text-primary">
                WhatsApp
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="min-h-[44px] rounded-[10px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] focus:border-secondary-deep focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-bold text-primary">
                Bairro monitorado
              </span>
              <input
                type="text"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                className="min-h-[44px] rounded-[10px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] focus:border-secondary-deep focus:outline-none"
              />
            </label>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="min-h-[44px] px-5 rounded-[12px] bg-secondary text-on-secondary font-label text-[14px] font-bold cursor-pointer hover:brightness-95"
            >
              Salvar alterações
            </button>
            {savedNotice && (
              <span className="font-label text-[13px] font-bold text-secondary-deep">
                Dados atualizados
              </span>
            )}
          </div>
        </form>
      )}

      <div className="bg-surface border border-outline-variant rounded-[16px] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-[16px] font-bold text-primary">
            Navegação e sessão
          </h2>
          <p className="font-body text-[13px] text-on-surface-variant">
            Voltar para a tela inicial de abertura ou restaurar os alertas iniciais de demonstração.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onGoToWelcome}
            className="min-h-[42px] px-4 rounded-[10px] border border-outline-variant bg-surface font-label text-[13px] font-bold text-primary hover:bg-surface-container cursor-pointer"
          >
            Tela de abertura
          </button>
          <button
            type="button"
            onClick={onResetDemo}
            className="min-h-[42px] px-4 rounded-[10px] border border-outline-variant bg-surface font-label text-[13px] font-bold text-on-surface-variant hover:text-primary cursor-pointer"
          >
            Restaurar dados
          </button>
        </div>
      </div>
    </div>
  );
}
