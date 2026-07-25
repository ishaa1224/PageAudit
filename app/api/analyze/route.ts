import { NextRequest, NextResponse } from 'next/server';
import * as cheerio from 'cheerio';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const url = searchParams.get('url');
    return await performAnalysis(url);
  } catch {
    return NextResponse.json(
      { error: 'UnknownError', title: 'Something Went Wrong', message: 'An unexpected error occurred while processing the URL. Please try again.' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    let url = '';
    try {
      const body = await request.json();
      url = body.url || '';
    } catch {
      try {
        const formData = await request.formData();
        url = (formData.get('url') as string) || '';
      } catch {
        url = '';
      }
    }
    return await performAnalysis(url);
  } catch {
    return NextResponse.json(
      { error: 'UnknownError', title: 'Something Went Wrong', message: 'An unexpected error occurred while processing the URL. Please try again.' },
      { status: 500 }
    );
  }
}

async function performAnalysis(targetUrl: string | null) {
  try {
    if (!targetUrl || typeof targetUrl !== 'string' || !targetUrl.trim()) {
      return NextResponse.json(
        { error: 'InvalidUrlError', title: 'Invalid URL', message: 'Please enter a valid URL (e.g., https://example.com).' },
        { status: 400 }
      );
    }

    const cleanUrl = targetUrl.trim();

    let parsedUrl: URL;
    try {
      parsedUrl = new URL(cleanUrl);
    } catch {
      return NextResponse.json(
        { error: 'InvalidUrlError', title: 'Invalid URL', message: 'Please enter a valid URL (e.g., https://example.com).' },
        { status: 400 }
      );
    }

    if (!['http:', 'https:'].includes(parsedUrl.protocol) || !parsedUrl.hostname) {
      return NextResponse.json(
        { error: 'InvalidUrlError', title: 'Invalid URL', message: 'Please enter a valid URL (e.g., https://example.com).' },
        { status: 400 }
      );
    }

    const startTime = performance.now();
    let response: Response;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      response = await fetch(cleanUrl, {
        method: 'GET',
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        },
        signal: controller.signal,
        redirect: 'follow',
      });

      clearTimeout(timeoutId);
    } catch (error: any) {
      if (error.name === 'AbortError') {
        return NextResponse.json(
          { error: 'TimeoutError', title: 'Request Timed Out', message: 'The website took too long to respond. Please try again later.' },
          { status: 504 }
        );
      }

      const errString = `${error?.message || ''} ${error?.code || ''} ${error?.cause?.message || ''} ${error?.cause?.code || ''}`.toUpperCase();

      if (
        errString.includes('CERT') ||
        errString.includes('SSL') ||
        errString.includes('TLS') ||
        errString.includes('SELF_SIGNED') ||
        errString.includes('EXPIRED') ||
        errString.includes('UNABLE_TO_VERIFY')
      ) {
        return NextResponse.json(
          { error: 'SSLError', title: 'Secure Connection Failed', message: "Couldn't establish a secure connection to the website." },
          { status: 502 }
        );
      }

      return NextResponse.json(
        { error: 'ConnectionError', title: 'Unable to Connect', message: "Couldn't reach the website. Please check the URL or your internet connection." },
        { status: 502 }
      );
    }

    const httpStatus = response.status;

    if (httpStatus === 404) {
      return NextResponse.json(
        { error: 'NotFoundError', title: 'Page Not Found', message: 'The requested webpage could not be found. Please check the URL and try again.' },
        { status: 404 }
      );
    }

    if (httpStatus === 403) {
      return NextResponse.json(
        { error: 'ForbiddenError', title: 'Access Restricted', message: 'Access to this webpage is restricted.' },
        { status: 403 }
      );
    }

    if (httpStatus >= 500) {
      return NextResponse.json(
        { error: 'ServerError', title: 'Server Error', message: 'The website encountered an internal server error. Please try again later.' },
        { status: httpStatus }
      );
    }

    if (httpStatus >= 400) {
      return NextResponse.json(
        { error: 'UnknownError', title: 'Something Went Wrong', message: 'An unexpected error occurred while processing the URL. Please try again.' },
        { status: httpStatus }
      );
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.toLowerCase().includes('text/html')) {
      return NextResponse.json(
        { error: 'NonHtmlError', title: 'Unsupported Content', message: "This URL doesn't point to an HTML webpage. Please enter a webpage URL." },
        { status: 400 }
      );
    }

    const responseTime = (performance.now() - startTime) / 1000;
    const html = await response.text();
    const $ = cheerio.load(html);

    let pageTitle = $('title').first().text().trim();
    if (!pageTitle) {
      pageTitle = $('meta[property="og:title"]').attr('content')?.trim() || '';
    }

    let metaDescription = '';
    $('meta').each((_, el) => {
      const name = $(el).attr('name')?.toLowerCase();
      if (name === 'description') {
        metaDescription = $(el).attr('content')?.trim() || '';
      }
    });
    if (!metaDescription) {
      metaDescription = $('meta[property="og:description"]').attr('content')?.trim() || '';
    }

    const h1Count = $('h1').length;

    const imagesMissingAlt: string[] = [];
    const imgTags = $('img');
    imgTags.each((_, el) => {
      const alt = $(el).attr('alt');
      if (alt === undefined || alt === null || alt.trim() === '') {
        const src = $(el).attr('src') || '';
        imagesMissingAlt.push(src);
      }
    });

    const httpsEnabled = response.url.startsWith('https://');
    const totalLinks = $('a').length;
    const language = $('html').attr('lang') || null;
    const canonicalTagPresent = $('link[rel="canonical"]').length > 0;
    const viewportMetaPresent = $('meta[name="viewport"]').length > 0;

    const clone = $.load(html);
    clone('script, style, meta, link, noscript, head, iframe, svg, code').remove();
    const textContent = clone('body').text() || clone.text();
    const words = textContent.split(/\s+/).filter((w) => w.trim().length > 0);
    const wordCount = words.length;

    return NextResponse.json({
      http_status: httpStatus,
      response_time: Number(responseTime.toFixed(3)),
      page_title: pageTitle || 'No Title Found',
      meta_description: metaDescription || 'No Description Found',
      h1_count: h1Count,
      images_missing_alt: imagesMissingAlt,
      approximate_word_count: wordCount,
      total_images_count: imgTags.length,
      https_enabled: httpsEnabled,
      total_links: totalLinks,
      language: language,
      canonical_tag_present: canonicalTagPresent,
      viewport_meta_present: viewportMetaPresent,
      url: cleanUrl,
      final_url: response.url,
    });
  } catch {
    return NextResponse.json(
      { error: 'UnknownError', title: 'Something Went Wrong', message: 'An unexpected error occurred while processing the URL. Please try again.' },
      { status: 500 }
    );
  }
}
