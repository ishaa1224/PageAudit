import { describe, it, expect } from 'vitest';
import { NextRequest } from 'next/server';
import { POST, GET } from '../app/api/analyze/route';

describe('URL Validation Tests', () => {
  it('should return 400 Bad Request if URL parameter is missing', async () => {
    const req = new NextRequest('http://localhost:3000/api/analyze', {
      method: 'POST',
      body: JSON.stringify({}),
    });
    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(400);
    expect(data.error).toBe('InvalidUrlError');
    expect(data.title).toBe('Invalid URL');
    expect(data.message).toContain('Please enter a valid URL');
  });

  it('should return 400 Bad Request for malformed URLs missing http:// or https://', async () => {
    const req = new NextRequest('http://localhost:3000/api/analyze', {
      method: 'POST',
      body: JSON.stringify({ url: 'example.com' }),
    });
    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(400);
    expect(data.error).toBe('InvalidUrlError');
    expect(data.title).toBe('Invalid URL');
  });

  it('should return 400 Bad Request for unsupported schemes like ftp://', async () => {
    const req = new NextRequest('http://localhost:3000/api/analyze', {
      method: 'POST',
      body: JSON.stringify({ url: 'ftp://files.example.com' }),
    });
    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(400);
    expect(data.error).toBe('InvalidUrlError');
  });

  it('should validate searchParams on GET request correctly', async () => {
    const req = new NextRequest('http://localhost:3000/api/analyze?url=invalid-url', {
      method: 'GET',
    });
    const res = await GET(req);
    const data = await res.json();

    expect(res.status).toBe(400);
    expect(data.error).toBe('InvalidUrlError');
  });
});
