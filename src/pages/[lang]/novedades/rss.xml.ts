// RSS feed of the Spanish releases: /es/novedades/rss.xml.
// Only built once Spanish has a visible release; otherwise a 404.
import type { APIRoute } from 'astro';
import { newsFeedResponse, newsIndexParams } from '../../../components/news/NewsPages';

export const getStaticPaths = () => newsIndexParams('es');

export const GET: APIRoute = () => newsFeedResponse('es');
