export type AlertStatus = 'perdido' | 'encontrado' | 'reencontrado';

export type PetSpecies = 'cachorro' | 'gato' | 'outro';

export type PetSize = 'Pequeno' | 'Médio' | 'Grande';

export type AppScreen =
  | 'welcome'
  | 'auth'
  | 'feed'
  | 'map'
  | 'reunions'
  | 'pets'
  | 'account'
  | 'report';

export interface Sighting {
  id: string;
  authorName: string;
  location: string;
  timeLabel: string;
  note: string;
}

export interface PetAlert {
  id: string;
  code: string;
  name: string;
  status: AlertStatus;
  species: PetSpecies;
  breed: string;
  size: PetSize;
  color: string;
  collarInfo: string;
  neighborhood: string;
  city: string;
  referenceSpot: string;
  dateTimeLabel: string;
  timeAgoLabel: string;
  distanceKm: number;
  description: string;
  rewardText?: string;
  contactName: string;
  contactPhone: string;
  imageUrl: string;
  mapX: number; // percentage 10-90
  mapY: number; // percentage 15-85
  ownerId?: string;
  reunionSummary?: string;
  sightings: Sighting[];
}

export interface MyPetProfile {
  id: string;
  name: string;
  species: PetSpecies;
  breed: string;
  size: PetSize;
  color: string;
  microchip: string;
  collarTag: string;
  imageUrl: string;
  notes: string;
  activeAlertId?: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  neighborhood: string;
  isGuest: boolean;
}
