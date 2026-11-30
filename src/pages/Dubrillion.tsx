import { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { dubPid } from '@/lib/dub-pid';

// the sitewide tags shipped in index.html; dropped here so this route's own
// values are the only ones a crawler can find, and put back when we leave
const SITEWIDE_OG = ['og:title', 'og:description', 'og:url'];

const Dubrillion = () => {
  const [pid] = useState(dubPid);
  // the title the previous page had, before this route's Helmet tags land
  const originalTitle = useRef(document.title).current;

  useEffect(() => {
    const sitewide = SITEWIDE_OG.map(
      (property) => document.querySelector(`head meta[property="${property}"]`),
    ).filter((tag): tag is HTMLMetaElement => Boolean(tag));
    sitewide.forEach((tag) => tag.remove());
    return () => {
      sitewide.forEach((tag) => document.head.appendChild(tag));
      document.title = originalTitle;
    };
  }, [originalTitle]);

  return (
    <>
      <Helmet>
        <title>Dubrillion · the daily Dubai climb</title>
        <meta property="og:title" content="Dubrillion · the daily Dubai climb" />
        <meta property="og:description" content="7 prompts. 25 seconds each. Rare answers climb higher." />
        <meta property="og:url" content="https://tiledubai.com/dubrillion" />
      </Helmet>
      <iframe
        src={`https://dubrillion.lovable.app/?pid=${pid}`}
        title="Dubrillion"
        className="fixed inset-0 w-screen h-[100dvh] border-0"
        allow="clipboard-write; web-share; autoplay"
      />
    </>
  );
};

export default Dubrillion;
