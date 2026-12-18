// RSS feed of the English releases: /en/whats-new/rss.xml.
// Only built once English has a visible release; otherwise a 404.
import type { APIRoute } from 'astro';
import { newsFeedResponse, newsIndexParams } from '../../../components/news/NewsPages';

export const getStaticPaths = () => newsIndexParams('en');

export const GET: APIRoute = () => newsFeedResponse('en');
