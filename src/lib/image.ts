/**
 * Prépare une photo choisie sur l'appareil pour l'Espace Créatrice :
 * redimensionnement + compression JPEG afin de rester dans les limites
 * du stockage local du navigateur.
 */
const MAX_FILE_BYTES = 12 * 1024 * 1024;

export async function fileToOptimizedDataUrl(
  file: File,
  maxSide = 900,
  quality = 0.78,
): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error("Ce fichier n'est pas une image (JPG, PNG, WEBP…).");
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new Error('Photo trop lourde (12 Mo maximum). Choisissez une photo plus légère.');
  }

  const dataUrl = await readFileAsDataUrl(file);

  return new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.onerror = () => reject(new Error("Format d'image non reconnu."));
    img.onload = () => {
      const largestSide = Math.max(img.width, img.height) || 1;
      const scale = Math.min(1, maxSide / largestSide);
      const width = Math.max(1, Math.round(img.width * scale));
      const height = Math.max(1, Math.round(img.height * scale));

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Impossible de préparer la photo dans ce navigateur.'));
        return;
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.src = dataUrl;
  });
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Lecture de la photo impossible.'));
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(file);
  });
}
