export type CollectionType = 'Movies' | 'Books' | 'Video Games' | 'Comics' | 'Music' | 'Toy Cars' | 'LEGO' | 'Wine' | 'Coins' | 'Art' | 'Action Figures' | 'Currency' | 'Board Games' | 'Magazines' | 'Trading Cards' | 'Custom';

export interface FieldDefinition {
  id: string;
  name: string;
  type: 'text' | 'number' | 'date' | 'boolean' | 'rating' | 'select';
  options?: string[]; // For select type
}

export interface StorageLocation {
  id: string; // The Tag (e.g. LOC-1001)
  name: string; // e.g. Master Bedroom
  description?: string;
  dateAdded: number;
}

export interface Collection {
  id: string;
  name: string;
  type: CollectionType;
  icon?: string;
  customFields: FieldDefinition[];
  createdAt: number;
  favorite?: boolean;
  pinned?: boolean;
}

export type CustomDataValue = string | number | boolean | string[] | null | undefined;

export interface ItemCustomData {
  author?: string;
  creator?: string;
  artist?: string;
  publisher?: string;
  year?: string | number;
  genre?: string;
  isbn?: string;
  series?: string;
  contentRating?: string;
  dateRead?: string;
  dateWatched?: string;
  reviewText?: string;
  tracks?: string[];
  [key: string]: CustomDataValue;
}

export interface Item {
  id: string;
  collectionId: string;
  title: string;
  sortTitle: string; 
  mediaType?: string; 
  images: string[]; // Mandate: up to 4 images
  watched?: boolean; // For the 'Spinning Wheel' logic
  loanedStatus: boolean;
  loanedTo?: string;
  purchasePrice?: number;
  purchaseDate?: number;
  dateAdded: number;
  personalRating: number;
  storageLocation?: string;
  notes?: string;
  estimatedValue?: number;
  customData: ItemCustomData; // Stores data for customFields
}
