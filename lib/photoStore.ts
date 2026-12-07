/**
 * Guest photo uploads, kept in this browser's IndexedDB. localStorage holds
 * only a few MB of text, which a single photo can fill; IndexedDB stores
 * Blobs directly and allows far more.
 */

const DATABASE_NAME = "through-the-woods";
const DATABASE_VERSION = 1;
const STORE_NAME = "photos";

let databasePromise: Promise<IDBDatabase> | undefined;

const openDatabase = () =>
  new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE_NAME);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

const getDatabase = (): Promise<IDBDatabase> => {
  databasePromise ??= openDatabase();

  return databasePromise;
};

const runInStore = async <Result>(
  mode: IDBTransactionMode,
  action: (store: IDBObjectStore) => IDBRequest<Result>
): Promise<Result> => {
  const database = await getDatabase();
  const store = database.transaction(STORE_NAME, mode).objectStore(STORE_NAME);
  const request = action(store);

  return new Promise<Result>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const savePhoto = async (id: string, photo: Blob): Promise<void> => {
  await runInStore("readwrite", (store) => store.put(photo, id));
};

export const loadPhoto = async (id: string): Promise<Blob | undefined> => {
  const stored: unknown = await runInStore("readonly", (store) => store.get(id));

  return stored instanceof Blob ? stored : undefined;
};

/**
 * Deletes every photo in one transaction, so they all go or none do. Resolves
 * once the transaction commits, not when the last request succeeds: a request
 * can succeed and the transaction still abort.
 */
export const deletePhotos = async (ids: string[]): Promise<void> => {
  const database = await getDatabase();
  const transaction = database.transaction(STORE_NAME, "readwrite");
  const store = transaction.objectStore(STORE_NAME);

  ids.forEach((id) => store.delete(id));

  return new Promise<void>((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
};

export const clearPhotos = async (): Promise<void> => {
  await runInStore("readwrite", (store) => store.clear());
};
