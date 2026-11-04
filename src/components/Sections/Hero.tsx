import {ChevronDownIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import Image from 'next/image';
import {FC, memo, useEffect, useRef, useState} from 'react';

import {heroData, SectionId} from '../../data/data';
import Section from '../Layout/Section';
import Socials from '../Socials';

const CROSSFADE_MS = 900;

const Hero: FC = memo(() => {
  const {imageSrc, videoSrcs, name, description, actions} = heroData;
  const [activeSlot, setActiveSlot] = useState<0 | 1>(0);
  const slotRefs = [useRef<HTMLVideoElement>(null), useRef<HTMLVideoElement>(null)];
  const nextClipRef = useRef(0);
  const hasVideos = !!videoSrcs && videoSrcs.length > 0;

  // Two <video> elements are always mounted and swap opacity to crossfade;
  // the hidden slot is always pre-loaded with the next clip before it's needed,
  // so switching clips never unmounts/remounts a <video> (which was causing a
  // hard cut and briefly exposing the poster image underneath).
  //
  // Slot 0 gets the first clip's src directly in the server-rendered HTML, so the browser starts
  // downloading it while the page is still loading, instead of waiting for JavaScript to start.
  // Until it can play, the poster image (the first clip's first frame) shows through.
  useEffect(() => {
    if (!videoSrcs || videoSrcs.length === 0) {
      return;
    }

    const current = slotRefs[0].current;
    const upcoming = slotRefs[1].current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Videos are also hidden via CSS (motion-reduce:hidden); stop the download/playback too.
      current?.pause();
      current?.removeAttribute('src');
      current?.load();
      return;
    }

    current?.play().catch(() => {});
    // `autoPlay` is only for the very first clip. Turn it off now, or this slot would start playing each
    // later clip as soon as it's preloaded in the background, so that clip would be nearly over when it fades in.
    if (current) {
      current.autoplay = false;
    }
    if (upcoming && videoSrcs.length > 1) {
      upcoming.src = videoSrcs[1];
      upcoming.load();
    }
    nextClipRef.current = videoSrcs.length > 1 ? 2 % videoSrcs.length : 0;
    setActiveSlot(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoSrcs]);

  const handleEnded = (slot: 0 | 1) => () => {
    if (!videoSrcs || videoSrcs.length <= 1 || slot !== activeSlot) {
      return;
    }

    const other: 0 | 1 = slot === 0 ? 1 : 0;
    const outgoing = slotRefs[slot].current;
    const incoming = slotRefs[other].current;

    incoming?.play().catch(() => {});
    setActiveSlot(other);
    outgoing?.pause();

    // Only swap the now-hidden slot's src to preload the next clip once the
    // crossfade has fully finished — doing it immediately reused the outgoing
    // element mid-fade, so its content changed (to the *next* clip) while it
    // was still partially visible, making the wrong clip bleed into the
    // transition itself.
    window.setTimeout(() => {
      if (outgoing && videoSrcs) {
        outgoing.src = videoSrcs[nextClipRef.current];
        outgoing.load();
        nextClipRef.current = (nextClipRef.current + 1) % videoSrcs.length;
      }
    }, CROSSFADE_MS);
  };

  // Layout differs by orientation, because the clips are all 16:9:
  // - landscape: the video fills the whole hero (object-cover only trims a little) and the text card floats on top.
  // - portrait (phones, tablets held upright): a full-bleed cover would crop away ~60-75% of each frame, hiding the
  //   robot entirely, so the video sits uncropped in a 16:9 band at the top and the text flows underneath it.
  return (
    <Section noPadding sectionId={SectionId.Hero}>
      <div className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-neutral-900 portrait:pt-16 landscape:items-center landscape:justify-center landscape:py-16">
        <div className="relative w-full portrait:aspect-video landscape:absolute landscape:inset-0">
          <Image
            alt={`${name}-background`}
            className="absolute z-0 h-full w-full object-cover"
            placeholder="blur"
            priority
            src={imageSrc}
          />
          {hasVideos && (
            <>
              <video
                autoPlay
                className={classNames(
                  'absolute z-0 h-full w-full object-cover transition-opacity ease-linear motion-reduce:hidden',
                  activeSlot === 0 ? 'opacity-100' : 'opacity-0',
                )}
                muted
                onEnded={handleEnded(0)}
                playsInline
                preload="auto"
                ref={slotRefs[0]}
                src={videoSrcs[0]}
                style={{transitionDuration: `${CROSSFADE_MS}ms`}}
              />
              <video
                className={classNames(
                  'absolute z-0 h-full w-full object-cover transition-opacity ease-linear motion-reduce:hidden',
                  activeSlot === 1 ? 'opacity-100' : 'opacity-0',
                )}
                muted
                onEnded={handleEnded(1)}
                playsInline
                ref={slotRefs[1]}
                style={{transitionDuration: `${CROSSFADE_MS}ms`}}
              />
            </>
          )}
          {/* Landscape: darken the whole video so the text card on top stays readable.
              Portrait: the text is below the video, so only fade the bottom edge into the page. */}
          <div className="absolute inset-0 z-0 landscape:bg-neutral-900/60 portrait:bg-gradient-to-b portrait:from-transparent portrait:from-70% portrait:to-neutral-900" />
        </div>
        <div className="z-10 w-full max-w-screen-lg px-4 portrait:mx-auto portrait:flex portrait:flex-1 portrait:flex-col portrait:justify-center portrait:pb-6 lg:px-0">
          <div className="flex flex-col items-center gap-y-4 rounded-xl p-5 text-center landscape:bg-gray-800/40 landscape:shadow-lg landscape:backdrop-blur-sm">
            <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">{name}</h1>
            {description}
            <div className="flex gap-x-4 text-neutral-100">
              <Socials />
            </div>
            <div className="flex w-full flex-wrap justify-center gap-3">
              {actions.map(({href, text, primary, Icon}) => (
                <a
                  className={classNames(
                    'flex gap-x-2 rounded-full border-2 bg-none px-4 py-2 text-sm font-medium text-white ring-offset-gray-700/80 hover:bg-gray-700/80 focus:outline-none focus:ring-2 focus:ring-offset-2 sm:text-base',
                    primary ? 'border-orange-500 ring-orange-500' : 'border-white ring-white',
                  )}
                  href={href}
                  key={text}>
                  {text}
                  {Icon && <Icon className="h-5 w-5 text-white sm:h-6 sm:w-6" />}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center portrait:hidden">
          <a
            className="rounded-full bg-white p-1 ring-white ring-offset-2 ring-offset-gray-700/80 focus:outline-none focus:ring-2 sm:p-2"
            href={`/#${SectionId.Featured}`}>
            <ChevronDownIcon className="h-5 w-5 bg-transparent sm:h-6 sm:w-6" />
          </a>
        </div>
      </div>
    </Section>
  );
});

Hero.displayName = 'Hero';
export default Hero;
