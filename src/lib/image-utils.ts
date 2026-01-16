import { ResizeOptions, CropOptions, OptimizeOptions, CloudinaryTransforms, ImgixParams, ResolveOptions } from '../types';

// Cache for resolved URLs to avoid repeated network requests
const urlCache = new Map();

/**
 * Helper to create Image from Blob.
 */
function createImageFromBlob(blob: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = URL.createObjectURL(blob);
  });
}

/**
 * Resizes an image blob using Canvas API.
 */
export async function resizeImage(blob: Blob, options: ResizeOptions): Promise<Blob> {
  const img = await createImageFromBlob(blob);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  canvas.width = options.width || img.width;
  canvas.height = options.height || (options.maintainAspectRatio ? (img.height * canvas.width) / img.width : img.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return new Promise(resolve => canvas.toBlob(resolve as BlobCallback, 'image/jpeg'));
}

/**
 * Crops an image blob.
 */
export async function cropImage(blob: Blob, options: CropOptions): Promise<Blob> {
  const img = await createImageFromBlob(blob);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  canvas.width = options.width;
  canvas.height = options.height;
  ctx.drawImage(img, options.x, options.y, options.width, options.height, 0, 0, options.width, options.height);
  return new Promise(resolve => canvas.toBlob(resolve as BlobCallback, 'image/jpeg'));
}

/**
 * Converts image format.
 */
export async function convertFormat(blob: Blob, format: string): Promise<Blob> {
  const img = await createImageFromBlob(blob);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  canvas.width = img.width;
  canvas.height = img.height;
  ctx.drawImage(img, 0, 0);
  return new Promise(resolve => canvas.toBlob(resolve as BlobCallback, `image/${format}`));
}

/**
 * Optimizes image (quality and size).
 */
export async function optimizeImage(blob: Blob, options: OptimizeOptions): Promise<Blob> {
  const img = await createImageFromBlob(blob);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  canvas.width = img.width;
  canvas.height = img.height;
  ctx.drawImage(img, 0, 0);
  return new Promise(resolve => canvas.toBlob(resolve as BlobCallback, `image/${options.format || 'jpeg'}`, options.quality || 0.8));
}

/**
 * Generates Cloudinary URL.
 */
export function getCloudinaryUrl(publicId: string, transforms: CloudinaryTransforms): string {
  const paramMap: Record<string, string> = {
    width: 'w',
    height: 'h',
    crop: 'c',
    quality: 'q',
    format: 'f'
  };
  const params = Object.entries(transforms).map(([k, v]) => `${paramMap[k] || k}_${v}`).join(',');
  return `https://res.cloudinary.com/demo/image/upload/${params}/${publicId}`;
}

/**
 * Generates Imgix URL.
 */
export function getImgixUrl(baseUrl: string, params: ImgixParams): string {
  const query = new URLSearchParams(params as any).toString();
  return `${baseUrl}?${query}`;
}

/**
 * Resolves an image path or URL to a usable source URL.
 * Handles:
 * - Full URLs (http/https/data)
 * - Backend-specific paths (e.g., Firebase, S3)
 * - Relative paths
 *
 * @param {string} pathOrUrl - The raw image source string
 * @param {ResolveOptions} options - Backend and config options
 * @returns {Promise<string>} - The resolved URL
 */
export async function resolveImageUrl(pathOrUrl: string, options: ResolveOptions = {}): Promise<string> {
  if (!pathOrUrl) return '';

  // 1. Check cache
  if (urlCache.has(pathOrUrl)) {
    return urlCache.get(pathOrUrl);
  }

  // 2. Handle full URLs or data URIs
  if (pathOrUrl.startsWith('http') || pathOrUrl.startsWith('data:')) {
    return pathOrUrl;
  }

  // 3. Handle backend-specific paths
  const { backend, config = {} } = options;
  if (backend === 'firebase' && (pathOrUrl.startsWith('media/') || pathOrUrl.startsWith('blog-images/'))) {
    // Firebase Storage URL construction (no SDK dependency)
    const encodedPath = encodeURIComponent(pathOrUrl);
    const bucket = config.bucket || 'amazingly-strange.appspot.com';
    const url = `https://firebasestorage.googleapis.com/v0/b/${bucket}/o/${encodedPath}?alt=media`;
    urlCache.set(pathOrUrl, url);
    return url;
  }

  if (backend === 's3' && config.bucket && config.region) {
    // S3 URL construction
    const url = `https://${config.bucket}.s3.${config.region}.amazonaws.com/${pathOrUrl}`;
    urlCache.set(pathOrUrl, url);
    return url;
  }

  // 4. Handle relative paths (assume they are local assets)
  if (config.baseUrl) {
    const url = `${config.baseUrl}/${pathOrUrl}`;
    urlCache.set(pathOrUrl, url);
    return url;
  }

  return pathOrUrl;
}

/**
 * Generates a thumbnail from an image blob.
 */
export async function generateThumbnail(blob: Blob, options: { width: number; height: number }): Promise<Blob> {
  return resizeImage(blob, { width: options.width, height: options.height, maintainAspectRatio: true });
}