import { useEffect, useState } from 'react';
import { AccountScreen } from './components/AccountScreen';
import { AppShell } from './components/AppShell';
import { AuthScreen } from './components/AuthScreen';
import { MyPetsScreen } from './components/MyPetsScreen';
import { PetDetailModal } from './components/PetDetailModal';
import { PetFeedScreen } from './components/PetFeedScreen';
import { PetMapScreen } from './components/PetMapScreen';
import { ReportPetScreen } from './components/ReportPetScreen';
import { ReunionsScreen } from './components/ReunionsScreen';
import { WelcomeScreen } from './components/WelcomeScreen';
import { INITIAL_ALERTS, INITIAL_MY_PETS } from './data/initialData';
import {
  AppScreen,
  MyPetProfile,
  PetAlert,
  Sighting,
  UserAccount,
} from './types';

const STORAGE_ALERTS_KEY = 'petlink_alerts_v1';
const STORAGE_MYPETS_KEY = 'petlink_mypets_v1';
const STORAGE_USER_KEY = 'petlink_user_v1';

const GUEST_USER: UserAccount = {
  id: 'guest',
  name: 'Visitante',
  email: '',
  phone: '(11) 99000-0000',
  neighborhood: 'Pinheiros',
  isGuest: true,
};

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('welcome');
  const [alerts, setAlerts] = useState<PetAlert[]>(() =>
    loadStored(STORAGE_ALERTS_KEY, INITIAL_ALERTS)
  );
  const [myPets, setMyPets] = useState<MyPetProfile[]>(() =>
    loadStored(STORAGE_MYPETS_KEY, INITIAL_MY_PETS)
  );
  const [user, setUser] = useState<UserAccount>(() =>
    loadStored(STORAGE_USER_KEY, GUEST_USER)
  );
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ALERTS_KEY, JSON.stringify(alerts));
    } catch {
      // ignore storage quota errors
    }
  }, [alerts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MYPETS_KEY, JSON.stringify(myPets));
    } catch {
      // ignore
    }
  }, [myPets]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
    } catch {
      // ignore
    }
  }, [user]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedAlertId) {
        setSelectedAlertId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedAlertId]);

  const selectedAlert = alerts.find((a) => a.id === selectedAlertId) ?? null;

  const handleAddSighting = (petId: string, sighting: Sighting) => {
    setAlerts((prev) =>
      prev.map((pet) =>
        pet.id === petId
          ? { ...pet, sightings: [sighting, ...pet.sightings] }
          : pet
      )
    );
  };

  const handleMarkReunited = (petId: string) => {
    setAlerts((prev) =>
      prev.map((pet) =>
        pet.id === petId
          ? {
              ...pet,
              status: 'reencontrado',
              timeAgoLabel: 'Reencontrado hoje',
              reunionSummary: `Confirmado como reencontrado em ${pet.neighborhood}.`,
            }
          : pet
      )
    );
  };

  const handleCreateAlert = (newAlert: PetAlert) => {
    setAlerts((prev) => [newAlert, ...prev]);
    setScreen('feed');
    setSelectedAlertId(newAlert.id);
  };

  const handleActivateLostAlertFromProfile = (petProfile: MyPetProfile) => {
    const codeNum = Math.floor(2100 + Math.random() * 7000);
    const alertId = `alert-${Date.now()}`;
    const generatedAlert: PetAlert = {
      id: alertId,
      code: `PL-${codeNum}`,
      name: petProfile.name,
      status: 'perdido',
      species: petProfile.species,
      breed: petProfile.breed,
      size: petProfile.size,
      color: petProfile.color,
      collarInfo: petProfile.collarTag,
      neighborhood: user.neighborhood || 'Pinheiros',
      city: 'São Paulo',
      referenceSpot: 'Última localização cadastrada do tutor',
      dateTimeLabel: 'Agora mesmo',
      timeAgoLabel: 'Agora mesmo',
      distanceKm: 0.2,
      description: petProfile.notes,
      contactName: user.isGuest ? 'Tutor PETLINK' : user.name,
      contactPhone: user.phone,
      imageUrl: petProfile.imageUrl,
      mapX: 42,
      mapY: 44,
      ownerId: user.id,
      sightings: [],
    };

    setAlerts((prev) => [generatedAlert, ...prev]);
    setMyPets((prev) =>
      prev.map((p) =>
        p.id === petProfile.id ? { ...p, activeAlertId: alertId } : p
      )
    );
    setScreen('feed');
    setSelectedAlertId(alertId);
  };

  const handleResetDemo = () => {
    setAlerts(INITIAL_ALERTS);
    setMyPets(INITIAL_MY_PETS);
    setSelectedAlertId(null);
    setScreen('feed');
  };

  if (screen === 'welcome') {
    return (
      <WelcomeScreen
        onStartAuth={() => setScreen('auth')}
        onExploreGuest={() => {
          setUser(GUEST_USER);
          setScreen('feed');
        }}
      />
    );
  }

  if (screen === 'auth') {
    return (
      <AuthScreen
        onBack={() => setScreen('welcome')}
        onAuthSuccess={(loggedUser) => {
          setUser(loggedUser);
          setScreen('feed');
        }}
        onContinueGuest={() => {
          setUser(GUEST_USER);
          setScreen('feed');
        }}
      />
    );
  }

  return (
    <AppShell activeScreen={screen} onNavigate={setScreen}>
      {screen === 'feed' && (
        <PetFeedScreen
          alerts={alerts}
          onSelectAlert={(pet) => setSelectedAlertId(pet.id)}
          onReportClick={() => setScreen('report')}
        />
      )}

      {screen === 'map' && (
        <PetMapScreen
          alerts={alerts}
          onSelectAlert={(pet) => setSelectedAlertId(pet.id)}
        />
      )}

      {screen === 'reunions' && (
        <ReunionsScreen
          alerts={alerts}
          onSelectAlert={(pet) => setSelectedAlertId(pet.id)}
        />
      )}

      {screen === 'pets' && (
        <MyPetsScreen
          myPets={myPets}
          onAddPet={(newPet) => setMyPets((prev) => [newPet, ...prev])}
          onActivateLostAlert={handleActivateLostAlertFromProfile}
        />
      )}

      {screen === 'report' && (
        <ReportPetScreen
          currentUser={user}
          onCancel={() => setScreen('feed')}
          onSubmitAlert={handleCreateAlert}
        />
      )}

      {screen === 'account' && (
        <AccountScreen
          user={user}
          onUpdateUser={setUser}
          onGoToAuth={() => setScreen('auth')}
          onGoToWelcome={() => setScreen('welcome')}
          onResetDemo={handleResetDemo}
        />
      )}

      {selectedAlert && (
        <PetDetailModal
          pet={selectedAlert}
          onClose={() => setSelectedAlertId(null)}
          onAddSighting={handleAddSighting}
          onMarkReunited={handleMarkReunited}
        />
      )}
    </AppShell>
  );
}
