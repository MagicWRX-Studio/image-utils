import { getCloudinaryUrl, getImgixUrl, resolveImageUrl } from '../src/lib/image-utils';

type TestFn = () => void | Promise<void>;

function describe(_name: string, fn: () => void): void {
  fn();
}

function it(_name: string, fn: TestFn): void {
  const result = fn();
  if (result && typeof (result as Promise<void>).then === 'function') {
    (result as Promise<void>).catch((err) => {
      throw err;
    });
  }
}

describe('image-utils', () => {
  it('should generate Cloudinary URL', () => {
    const url = getCloudinaryUrl('test.jpg', { width: 400, crop: 'fill' });
    expect(url).toContain('w_400,c_fill/test.jpg');
  });

  it('should generate Imgix URL', () => {
    const url = getImgixUrl('https://example.imgix.net/image.jpg', { w: 400, h: 300 });
    expect(url).toBe('https://example.imgix.net/image.jpg?w=400&h=300');
  });

  it('should resolve full URL', async () => {
    const url = await resolveImageUrl('https://example.com/image.jpg');
    expect(url).toBe('https://example.com/image.jpg');
  });

  it('should resolve Firebase path', async () => {
    const url = await resolveImageUrl('media/test.jpg', { backend: 'firebase' });
    expect(url).toContain('firebasestorage.googleapis.com');
  });

  it('should resolve S3 path', async () => {
    const url = await resolveImageUrl('test.jpg', { backend: 's3', config: { bucket: 'mybucket', region: 'us-east-1' } });
    expect(url).toBe('https://mybucket.s3.us-east-1.amazonaws.com/test.jpg');
  });

  // Note: resizeImage, cropImage, etc. require DOM (canvas), so tests would need jsdom or mocking
});
function expect(actual: string) {
  return {
    toContain(expectedSubstring: string) {
      if (!actual.includes(expectedSubstring)) {
        throw new Error(
          `Expected "${actual}" to contain "${expectedSubstring}".`
        );
      }
    },

    toBe(expected: string) {
      if (actual !== expected) {
        throw new Error(`Expected "${actual}" to be "${expected}".`);
      }
    },
  };
}
