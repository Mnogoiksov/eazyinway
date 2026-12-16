"""Offline adaptation of EazyInWay's AI news response normalization."""
import json

def parse_news_response(raw: str) -> tuple[str, str, str | None, str, list[str]]:
    data = json.loads(raw)
    content = data["choices"][0]["message"]["content"]
    out = json.loads(content)
    title = str(out.get("title") or "").strip()
    summary = str(out.get("summary") or "").strip()
    opinion = str(out.get("expert_opinion") or "").strip()
    image_tag = "".join(c for c in str(out.get("image_search_tag") or "") if c.isalpha()).lower()
    raw_tags = out.get("seo_tags")
    tags = []
    if isinstance(raw_tags, list):
        for value in raw_tags:
            tag = str(value).strip().lower()[:60]
            if tag:
                tags.append(tag)
    if not title or not summary or not image_tag:
        raise ValueError("Incomplete news draft")
    return title, summary, opinion or None, image_tag, tags[:5]
