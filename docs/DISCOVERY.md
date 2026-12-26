# Search and answer engine notes

Pages read on 29 November 2026. Nobody can promise rankings or AI citations.

- Google no longer shows FAQ rich results (Search documentation changelog, May and June 2026), so the site has real FAQs but no FAQ markup. https://developers.google.com/search/updates
- A software app rich result needs a rating or a review. There are none, so the markup only describes the app and no rich result is expected. https://developers.google.com/search/docs/appearance/structured-data/software-app
- Breadcrumb markup is supported. https://developers.google.com/search/docs/appearance/structured-data/breadcrumb
- AI features need no special files or markup. public/llms.txt is only a short summary for tools that read it. https://developers.google.com/search/docs/appearance/ai-features
- Crawlers: https://developers.openai.com/api/docs/bots , https://support.claude.com/en/articles/8896518 , https://docs.perplexity.ai/guides/bots . robots.txt allows every crawler, AI training crawlers included (owner's choice).
- Bing guidelines: TODO(verify) in a browser. The page did not load fully when read. https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a
- BlogPosting markup is on every blog post (headline, description, image, dates, author). VideoObject markup is on every video page (the videos are files on this site, with captions and a transcript). TODO(verify) the current video requirements, and whether Google indexes self-hosted videos, before relying on it. FAQPage markup is not added: Google documents that FAQ rich results are no longer shown, so the questions stay as visible text (read 2 December 2026).
