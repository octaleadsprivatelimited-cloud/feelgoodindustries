<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9"
  exclude-result-prefixes="s">

  <xsl:output method="html" encoding="UTF-8" indent="yes" doctype-system="about:legacy-compat"/>

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <meta name="robots" content="noindex"/>
        <title>Sitemap | Feel Good Industries</title>
        <link rel="icon" href="/favicon.svg?v=5" type="image/svg+xml" sizes="any"/>
        <link rel="apple-touch-icon" href="/favicon.svg?v=5"/>
        <style>
          body { font-family: system-ui, sans-serif; margin: 2rem; max-width: 48rem; color: #17294a; }
          h1 { font-size: 1.25rem; margin-bottom: 1rem; }
          ul { list-style: none; padding: 0; }
          li { margin: 0.35rem 0; }
          a { color: hsl(25 95% 40%); text-decoration: none; }
          a:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <h1>Feel Good Industries — XML sitemap</h1>
        <ul>
          <xsl:for-each select="s:urlset/s:url">
            <li>
              <xsl:variable name="after-host" select="substring-after(s:loc, 'feelgoodindustries.in')"/>
              <xsl:variable name="href">
                <xsl:choose>
                  <xsl:when test="$after-host = ''">/</xsl:when>
                  <xsl:otherwise>
                    <xsl:value-of select="$after-host"/>
                  </xsl:otherwise>
                </xsl:choose>
              </xsl:variable>
              <a href="{$href}">
                <xsl:value-of select="s:loc"/>
              </a>
            </li>
          </xsl:for-each>
        </ul>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
