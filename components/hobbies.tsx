'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Section } from './section'

const photos = [
  {
    file: 'headphones',
    alt: 'Ore with headphones around his neck under the streetlights',
    caption: 'A random night downtown.',
  },
  {
    file: 'rooftop',
    alt: 'Ore mid-trick on a skateboard on a rooftop parking deck',
    caption: 'Skating on the parking deck.',
  },
  {
    file: 'trail',
    alt: 'A handheld camcorder framing the wooded trail ahead',
    caption: 'Hiking at Amicalola Falls.',
  },
  {
    file: 'clock',
    alt: 'Ore in an olive jacket and wide-leg jeans beneath a street clock',
    caption: 'This was the perfect backdrop for my outfit.',
  },
  {
    file: 'boulder',
    alt: 'Ore crouched on a sunlit boulder surrounded by tall trees',
    caption: 'A stop along the trail.',
  },
  {
    file: 'coast',
    alt: 'A painted green fishing boat on the sand beside the water',
    caption: 'A fishing boat in the Republic of Benin, where my grandmother is from.',
  },
  {
    file: 'cat',
    alt: 'Ore and a black cat looking at each other',
    caption: 'Me with my cat, Sage.',
  },
]

export function Hobbies() {
  const [index, setIndex] = useState(0)
  const photo = photos[index]
  const step = (delta: number) => setIndex(i => (i + delta + photos.length) % photos.length)

  return (
    <Section id="hobbies" index="05" label="Photos" title="Outside of work">
      <div className="grid items-center gap-x-8 gap-y-5 sm:grid-cols-[1fr_1.1fr] sm:grid-rows-[1fr_auto] lg:gap-x-10">
        <img
          src={`/off-clock/${photo.file}.webp`}
          alt={photo.alt}
          loading="lazy"
          className="aspect-[3/4] w-full object-cover sm:row-span-2"
        />
        <div className="min-w-0">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <span className="eyebrow numeric">Photo {index + 1} / {photos.length}</span>
            <div className="flex text-primary">
              <button type="button" className="grid size-11 place-items-center hover:bg-accent" aria-label="Previous photo" onClick={() => step(-1)}>
                <ArrowLeft size={20} aria-hidden />
              </button>
              <button type="button" className="grid size-11 place-items-center hover:bg-accent" aria-label="Next photo" onClick={() => step(1)}>
                <ArrowRight size={20} aria-hidden />
              </button>
            </div>
          </div>
          <div aria-live="polite" aria-atomic="true" className="mt-5">
            <p className="font-display text-2xl leading-snug">{photo.caption}</p>
          </div>
        </div>
        <div role="group" aria-label="Choose a photo" className="row-start-2 grid grid-cols-7 gap-1.5 sm:col-start-2 sm:gap-2">
          {photos.map((item, i) => (
            <button
              type="button"
              key={item.file}
              aria-label={`Photo ${i + 1} of ${photos.length}: ${item.alt}`}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
              className="border-b-2 border-transparent pb-1.5 aria-pressed:border-primary"
            >
              <img src={`/off-clock/${item.file}.webp`} alt="" loading="lazy" className="aspect-[3/4] w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </Section>
  )
}
