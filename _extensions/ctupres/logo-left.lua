-- Adds a logo (top left) when the header contains `logo-left: path/to/image`.
-- The DCR logo (top right) comes from the template and is always shown.
function Meta(meta)
  local value = meta["logo-left"]
  if not value or value == true then return end

  local path = pandoc.utils.stringify(value)
  local mime, data = pandoc.mediabag.fetch(path)
  assert(mime and data, "logo-left: cannot read " .. path)

  -- Only needed for very wide logos (CSS units).
  local width = meta["logo-left-width"]
    and pandoc.utils.stringify(meta["logo-left-width"]) or "25vh"

  -- Position and height match the visible part of the DCR logo: 2vh from the
  -- top (plus the margin Reveal gives every image, including the DCR logo),
  -- 10px + 2vh from the side, 6vh high. Width-limited logos are centred on it.
  local css = [[<style>
.reveal::after {
  content: ""; position: fixed; top: calc(var(--r-block-margin, 12px) + 2vh); left: calc(10px + 2vh); height: 6vh; width: %s;
  background: var(--logo-left) no-repeat left center / contain;
  z-index: 20; pointer-events: none;
}
</style>]]

  -- logo-left.js crops the whitespace off the image and sets --logo-left
  local f = assert(io.open(quarto.utils.resolve_path("logo-left.js"), "r"))
  local js = f:read("a")
  f:close()
  local script = '<script data-logo="data:' .. mime .. ';base64,' ..
    quarto.base64.encode(data) .. '">\n' .. js .. '</script>'

  quarto.doc.include_text("in-header", css:format(width) .. "\n" .. script)
end
