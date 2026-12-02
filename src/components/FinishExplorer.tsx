import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../types';

interface FinishExplorerProps {
  onNavigate: (route: PageRoute) => void;
}

interface DoorProfile {
  id: string;
  name: string;
  summary: string;
  bestSuited: string;
  handlePairing: string;
  route: PageRoute;
  routeLabel: string;
}

interface FinishSwatch {
  id: string;
  name: string;
  hex: string;
  textDark: boolean;
  toneGroup: string;
  surfaceNote: string;
  pairingIdea: string;
}

const DOOR_PROFILES: DoorProfile[] = [
  {
    id: 'shaker',
    name: 'Slimline & Classic Shaker',
    summary:
      'Framed stile-and-rail doors offering subtle shadow depth that transitions smoothly between classic family kitchens and contemporary tall larders.',
    bestSuited: 'U-shaped kitchens, pantry dressers, and traditional islands',
    handlePairing: 'Matte black bar pulls, cup handles, or brushed brass knobs',
    route: '/kitchens',
    routeLabel: 'See Shaker Kitchens',
  },
  {
    id: 'matte-slab',
    name: 'Handleless & Matte Slab',
    summary:
      'Clean, uninterrupted flat planes built flush from floor to ceiling, ideal for calm minimalist bedrooms, alcove wardrobes, and modern kitchens.',
    bestSuited: 'Over-bed bridging walls, loft eaves, and sleek fitted robes',
    handlePairing: 'Push-to-open latches, J-rails, or slim recessed vertical pulls',
    route: '/wardrobes',
    routeLabel: 'See Matte Wardrobes',
  },
  {
    id: 'high-gloss',
    name: 'Reflective High-Gloss',
    summary:
      'Light-bouncing mirror-sheen surfaces engineered to brighten narrow galley kitchens and reflect natural garden daylight.',
    bestSuited: 'Compact galleys, island kitchens, and dark-countertop contrasts',
    handlePairing: 'Brushed steel bar handles or discreet chrome channels',
    route: '/kitchens',
    routeLabel: 'See High-Gloss Kitchens',
  },
  {
    id: 'fluted-timber',
    name: 'Fluted Timber & Architectural Slat',
    summary:
      'Vertical ribbed timber veneers adding warm texture, acoustic softness, and architectural focus to living room media walls and islands.',
    bestSuited: 'Fireplace media walls, kitchen island ends, and feature shelving',
    handlePairing: 'Flush concealed hinges paired with matte push-to-open lower bays',
    route: '/media-walls',
    routeLabel: 'See Fluted Media Walls',
  },
];

const FINISH_SWATCHES: FinishSwatch[] = [
  {
    id: 'cashmere',
    name: 'Warm Cashmere',
    hex: '#D6CDC2',
    textDark: true,
    toneGroup: 'Warm Neutral',
    surfaceNote: 'Soft low-sheen matte finish that stays calm in bright daylight.',
    pairingIdea: 'Pair with veined light stone countertops and oak flooring.',
  },
  {
    id: 'european-oak',
    name: 'Natural European Oak',
    hex: '#C4A279',
    textDark: true,
    toneGroup: 'Natural Timber',
    surfaceNote: 'Straight-grain warm wood aesthetic used for pantries, slats, and shelving.',
    pairingIdea: 'Pair with honed limestone counters or chalk-white surrounds.',
  },
  {
    id: 'slate-blue',
    name: 'Matte Slate Blue',
    hex: '#4A6174',
    textDark: false,
    toneGroup: 'Muted Coastal',
    surfaceNote: 'Composed mineral blue tone bringing grounded contrast without harsh glare.',
    pairingIdea: 'Pair with white marble-veined tops and brushed metal pulls.',
  },
  {
    id: 'dove-grey',
    name: 'Dove Grey',
    hex: '#9EA3A6',
    textDark: true,
    toneGroup: 'Balanced Stone',
    surfaceNote: 'Versatile mid-tone suitable across glazed dressers and peninsula layouts.',
    pairingIdea: 'Pair with glazed wall doors and pewter or black bar hardware.',
  },
  {
    id: 'chalk-ivory',
    name: 'Chalk & Warm Ivory',
    hex: '#EDEAE2',
    textDark: true,
    toneGroup: 'Bright Airy',
    surfaceNote: 'Bright warm white engineered for open library walls and shaker cupboards.',
    pairingIdea: 'Pair with warm shelf LEDs and butcher-block timber worktops.',
  },
  {
    id: 'graphite',
    name: 'Matte Graphite & Charcoal',
    hex: '#3E4145',
    textDark: false,
    toneGroup: 'Architectural Dark',
    surfaceNote: 'Deep architectural tone suited to mirrored sliding robes and slatted bays.',
    pairingIdea: 'Pair with full-height central mirror panels or light herringbone floors.',
  },
];

export const FinishExplorer: React.FC<FinishExplorerProps> = ({ onNavigate }) => {
  const [selectedProfileId, setSelectedProfileId] = useState<string>(DOOR_PROFILES[0].id);
  const [selectedSwatchId, setSelectedSwatchId] = useState<string>(FINISH_SWATCHES[0].id);

  const profile =
    DOOR_PROFILES.find((item) => item.id === selectedProfileId) ?? DOOR_PROFILES[0];
  const swatch =
    FINISH_SWATCHES.find((item) => item.id === selectedSwatchId) ?? FINISH_SWATCHES[0];

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="bg-white border border-[#E5DFD7] rounded-2xl p-6 sm:p-10 lg:p-12 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
              Interactive Material Guide
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
              Compare door profiles and finish tones before your consultation.
            </h2>
          </div>
          <p className="text-sm text-[#57534E] max-w-md leading-relaxed">
            Combine architectural door shapes with calm neutral, timber, or mineral tones to narrow down the mood for your kitchen, bedroom, wardrobe, or media wall.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Selector Controls */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Door Profile */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#1C1917]">
                01 · Choose a Door Construction
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DOOR_PROFILES.map((item) => {
                  const active = item.id === profile.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedProfileId(item.id)}
                      aria-pressed={active}
                      className={`text-left p-4 rounded-xl border transition-colors min-h-[56px] ${
                        active
                          ? 'bg-[#F3EFEA] border-[#9A5B13] text-[#1C1917]'
                          : 'bg-[#FAF8F5] border-[#E5DFD7] text-[#57534E] hover:text-[#1C1917] hover:bg-[#F3EFEA]/60'
                      }`}
                    >
                      <span className="block text-sm font-semibold text-[#1C1917]">
                        {item.name}
                      </span>
                      <span className="block text-xs text-[#57534E] mt-1">
                        {item.bestSuited}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Finish Swatch */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#1C1917]">
                02 · Select a Colour or Timber Tone
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {FINISH_SWATCHES.map((item) => {
                  const active = item.id === swatch.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedSwatchId(item.id)}
                      aria-pressed={active}
                      className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-colors min-h-[52px] ${
                        active
                          ? 'bg-[#F3EFEA] border-[#9A5B13]'
                          : 'bg-[#FAF8F5] border-[#E5DFD7] hover:bg-[#F3EFEA]/60'
                      }`}
                    >
                      <span
                        className="w-7 h-7 rounded-md border border-black/15 shrink-0"
                        style={{ backgroundColor: item.hex }}
                        aria-hidden="true"
                      />
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-[#1C1917] truncate">
                          {item.name}
                        </span>
                        <span className="block text-[11px] text-[#57534E] truncate">
                          {item.toneGroup}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Material Combination Card */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#FAF8F5] border border-[#E5DFD7] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-5">
              {/* Architectural Swatch Visual Representation */}
              <div
                className="h-32 rounded-xl border border-black/10 p-5 flex flex-col justify-between transition-colors duration-200"
                style={{ backgroundColor: swatch.hex }}
              >
                <span
                  className={`text-xs font-medium ${
                    swatch.textDark ? 'text-[#1C1917]/80' : 'text-white/85'
                  }`}
                >
                  {swatch.toneGroup} · {profile.name}
                </span>
                <p
                  className={`font-display text-2xl font-semibold ${
                    swatch.textDark ? 'text-[#1C1917]' : 'text-white'
                  }`}
                >
                  {swatch.name}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
                  {profile.name} in {swatch.name}
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">{profile.summary}</p>
              </div>

              <dl className="space-y-3 pt-3 border-t border-[#E5DFD7] text-xs sm:text-sm">
                <div>
                  <dt className="text-xs text-[#57534E]">Surface Characteristic</dt>
                  <dd className="font-medium text-[#1C1917] mt-0.5">{swatch.surfaceNote}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#57534E]">Recommended Counter & Lighting Pairing</dt>
                  <dd className="font-medium text-[#1C1917] mt-0.5">{swatch.pairingIdea}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#57534E]">Typical Hardware Match</dt>
                  <dd className="font-medium text-[#1C1917] mt-0.5">{profile.handlePairing}</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={profile.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(profile.route);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1C1917] hover:bg-[#332E2A] text-white text-sm font-semibold rounded-lg transition-colors min-h-[42px]"
              >
                <span>{profile.routeLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center justify-center px-4 py-2.5 bg-white hover:bg-[#F3EFEA] text-[#1C1917] border border-[#E5DFD7] text-sm font-medium rounded-lg transition-colors min-h-[42px]"
              >
                Request Samples
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
