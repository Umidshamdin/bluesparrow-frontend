export const formatPrice = (price, lang = 'az') =>
  `${new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'az-AZ', {
    maximumFractionDigits: 2
  }).format(Number(price || 0))} ₼`;

export const artworkPath = item =>
  `/artworks/${item.id}`;

export const firstPhoto = item =>
  item?.imageUrls?.[0] || '';

export function errText(error, t) {
  if (error?.status === 0 || error?.message === 'network')
    return t('network');

  if (error?.status === 429)
    return 'Too many requests (429).';

  if (error?.status === 409)
    return t('duplicate');

  if (error?.status === 401)
    return t('authExpired');

  if (error?.status === 403)
    return t('notApproved');

  if (/invalid verification code|expired|attempts|invalid otp/i.test(error?.message || ''))
    return t('invalidCode');

  return error?.message || t('responseError');
}

export const artworkStatusClass = status =>
  `state-pill state-${String(status || '').toLowerCase()}`;

export const statusLabel = (status, t) => ({
  Pending: t('pending'),
  Approved: t('approved'),
  Rejected: t('rejected'),
  Hidden: t('remove'),
  Sold: t('sold'),
  Unverified: t('unverified')
})[status] || status || '';