# @magicwrx/image-utils

Utility functions for image processing, including resizing, cropping, format conversion, optimization, and CDN integration (Cloudinary/Imgix).

## Features
- Resize and crop images using Canvas API.
- Convert formats (e.g., JPEG to WebP).
- Optimize images (compression, quality adjustment).
- Generate CDN URLs for Cloudinary or Imgix.
- Resolve image URLs from various backends (Firebase, S3, etc.).
- Backend-agnostic; works in Node.js or browser.

## Usage
```typescript
import { resizeImage, optimizeImage, getCloudinaryUrl, resolveImageUrl } from '@magicwrx/image-utils';

// Resize an image blob
const resized = await resizeImage(imageBlob, { width: 800, height: 600 });

// Optimize for web
const optimized = await optimizeImage(imageBlob, { quality: 0.8, format: 'webp' });

// Get CDN URL
const url = getCloudinaryUrl('image.jpg', { width: 400, crop: 'fill' });

// Resolve URL from backend
const resolvedUrl = await resolveImageUrl('media/image.jpg', { backend: 'firebase', config: { bucket: 'my-bucket' } });
```

## API
- `resizeImage(blob: Blob, options: ResizeOptions): Promise<Blob>`
- `cropImage(blob: Blob, options: CropOptions): Promise<Blob>`
- `convertFormat(blob: Blob, format: string): Promise<Blob>`
- `optimizeImage(blob: Blob, options: OptimizeOptions): Promise<Blob>`
- `getCloudinaryUrl(publicId: string, transforms: CloudinaryTransforms): string`
- `getImgixUrl(baseUrl: string, params: ImgixParams): string`
- `resolveImageUrl(pathOrUrl: string, options?: ResolveOptions): Promise<string>`

## Building
Run `npm run build` to compile TypeScript to `dist/`.