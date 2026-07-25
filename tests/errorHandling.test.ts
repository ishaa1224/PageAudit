import { describe, it, expect } from 'vitest';
import { NextRequest } from 'next/server';
import { POST } from '../app/api/analyze/route';

describe('API Route Error Handling Tests', () => {
  it('Happy path: should analyze a valid HTML webpage and return structured JSON metrics', async () => {
    const req = new NextRequest('http://localhost:3000/api/analyze', {
      method: 'POST',
      body: JSON.stringify({ url: 'https://example.com' }),
    });

    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.http_status).toBe(200);
    expect(typeof data.response_time).toBe('number');
    expect(data.page_title).toContain('Example Domain');
    expect(Array.isArray(data.images_missing_alt)).toBe(true);
  });

  it('Invalid URL: should return structured JSON error for invalid URLs without crashing', async () => {
    const req = new NextRequest('http://localhost:3000/api/analyze', {
      method: 'POST',
      body: JSON.stringify({ url: 'not-a-valid-url' }),
    });

    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(400);
    expect(data.error).toBe('InvalidUrlError');
    expect(data.title).toBe('Invalid URL');
    expect(data.message).toBe('Please enter a valid URL (e.g., https://example.com).');
  });

  it('Unreachable host: should handle connection failures gracefully and return structured 502 error', async () => {
    const req = new NextRequest('http://localhost:3000/api/analyze', {
      method: 'POST',
      body: JSON.stringify({ url: 'https://thiswebsitedoesnotexist123456.com' }),
    });

    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(502);
    expect(data.error).toBe('ConnectionError');
    expect(data.title).toBe('Unable to Connect');
    expect(data.message).toBe("Couldn't reach the website. Please check the URL or your internet connection.");
  });

  it('Non-HTML response: should reject non-HTML content-types (JSON/binary) and return status 400', async () => {
    const req = new NextRequest('http://localhost:3000/api/analyze', {
      method: 'POST',
      body: JSON.stringify({ url: 'https://dummyjson.com/products/1' }),
    });

    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(400);
    expect(data.error).toBe('NonHtmlError');
    expect(data.title).toBe('Unsupported Content');
    expect(data.message).toBe("This URL doesn't point to an HTML webpage. Please enter a webpage URL.");
  });

  it('No crash guarantee: should return structured JSON for HTTP 404 targets', async () => {
    const req = new NextRequest('http://localhost:3000/api/analyze', {
      method: 'POST',
      body: JSON.stringify({ url: 'https://github.com/nonexistent-page-404-test-12345' }),
    });

    const res = await POST(req);
    const data = await res.json();

    expect([404, 502, 504, 503]).toContain(res.status);
    expect(data).toHaveProperty('error');
    expect(data).toHaveProperty('message');
  });
});
