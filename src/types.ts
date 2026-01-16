export interface ResizeOptions {
  width?: number;
  height?: number;
  maintainAspectRatio?: boolean;
}

export interface CropOptions {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface OptimizeOptions {
  quality?: number; // 0-1
  format?: 'jpeg' | 'png' | 'webp';
  maxSizeKB?: number;
}

export interface CloudinaryTransforms {
  width?: number;
  height?: number;
  crop?: string;
  quality?: number;
  format?: string;
}

export interface ImgixParams {
  w?: number;
  h?: number;
  fit?: string;
  q?: number;
  fm?: string;
}

export interface ResolveOptions {
  backend?: 'firebase' | 's3' | 'local';
  config?: {
    bucket?: string;
    region?: string;
    baseUrl?: string;
  };
}