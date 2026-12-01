"use client";

import type { ComponentType } from "react";
import dynamic from "next/dynamic";
import type { SlideDeck, SlideItem } from "@/data/slidesTypes";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";

export type ChimeType = "correct" | "click" | "fanfare" | "pop" | "wrong";
export type StageChimeType = "correct" | "click" | "fanfare";

export interface StandardVisualStageProps {
  slideId: number;
  playChime: (type: StageChimeType) => void;
  handleSpeak: (text: string) => void;
  isFullTheater?: boolean;
}

interface GenericStageProps extends StandardVisualStageProps {
  currentSlide: SlideItem;
  deck: SlideDeck;
  onOpenWorksheet: () => void;
}

interface ColoringCanvasProps {
  playChime: (type: StageChimeType) => void;
}

function VisualStageFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="w-full h-full min-h-[360px] rounded-3xl bg-slate-900 border border-slate-800 p-6 flex flex-col items-center justify-center gap-3 text-center shadow-sm"
    >
      <span
        aria-hidden="true"
        className="w-8 h-8 rounded-full border-2 border-emerald-400/30 border-t-emerald-400 animate-spin"
      />
      <p className="text-xs sm:text-sm font-semibold text-slate-200">
        ইন্টারেক্টিভ ভিজ্যুয়াল স্টেজ লোড হচ্ছে...
      </p>
    </div>
  );
}

function ColoringCanvasFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="w-full min-h-[280px] rounded-2xl bg-slate-50 border border-slate-200 p-6 flex items-center justify-center gap-2.5 text-slate-600 text-xs sm:text-sm font-semibold"
    >
      <span
        aria-hidden="true"
        className="w-5 h-5 rounded-full border-2 border-emerald-600/30 border-t-emerald-600 animate-spin"
      />
      <span>রঙের ক্যানভাস প্রস্তুত হচ্ছে...</span>
    </div>
  );
}

export const DynamicActivityColoringCanvas = dynamic<ColoringCanvasProps>(
  () => import("../ActivityAColoringCanvas"),
  { loading: () => <ColoringCanvasFallback /> }
);

const DynamicGenericLessonVisualStage = dynamic<GenericStageProps>(
  () => import("../GenericLessonVisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicBanglaSahityaVisualStage = dynamic<DomainVisualStageProps>(
  () => import("./BanglaSahityaVisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicMathManipulativeVisualStage = dynamic<DomainVisualStageProps>(
  () => import("./MathManipulativeVisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicScienceLabVisualStage = dynamic<DomainVisualStageProps>(
  () => import("./ScienceLabVisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const SaveWaterStage = dynamic<StandardVisualStageProps>(
  () => import("../SaveWaterVisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DECK_VISUAL_STAGE_REGISTRY: Record<string, ComponentType<StandardVisualStageProps>> = {
  "handwashing-steps": dynamic<StandardVisualStageProps>(() => import("../HandwashingVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "inclusive-rani": dynamic<StandardVisualStageProps>(() => import("../InclusiveEducationVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "save-water": SaveWaterStage,
  "uses-of-water": SaveWaterStage,
  "hill-festival": dynamic<StandardVisualStageProps>(() => import("../HillFestivalVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "mitas-day": dynamic<StandardVisualStageProps>(() => import("../MitasDayVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "sagar-family": dynamic<StandardVisualStageProps>(() => import("../SagarFamilyVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "sagar-week": dynamic<StandardVisualStageProps>(() => import("../SagarsWeekVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "stationery-shop": dynamic<StandardVisualStageProps>(() => import("../StationeryShopVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "traffic-safety": dynamic<StandardVisualStageProps>(() => import("../TrafficSafetyVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "raju-firefighter-c4": dynamic<StandardVisualStageProps>(() => import("../RajuFirefighterVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "sreemangal-tea": dynamic<StandardVisualStageProps>(() => import("../SreemangalTeaVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "reshma-worker": dynamic<StandardVisualStageProps>(() => import("../ReshmaGarmentsWorkerVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "lion-and-mouse": dynamic<StandardVisualStageProps>(() => import("../LionAndMouseVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "clever-crow": dynamic<StandardVisualStageProps>(() => import("../CleverCrowVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "sima-jessica": dynamic<StandardVisualStageProps>(() => import("../SimaJessicaVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "saikats-family": dynamic<StandardVisualStageProps>(() => import("../SaikatsFamilyVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "food-pyramid": dynamic<StandardVisualStageProps>(() => import("../FoodPyramidVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "doctors-advice": dynamic<StandardVisualStageProps>(() => import("../DoctorsAdviceVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "maria-life-is-beautiful": dynamic<StandardVisualStageProps>(
    () =>
      import("../MariaLifeIsBeautifulVisualStage").then(
        (m) => m.MariaLifeIsBeautifulVisualStage
      ),
    { loading: () => <VisualStageFallback /> }
  ),
  "liberation-war-museum": dynamic<StandardVisualStageProps>(
    () =>
      import("../LiberationWarMuseumVisualStage").then(
        (m) => m.LiberationWarMuseumVisualStage
      ),
    { loading: () => <VisualStageFallback /> }
  ),
  "hare-and-tortoise": dynamic<StandardVisualStageProps>(
    () =>
      import("../HareAndTortoiseVisualStage").then(
        (m) => m.HareAndTortoiseVisualStage
      ),
    { loading: () => <VisualStageFallback /> }
  ),
  "saint-martins-island": dynamic<StandardVisualStageProps>(
    () =>
      import("../SaintMartinsIslandVisualStage").then(
        (m) => m.SaintMartinsIslandVisualStage
      ),
    { loading: () => <VisualStageFallback /> }
  ),
  "kishoreganj-district": dynamic<StandardVisualStageProps>(
    () =>
      import("../KishoreganjDistrictVisualStage").then(
        (m) => m.KishoreganjDistrictVisualStage
      ),
    { loading: () => <VisualStageFallback /> }
  ),
  "raju-occupations-c5": dynamic<StandardVisualStageProps>(() => import("../RajuOccupationsC5VisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "introducing-jerin": dynamic<StandardVisualStageProps>(() => import("../IntroducingJerinVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "sabiha-family": dynamic<StandardVisualStageProps>(() => import("../SabihasFamilyVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "sunil-rahat-friends": dynamic<StandardVisualStageProps>(() => import("../SunilRahatFriendshipVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "school-library-card": dynamic<StandardVisualStageProps>(() => import("../SchoolLibraryCardVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "breakfast-routine": dynamic<StandardVisualStageProps>(() => import("../FazleAnitaBreakfastVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "calendar-months": dynamic<StandardVisualStageProps>(() => import("../CalendarMonthsVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "porshi-school": dynamic<StandardVisualStageProps>(() => import("../PorshisSchoolVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "osman-village": dynamic<StandardVisualStageProps>(() => import("../OsmansVillageLifeVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "oyshi-city-life": dynamic<StandardVisualStageProps>(() => import("../OyshisCityLifeVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "nusair-habits": dynamic<StandardVisualStageProps>(() => import("../NusairCleanlinessVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "water-pollution": dynamic<StandardVisualStageProps>(() => import("../WaterPollutionVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "making-a-paper-kite": dynamic<StandardVisualStageProps>(() => import("../KiteCraftingVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
  "ant-and-grasshopper": dynamic<StandardVisualStageProps>(() => import("../StoryVisualStage"), {
    loading: () => <VisualStageFallback />,
  }),
};

export interface SlideVisualStageHostProps {
  deckId: string;
  activeDeck: SlideDeck;
  currentSlide: SlideItem;
  isFullTheater: boolean;
  playChime: (type: ChimeType) => void;
  handleSpeak: (text: string, forceAccent?: "bd" | "intl") => void;
  onOpenWorksheet: () => void;
}

export default function SlideVisualStageHost({
  deckId,
  activeDeck,
  currentSlide,
  isFullTheater,
  playChime,
  handleSpeak,
  onOpenWorksheet,
}: SlideVisualStageHostProps) {
  const SpecificStage = DECK_VISUAL_STAGE_REGISTRY[deckId];

  if (SpecificStage) {
    return (
      <SpecificStage
        slideId={currentSlide.id}
        playChime={playChime}
        handleSpeak={handleSpeak}
        isFullTheater={isFullTheater}
      />
    );
  }

  if (activeDeck.category === "bangla") {
    return (
      <DynamicBanglaSahityaVisualStage
        deckId={deckId}
        slideId={currentSlide.id}
        currentSlide={currentSlide}
        deck={activeDeck}
        playChime={playChime}
        handleSpeak={handleSpeak}
        isFullTheater={isFullTheater}
      />
    );
  }

  if (activeDeck.category === "math") {
    return (
      <DynamicMathManipulativeVisualStage
        deckId={deckId}
        slideId={currentSlide.id}
        currentSlide={currentSlide}
        deck={activeDeck}
        playChime={playChime}
        handleSpeak={handleSpeak}
        isFullTheater={isFullTheater}
      />
    );
  }

  if (activeDeck.category === "science") {
    return (
      <DynamicScienceLabVisualStage
        deckId={deckId}
        slideId={currentSlide.id}
        currentSlide={currentSlide}
        deck={activeDeck}
        playChime={playChime}
        handleSpeak={handleSpeak}
        isFullTheater={isFullTheater}
      />
    );
  }

  return (
    <DynamicGenericLessonVisualStage
      slideId={currentSlide.id}
      currentSlide={currentSlide}
      deck={activeDeck}
      playChime={playChime}
      handleSpeak={handleSpeak}
      isFullTheater={isFullTheater}
      onOpenWorksheet={onOpenWorksheet}
    />
  );
}
