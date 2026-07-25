export interface AnalyzerResponse {
  http_status: number;
  response_time: number;
  page_title: string;
  meta_description: string;
  h1_count: number;
  images_missing_alt: string[];
  approximate_word_count: number;
  total_images_count?: number;
  https_enabled?: boolean;
  total_links?: number;
  language?: string | null;
  canonical_tag_present?: boolean;
  viewport_meta_present?: boolean;
  url?: string;
  final_url?: string;
  redirect_count?: number;
}
