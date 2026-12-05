// Automatiske kontroller mot REDAKSJONELL-SJEKKLISTE.md (brukes av generate-news.mjs).
// ---------- Sjekkliste: automatiske kontroller ----------
const BANNED = /\b(momsfri\w*|avgiftsfri\w*|garantert\w*|enn noensinne|best i klassen|blant de beste|markedets beste|rekordår\w*)\b/i;
export function looksLikeFrontOrSection(url) {
    try {
        const u = new URL(url);
        const segs = u.pathname.split('/').filter(Boolean);
        if (segs.length === 0) return true;
        if (segs.length === 1 && segs[0].length < 25 && !/\d/.test(segs[0]) && !segs[0].includes('-')) return true;
        return /\/(tag|tags|tema|kategori|category|section|seksjon)\//i.test(u.pathname);
    } catch { return true; }
}
export function autoCheck(a) {
    const problems = [];
    const text = [a.title, a.ingress, ...a.sections.flatMap(s => [s.heading, ...s.paragraphs])].join(' ');
    const words = text.split(/\s+/).length;
    const hosts = new Set((a.sources || []).map(s => { try { return new URL(s.url).hostname.replace(/^www\./, ''); } catch { return ''; } }).filter(Boolean));
    if (hosts.size < 2) problems.push('Punkt 3: Saken har færre enn to uavhengige kilder (ulike nettsteder).');
    for (const s of a.sources || []) if (looksLikeFrontOrSection(s.url)) problems.push(`Punkt 3: Kilden ser ut som en forside eller seksjonsside: ${s.url}`);
    const m = text.match(BANNED);
    if (m) problems.push(`Punkt 6: Bastant eller misvisende ordlyd: «${m[0]}».`);
    if (words < 300) problems.push(`For kort sak (${words} ord) – trolig for lite eget innhold.`);
    return problems;
}

