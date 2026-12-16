import Papa from 'papaparse';
import { db } from './db';
import type { Item } from '../types';
import { fetchMetadataByBarcode, fetchMetadataByTitle } from './metadata';

export const importGoodreadsCSV = async (file: File, collectionId: string) => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          const books = results.data as Record<string, string>[];
          const itemsToSave: Item[] = [];
          
          // Get all existing books in this collection to check for duplicates
          const existingItems = await db.items.where('collectionId').equals(collectionId).toArray();

          for (const book of books) {
            const title = (book['Title'] || 'Unknown Title').trim();
            const author = (book['Author'] || 'Unknown Author').trim();
            const isbn = (book['ISBN13'] || book['ISBN'] || '').replace(/[^0-9]/g, '');
            const rating = parseInt(book['My Rating']) || 0;
            const dateRead = book['Date Read'];
            const bookshelves = book['Bookshelves'] || '';
            
            // Look for existing item by ISBN or Normalized Title+Author
            const existing = existingItems.find(i => 
              (isbn && i.customData.isbn === isbn) || 
              (i.title.trim().toLowerCase() === title.toLowerCase() && i.customData.author?.trim().toLowerCase() === author.toLowerCase())
            );

            const itemData: Item = {
              id: existing?.id || crypto.randomUUID(),
              collectionId: collectionId,
              title: title,
              sortTitle: title.replace(/^(The|A|An)\s+/i, '') + ', ' + (title.match(/^(The|A|An)\s+/i)?.[0].trim() || ''),
              mediaType: 'Book',
              images: existing?.images || [], 
              watched: !!dateRead,
              loanedStatus: existing?.loanedStatus || false,
              dateAdded: existing?.dateAdded || Date.now(),
              personalRating: rating,
              customData: {
                ...existing?.customData,
                author: author,
                isbn: isbn,
                dateRead: dateRead,
                genre: existing?.customData.genre || (bookshelves.split(',')[0].trim() || 'Unknown'),
                year: book['Year Published'] || book['Original Publication Year']
              }
            };
            itemsToSave.push(itemData);
          }

          // bulkPut handles both inserting new items and updating existing ones by ID
          await db.items.bulkPut(itemsToSave);

          // Background task: Try to fetch images & better genres for items
          fetchMetadataInBackground(itemsToSave, collectionId);

          resolve(itemsToSave.length);
        } catch (err) {
          reject(err);
        }
      },
      error: (err) => reject(err)
    });
  });
};

export const fetchMetadataInBackground = async (items: Item[], collectionId?: string) => {
  // Get collection type and details for smart searching
  let collType = 'Books';
  let collIsVhs = false;
  if (collectionId) {
    const coll = await db.collections.get(collectionId);
    if (coll) {
      collType = coll.type;
      collIsVhs = coll.name.toLowerCase().includes('vhs') || coll.type.toLowerCase().includes('vhs');
    }
  }

  for (const item of items) {
    // Only fetch if missing images, description, or tracks (for Music)
    const isMusicMissingTracks = collType === 'Music' && (!item.customData?.tracks || item.customData.tracks.length === 0);
    if (item.images.length > 0 && item.notes && !isMusicMissingTracks) continue;

    try {
      let metadata = null;
      const isVhsItem = collIsVhs || (item.mediaType?.toLowerCase() === 'vhs');
      
      // Strategy 1: Barcode/ISBN
      if (item.customData.isbn) {
        metadata = await fetchMetadataByBarcode(item.customData.isbn, isVhsItem);
      } 
      
      // Strategy 2: Title (specifically for movies/shows/video games)
      if (!metadata) {
        if (collType === 'Movies' || collType === 'TV Shows') {
          metadata = await fetchMetadataByTitle(item.title, collType, isVhsItem);
        } else if (collType === 'Video Games') {
          metadata = await fetchMetadataByTitle(item.title, 'Video Games');
        }
      }

      if (metadata) {
        const updates: Partial<Item> = {};
        if (metadata.thumbnail && item.images.length === 0) updates.images = [metadata.thumbnail];
        if (metadata.description && !item.notes) updates.notes = metadata.description;
        
        let customDataUpdated = false;
        const newCustomData = { ...item.customData };

        // Update genre if it's currently generic or unknown
        if (metadata.genre && (!item.customData.genre || item.customData.genre === 'Unknown')) {
          newCustomData.genre = metadata.genre.split(',')[0].trim();
          customDataUpdated = true;
        }

        // Update tracks if they are missing
        if (metadata.tracks && metadata.tracks.length > 0 && (!item.customData.tracks || item.customData.tracks.length === 0)) {
          newCustomData.tracks = metadata.tracks;
          customDataUpdated = true;
        }

        if (customDataUpdated) {
          updates.customData = newCustomData;
        }

        if (Object.keys(updates).length > 0) {
          await db.items.update(item.id, updates);
        }
      }
      // Wait 1s between calls to respect API limits and prevent UI lag
      await new Promise(r => setTimeout(r, 1000));
    } catch {
      console.warn(`Failed background fetch for ${item.title}`);
    }
  }
};
