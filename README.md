<p align="center">
  <img src="banner.png" alt="Library banner" width="100%">
</p>

<h1 align="center">Library Streaming</h1>

<p align="center">
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-3178C6?logo=TypeScript&logoColor=FFF&style=flat-square" alt="TypeScript"></a>
  <a href="https://obsidian.md/"><img src="https://img.shields.io/badge/Obsidian-v1.8.7+-7C3AED?style=flat-square&logo=obsidian&logoColor=white" alt="Obsidian v1.8.7+"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-orange?style=flat-square" alt="License: MIT"></a>
</p>

<p align="center">
  Your movies, series, anime and manga, books and audiobooks, games, comics, music, YouTube videos, NFTs and trading cards as plain Markdown notes,<br>
  shown as a gallery of covers. Search a title, pick it, and the note fills itself in.
  <br><br>
  <a href="#getting-started">Install</a> · <a href="https://github.com/venvk/obsidian-library-plugin">Original plugin</a> · <a href="https://github.com/venvk/obsidian-library-plugin/wiki">Original wiki</a>
</p>

> [!NOTE]
> This is an unofficial, modified version of [Library](https://github.com/venvk/obsidian-library-plugin) by [venvk](https://github.com/venvk), based on 2.8.1. It is not maintained or endorsed by the original author.

## What this version adds

Which **streaming services in Brazil** carry each movie and series, from [Movie of the Night](https://www.movieofthenight.com/):

- The services appear on the cards in the Library tab and in the note's header.
- They are looked up when you add a movie or series. Two commands refresh them later: **Refresh streaming services for current note** and **Refresh streaming services of all movies and series**.
- A service that only rents or sells the title has an asterisk: `Apple TV*`.
- Each note gets the properties `streaming`, `streamings`, `streaming_checked` and `streaming_country`.

It needs a Movie of the Night API key, entered in the plugin's settings, and a title with an IMDb id. Only Brazil is supported.

**Books from an Amazon link.** Paste a book's Amazon link into the search to add that exact edition, with its cover, publisher, pages and ISBN. It reads the public product page, so it can stop working when Amazon changes the page or refuses the request.

## What it does

- **One note per title.** Cover, year, genres, creators, cast, ratings and trailer sit in its properties, where Bases and Dataview can read them.
- **A header in every note** with the cover, trailer, description, scores and your own five-star rating. Titles and descriptions come in your language when a source has them.
- **A Library tab** with a section per kind, filters, sorting, search, an "Up next" shelf and a "Soon" list of new episodes.
- **Progress** by episode and chapter, with a diary of what you finished and when.
- **Statistics**: hours watched, read and played, your top creators, and how your taste compares.
- **Canvases** of everything by one actor, author or genre, or of the whole library.
- **More than films and books**: board games, trading cards and coins, [certificates](https://github.com/venvk/obsidian-library-plugin/wiki/Certificates), [NFTs](https://github.com/venvk/obsidian-library-plugin/wiki/NFT), and a Manual category with your own fields.
- **Blocks** that show part of the library inside any note.

Works on desktop and mobile, in every Obsidian language. The [wiki](https://github.com/venvk/obsidian-library-plugin/wiki) covers each part in detail.

## Getting started

This version is not in Obsidian's community plugins, so it is installed by hand:

1. Clone [this repository](https://github.com/guttebas/obsidian-library-streaming) and in it run `npm install` and `npm run build`. Copy `main.js`, `manifest.json` and `styles.css` to `.obsidian/plugins/library-streaming/` in your vault, then enable **Library Streaming** under **Settings**, **Community plugins**. Disable the original Library first: the two are not meant to run together.
2. Click the Library icon on the left sidebar and press **+** in the tab's header.
3. Pick a kind, search, choose a result. Each kind gets its own category and folder, created with its first title.

Same name, different films? Add the year: `dune 1984`.

## Connect and sync

Connect an account in the settings, and your lists and history arrive as notes. You sign in to every service in Obsidian on desktop; your phone gets the notes when the vault syncs. Imports run once a day while the Library tab is open, most of them on desktop only. Your own scores are never overwritten, and progress never moves backwards.

| | Services |
| --- | --- |
| Both ways | <img src="assets/connectors/anilist.svg" width="18" height="18" alt=""> AniList · <img src="assets/connectors/myanimelist.svg" width="18" height="18" alt=""> MyAnimeList · <img src="assets/connectors/kitsu.svg" width="18" height="18" alt=""> Kitsu · <img src="assets/connectors/imdb.svg" width="18" height="18" alt=""> IMDb · <img src="assets/connectors/netflix.svg" width="18" height="18" alt=""> Netflix · <img src="assets/connectors/youtube.svg" width="18" height="18" alt=""> YouTube · <img src="assets/connectors/trakt.svg" width="18" height="18" alt=""> Trakt |
| Import | <img src="assets/connectors/playstation.svg" width="18" height="18" alt=""> PlayStation · <img src="assets/connectors/steam.svg" width="18" height="18" alt=""> Steam · <img src="assets/connectors/nintendo.svg" width="18" height="18" alt=""> Nintendo Switch · <img src="assets/connectors/epic.svg" width="18" height="18" alt=""> Epic Games · <img src="assets/connectors/ea.svg" width="18" height="18" alt=""> EA App · <img src="assets/connectors/boardgamegeek.svg" width="18" height="18" alt=""> BoardGameGeek · <img src="assets/connectors/soundcloud.svg" width="18" height="18" alt=""> SoundCloud · <img src="assets/connectors/claude.svg" width="18" height="18" alt=""> Claude Academy · <img src="assets/connectors/google.svg" width="18" height="18" alt=""> Google for Education · <img src="assets/connectors/openai.svg" width="18" height="18" alt=""> OpenAI Academy |

What each one brings in and sends back: [connected accounts](https://github.com/venvk/obsidian-library-plugin/wiki/Connected-accounts).

## Sources

Search works without any key. A key adds richer data, and its service is tried first; [how to get one](https://github.com/venvk/obsidian-library-plugin/wiki/Sources-and-API-keys).

| Category | No key | With a key |
| --- | --- | --- |
| Movies, series | Cinemeta, Wikidata | OMDb, TMDB |
| Books, audiobooks | Open Library, Audible, Apple Books, LibriVox, Internet Archive | Google Books |
| Games | Steam, Wikidata, Bangumi | RAWG, Twitch (trailers) |
| Anime, manga | AniList, MyAnimeList, Kitsu, Bangumi | |
| Comics | Wikidata, AniList | Comic Vine |
| Music | Deezer | |
| Board games | Wikidata, BoardGameGeek | |
| Collection | TCGdex, Scryfall, YGOPRODeck | Numista |

Bangumi answers Chinese and Japanese searches.

## A note

```yaml
---
Type: Series
Name: Stranger Things
Year: 2016
Rating IMDB: 8.7
My Rating: 9
Cover: https://images.metahub.space/poster/medium/tt4574334/img
Progress: 8/42
Date: 01.03.2026
Source: omdb
Source ID: tt4574334
---
```

A refresh fills in empty fields and updates the sources' ratings. It never touches your own rating or progress. [All properties](https://github.com/venvk/obsidian-library-plugin/wiki/Frontmatter-reference).

## Privacy

Your library is plain notes and opens offline. Library goes online to search, refresh, sync or share, when you open one of its notes, and for updates while its tab is open. No telemetry, no self-update. Each API key goes only to its own service, and the plugin stores sign-in tokens, not passwords.

The services it contacts:

- the sources above, plus IMDb and Wikipedia, for search, details, scores and covers;
- Movie of the Night, which gets the IMDb id of your movies and series and your API key, for streaming services, if you add a key;
- Amazon, for a book's page, when you paste its link or refresh its note;
- the accounts you connect, for import and sync. Nintendo requests pass through a third-party signing service, [nxapi-znca-api](https://github.com/samuelthomas2774/nxapi-znca-api), and the plugin asks first;
- Return YouTube Dislike, for dislike counts;
- blockchain explorers, public nodes and IPFS gateways, for the wallets you add;
- YouTube, Vimeo and Dailymotion for trailers, and a social network when you press its share button.

[Every host the original plugin contacts and what is sent to it](https://github.com/venvk/obsidian-library-plugin/wiki/Network-and-privacy).

## Credits and license

Library was created by [venvk](https://github.com/venvk). To support the original work, see [its support section](https://github.com/venvk/obsidian-library-plugin#support).

Please report problems with the streaming features in [this repository](https://github.com/guttebas/obsidian-library-streaming/issues), not to the original author.

Released under the [MIT License](LICENSE), like the original.
