export const collectionPages = {
  moda: { title: 'Moda', collection: 'moda', filtersOpen: true },
  elektronik: { title: 'Elektronik', collection: 'elektronik', filtersOpen: true },
  supermarket: { title: 'Süpermarket', collection: 'supermarket', filtersOpen: true },
  'ev-yasam': { title: 'Ev Yaşam', collection: 'ev-yasam', filtersOpen: true },
}

export function getCollectionPage(slug) {
  return (
    collectionPages[slug] || {
      title: slug,
      collection: slug,
      filtersOpen: false,
    }
  )
}
