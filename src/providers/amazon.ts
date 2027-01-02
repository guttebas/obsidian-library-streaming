import { requestUrl } from 'obsidian'
import { safeUrl } from '../util'
import type { NormalizedMetadata } from './types'

// A book read from its Amazon page: the exact edition behind a pasted link.
const PREFIX = 'amazon:'

export interface AmazonBook {
	sourceId: string
	title: string
	year: number | null
	cover: string | null
	authors: string[]
	meta: NormalizedMetadata
}

export function isAmazonId(sourceId: string): boolean {
	return sourceId.startsWith(PREFIX)
}

export function isAmazonLink(query: string): boolean {
	return /^https?:\/\/(?:[\w-]+\.)*(?:amazon\.[a-z.]{2,6}|amzn\.to|a\.co)\//i.test(query.trim())
}

function asinOf(url: string): string {
	return (/\/(?:dp|gp\/product|gp\/aw\/d|product)\/([A-Z0-9]{10})(?![A-Z0-9])/i.exec(url)?.[1] ?? '').toUpperCase()
}

function hostOf(url: string): string {
	return (/^https?:\/\/([^/]+)/i.exec(url)?.[1] ?? '').toLowerCase()
}

// Amazon pads its labels with direction marks
function textOf(el: Element | null): string {
	return (el?.textContent ?? '').replace(/[\u200e\u200f\u202a-\u202e]/g, '').replace(/\s+/g, ' ').trim()
}

function descriptionOf(doc: Document): string {
	const el = doc.querySelector('#bookDescription_feature_div .a-expander-content')
	el?.querySelectorAll('br, p').forEach((node) => { node.append('\n') })
	return (el?.textContent ?? '').split('\n').map((line) => line.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n\n')
}

// null when the link is not a product's; throws when the page cannot be read.
export async function amazonBook(link: string): Promise<AmazonBook | null> {
	const address = link.trim()
	let host = hostOf(address)
	let asin = asinOf(address)
	// a short link names its product only after the redirect
	if (!asin && host.includes('amazon.')) return null
	const response = await requestUrl({
		url: asin ? `https://${host}/dp/${asin}` : address,
		headers: { 'User-Agent': 'Mozilla/5.0', 'Accept-Language': 'pt-BR,pt;q=0.9' },
		throw: false
	})
	if (response.status !== 200) throw new Error(`Amazon HTTP ${String(response.status)}`)
	const doc = new DOMParser().parseFromString(response.text, 'text/html')
	if (!asin) {
		const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? ''
		asin = asinOf(canonical)
		host = hostOf(canonical) || 'www.amazon.com.br'
	}
	const title = textOf(doc.querySelector('#productTitle'))
	if (!title || !asin) throw new Error('Amazon: page without product data')

	const people = Array.from(doc.querySelectorAll('#bylineInfo .author'))
		.map((el) => ({ name: textOf(el.querySelector('a')), role: textOf(el.querySelector('.contribution')) }))
		.filter((person) => person.name)
	const writers = people.filter((person) => /autor|author/i.test(person.role))
	const authors = (writers.length > 0 ? writers : people).map((person) => person.name)

	const details = new Map<string, string>()
	for (const item of Array.from(doc.querySelectorAll('#detailBullets_feature_div li'))) {
		const text = textOf(item)
		const colon = text.indexOf(':')
		const label = text.slice(0, Math.max(colon, 0)).trim().toLowerCase()
		if (label && !details.has(label)) details.set(label, text.slice(colon + 1).trim())
	}
	const detail = (label: RegExp): string => [...details].find(([key]) => label.test(key))?.[1] ?? ''

	const pages = Number(/\d+/.exec(detail(/p[áa]ginas|print length|^(?:capa|hardcover|paperback)/i).replace(/(\d)[.,](?=\d{3})/g, '$1'))?.[0] ?? 0)
	const published = detail(/data da publica|publication date/i) || detail(/^(?:editora|publisher)/i)
	const year = Number(/\b(?:1[5-9]|20)\d{2}\b/.exec(published)?.[0] ?? 0) || null
	const image = doc.querySelector('#landingImage, #imgBlkFront, #ebooksImgBlkFront, #imgTagWrapperId img')
	const cover = safeUrl(image?.getAttribute('data-old-hires') || image?.getAttribute('src'))
	const description = descriptionOf(doc)
	return {
		sourceId: `${PREFIX}${asin}`,
		title,
		year,
		cover,
		authors,
		meta: {
			fields: {
				Name: title,
				Year: year,
				Creator: authors,
				Publisher: detail(/^(?:editora|publisher)/i).replace(/\s*[;(].*$/, ''),
				Language: detail(/^(?:idioma|language)/i),
				Cover: cover,
				ISBN: (detail(/^isbn-13/i) || detail(/^isbn-10/i)).replace(/-/g, ''),
				URL: `https://${host}/dp/${asin}`,
				// the edition's own text, not another one's in the reader's language
				...(description ? { Description: description, 'Description Local': true } : {})
			},
			progressTotal: pages || null,
			imdbId: null
		}
	}
}

export function amazonUrl(sourceId: string): string {
	return `https://www.amazon.com.br/dp/${sourceId.slice(PREFIX.length)}`
}
