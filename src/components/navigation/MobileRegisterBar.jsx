import { useTrackedLinks } from '@/hooks/useTrackedLinks';

export default function MobileRegisterBar() {
  const { authUrl } = useTrackedLinks();

  return (
    <div className="mobile-register-bar">
      <a className="mobile-register-btn" href={authUrl}>
        Попробовать
      </a>
    </div>
  );
}
