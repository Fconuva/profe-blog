module.exports = function(eleventyConfig) {
  // Static assets
  eleventyConfig.addPassthroughCopy("css");
  eleventyConfig.addPassthroughCopy("js");
  eleventyConfig.addPassthroughCopy("imagenes");
  eleventyConfig.addPassthroughCopy("audio");
  eleventyConfig.addPassthroughCopy("_redirects");
  eleventyConfig.addPassthroughCopy("site.webmanifest");
  eleventyConfig.addPassthroughCopy("sw-home.js");
  eleventyConfig.addPassthroughCopy("offline.html");

  // App pages (standalone HTML - not processed by Eleventy)
  eleventyConfig.addPassthroughCopy({ "cuenta/crear-cuenta.html": "cuenta/crear-cuenta.html" });
  eleventyConfig.addPassthroughCopy({ "cuenta/login.html": "cuenta/login.html" });
  eleventyConfig.addPassthroughCopy("dashboard");
  eleventyConfig.addPassthroughCopy("admin");
  eleventyConfig.addPassthroughCopy("estudiantes");
  eleventyConfig.addPassthroughCopy("lecturas");
  eleventyConfig.addPassthroughCopy("nm4");
  eleventyConfig.addPassthroughCopy("publicaciones");
  eleventyConfig.addPassthroughCopy("trivia");
  // wow/: guía BiS de WoW Forever (página estática + precios.json que actualiza .github/workflows/wow-precios.yml).
  eleventyConfig.addPassthroughCopy("wow");
  eleventyConfig.addPassthroughCopy("testimonios");

  // Ignore old/irrelevant files
  eleventyConfig.ignores.add("_site");
  eleventyConfig.ignores.add("node_modules");
  eleventyConfig.ignores.add("api/**");
  eleventyConfig.ignores.add("HEAD/**");
  eleventyConfig.ignores.add("_backup_old_site/**");
  eleventyConfig.ignores.add("*.py");
  eleventyConfig.ignores.add("*.ps1");
  eleventyConfig.ignores.add("*.md");
  // evaluaciones/: páginas .njk procesadas (dossiers de estudio ECEP). Imágenes via /imagenes (passthrough).
  eleventyConfig.ignores.add("comprar/**");
  eleventyConfig.ignores.add("privado/**");
  eleventyConfig.ignores.add("Temporales/**");
  eleventyConfig.ignores.add("netlify/**");
  eleventyConfig.ignores.add("blog/**");
  eleventyConfig.ignores.add("contacto/**");
  eleventyConfig.ignores.add("portafolio/**");
  eleventyConfig.ignores.add("rosco/**");
  eleventyConfig.ignores.add("ruleta/**");
  eleventyConfig.ignores.add("simulador/**");
  eleventyConfig.ignores.add("generador-cv/**");
  eleventyConfig.ignores.add("tesis/**");
  eleventyConfig.ignores.add("bingo/**");
  eleventyConfig.ignores.add("sindicato/**");
  eleventyConfig.ignores.add("galeria/**");
  eleventyConfig.ignores.add("tips-carrera-docente/**");
  eleventyConfig.ignores.add("informacion-evaluacion/**");
  eleventyConfig.ignores.add("formulario-contexto/**");
  eleventyConfig.ignores.add("deploy/**");
  eleventyConfig.ignores.add("success/**");
  eleventyConfig.ignores.add("public/**");
  eleventyConfig.ignores.add("Manuales/**");

  // Ignore standalone HTML files at root
  eleventyConfig.ignores.add("contacto.html");
  eleventyConfig.ignores.add("BINGO.html");
  eleventyConfig.ignores.add("index.html");
  eleventyConfig.ignores.add("crear-usuario-jpoblete.html");
  eleventyConfig.ignores.add("afiche-instagram-dossieres.html");
  eleventyConfig.ignores.add("clasificador-imagenes-ep2023.html");

  // Date filter
  eleventyConfig.addFilter("fecha", (dateObj) => {
    return new Date(dateObj).toLocaleDateString('es-CL', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  });

  return {
    dir: {
      input: ".",
      includes: "_includes",
      data: "_data",
      output: "_site"
    },
    templateFormats: ["njk"],
    htmlTemplateEngine: "njk"
  };
};
