import { useEffect, useState } from 'react';
import { AUTH_URL } from '@utils/constants';
import { buildAuthUrl, getYandexClientId } from '@utils/trackedLinks';

/** AUTH с ?start= и ClientID из Яндекс.Метрики. */
export function useTrackedLinks() {
  const [authUrl, setAuthUrl] = useState(() => buildAuthUrl(AUTH_URL, null));

  useEffect(() => {
    getYandexClientId().then((clientId) => {
      setAuthUrl(buildAuthUrl(AUTH_URL, clientId));
    });
  }, []);

  return { authUrl };
}
