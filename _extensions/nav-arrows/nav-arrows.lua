function Meta(meta)
  quarto.doc.add_html_dependency({
    name = "nav-arrows",
    version = "0.0.1",
    scripts = {
      { path = "nav-arrows.js" }
    }
  })
  return meta
end
