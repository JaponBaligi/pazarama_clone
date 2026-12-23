const photoByCategory: Record<string, string> = {
  elektronik: 'urun-elektronik.jpg',
  moda: 'urun-moda.jpg',
  'ev-yasam': 'urun-ev.jpg',
  supermarket: 'urun-market.jpg',
  kozmetik: 'urun-kozmetik.jpg',
  spor: 'urun-spor.jpg',
  'anne-bebek': 'urun-bebek.jpg',
  kitap: 'urun-kitap.jpg',
  ayakkabi: 'urun-ayakkabi.jpg',
  petshop: 'urun-pet.jpg',
  otomotiv: 'urun-oto.jpg',
  oyuncak: 'urun-oyuncak.jpg',
  'cep-telefonu': 'urun-elektronik.jpg',
  'oyun-konsol': 'urun-oyuncak.jpg',
}

export function catalogPhoto(url: string, productId?: string) {
  if (productId && /^p\d{3}$/.test(productId)) {
    return `/images/photos/products/${productId}.jpg`
  }
  if (!url.includes('/images/products/')) return url
  const file = url.split('/').pop() || ''
  const key = file.replace(/-alt\.svg$/i, '').replace(/\.svg$/i, '')
  const photo = photoByCategory[key]
  return photo ? `/images/photos/${photo}` : url
}
