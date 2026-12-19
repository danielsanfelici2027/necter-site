import { EleventyHtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(EleventyHtmlBasePlugin);
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });

  // Datas no formato do idioma
  eleventyConfig.addFilter("data", (value, lang = "pt") => {
    const d = new Date(value);
    return d.toLocaleDateString(lang === "en" ? "en-GB" : "pt-BR", {
      day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
    });
  });

  // Escolhe o texto no idioma da página: {pt: "...", en: "..."} ou string simples
  eleventyConfig.addFilter("t", (value, lang = "pt") => {
    if (value && typeof value === "object") return value[lang] ?? value.pt;
    return value;
  });

  eleventyConfig.addFilter("porAno", (items) => {
    const grupos = {};
    for (const it of items) (grupos[it.ano] ??= []).push(it);
    return Object.keys(grupos).sort((a, b) => b - a).map((ano) => ({ ano, itens: grupos[ano] }));
  });

  // Primeiro encontro do grupo a partir da data de geração do site
  eleventyConfig.addFilter("proximoEncontro", (semestres) => {
    const hoje = new Date().toISOString().slice(0, 10);
    const todos = semestres.flatMap((s) => s.encontros).sort((a, b) => a.data.localeCompare(b.data));
    return todos.find((e) => e.data >= hoje) || null;
  });

  eleventyConfig.addFilter("temTipo", (itens, tipo) => (itens || []).some((i) => i.tipo === tipo));

  eleventyConfig.addFilter("proximosEventos", (itens, futuros) =>
    (itens || []).filter((e) => !!e.proximo === futuros)
      .sort((a, b) => futuros ? a.ordem.localeCompare(b.ordem) : b.ordem.localeCompare(a.ordem)));

  eleventyConfig.addFilter("limite", (arr, n) => (arr || []).slice(0, n));

  for (const lang of ["pt", "en"]) {
    eleventyConfig.addCollection(`blog_${lang}`, (api) =>
      api.getFilteredByGlob(`src/${lang}/blog/*.md`).sort((a, b) => b.date - a.date));
    eleventyConfig.addCollection(`noticias_${lang}`, (api) =>
      api.getFilteredByGlob(`src/${lang}/${lang === "pt" ? "noticias" : "news"}/*.md`).sort((a, b) => b.date - a.date));
  }

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}
