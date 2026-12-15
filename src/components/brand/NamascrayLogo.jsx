import Image from 'next/image';
import blackLogo from '@/public/Namas\'Cray_Final Black-01.png';
import whiteLogo from '@/public/Namas\'Cray_Final Logo_White.png';

export default function NamascrayLogo({ compact = false, tone = 'white', priority = false }) {
  const logo = tone === 'black' ? blackLogo : whiteLogo;

  return (
    <span className={`namascray-logo${compact ? ' namascray-logo--compact' : ''}`}>
      <Image
        className="namascray-logo__image"
        src={logo}
        alt="Namascray Experience"
        width={3000}
        height={3000}
        priority={priority}
      />
    </span>
  );
}
