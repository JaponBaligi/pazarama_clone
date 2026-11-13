import { Router } from 'express'
import { query } from '../db/pool.js'

const router = Router()

function humanizeSlug(slug) {
  return String(slug || '')
    .split('-')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

router.get('/:slug', async (req, res) => {
  try {
    const { rows } = await query(
      'SELECT slug, title, body, section FROM cms_pages WHERE slug = $1',
      [req.params.slug]
    )
    if (!rows[0]) {
      return res.json({
        slug: req.params.slug,
        title: humanizeSlug(req.params.slug),
        body: 'Bu sayfa yakında güncellenecektir.',
        section: 'genel',
      })
    }
    res.json(rows[0])
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sunucu hatası.' })
  }
})

export default router
