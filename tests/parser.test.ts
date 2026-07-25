import { describe, it, expect } from 'vitest';
import * as cheerio from 'cheerio';

describe('HTML Parser & Metrics Extraction Tests', () => {
  const sampleHtml = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Test Page Title</title>
      <meta name="description" content="This is a test description for SEO audit.">
      <link rel="canonical" href="https://example.com/test">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body>
      <h1>Main Primary Heading</h1>
      <h2>Secondary Subheading</h2>
      <p>This is a paragraph with several words to test word count calculation in the parser logic.</p>
      
      <img src="logo.png" alt="Company Logo">
      <img src="banner.jpg" alt="">
      <img src="missing.png">
      
      <a href="https://example.com/about font-sans">About</a>
      <a href="https://example.com/contact">Contact</a>
    </body>
    </html>
  `;

  it('should parse page title correctly with Cheerio', () => {
    const $ = cheerio.load(sampleHtml);
    let pageTitle = $('title').first().text().trim();
    expect(pageTitle).toBe('Test Page Title');
  });

  it('should parse meta description correctly', () => {
    const $ = cheerio.load(sampleHtml);
    let metaDescription = '';
    $('meta').each((_, el) => {
      if ($(el).attr('name')?.toLowerCase() === 'description') {
        metaDescription = $(el).attr('content')?.trim() || '';
      }
    });
    expect(metaDescription).toBe('This is a test description for SEO audit.');
  });

  it('should count H1 headings accurately', () => {
    const $ = cheerio.load(sampleHtml);
    const h1Count = $('h1').length;
    expect(h1Count).toBe(1);
  });

  it('should identify images missing descriptive alt text', () => {
    const $ = cheerio.load(sampleHtml);
    const imagesMissingAlt: string[] = [];
    $('img').each((_, el) => {
      const alt = $(el).attr('alt');
      if (alt === undefined || alt === null || alt.trim() === '') {
        imagesMissingAlt.push($(el).attr('src') || '');
      }
    });
    expect(imagesMissingAlt.length).toBe(2);
    expect(imagesMissingAlt).toContain('banner.jpg');
    expect(imagesMissingAlt).toContain('missing.png');
  });

  it('should measure word count while omitting head/script tags', () => {
    const $ = cheerio.load(sampleHtml);
    const clone = $.load(sampleHtml);
    clone('script, style, meta, link, noscript, head, iframe, svg, code').remove();
    const textContent = clone('body').text() || clone.text();
    const words = textContent.split(/\s+/).filter((w) => w.trim().length > 0);
    
    expect(words.length).toBeGreaterThan(5);
    expect(words).toContain('Main');
    expect(words).toContain('Primary');
  });

  it('should extract canonical link, viewport tag, and language', () => {
    const $ = cheerio.load(sampleHtml);
    const language = $('html').attr('lang');
    const canonicalTagPresent = $('link[rel="canonical"]').length > 0;
    const viewportMetaPresent = $('meta[name="viewport"]').length > 0;

    expect(language).toBe('en');
    expect(canonicalTagPresent).toBe(true);
    expect(viewportMetaPresent).toBe(true);
  });
});
