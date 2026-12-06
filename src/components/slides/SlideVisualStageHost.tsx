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
  deckId?: string;
  playChime: (type: StageChimeType) => void;
}

function VisualStageFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="w-full h-full min-h-[360px] rounded-3xl vs-storybook-canvas border border-[var(--vs-border)] p-6 flex flex-col items-center justify-center gap-3 text-center shadow-xs"
    >
      <span
        aria-hidden="true"
        className="w-8 h-8 rounded-full border-2 border-[#006A4E]/25 border-t-[#006A4E] animate-spin"
      />
      <p className="text-xs sm:text-sm font-semibold text-slate-700">
        ইন্টারেক্টিভ ভিজ্যুয়াল স্টেজ লোড হচ্ছে...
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

const DynamicClass3Math2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class3Math2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass4Math2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class4Math2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass5Math2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class5Math2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass3Bangla2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class3Bangla2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass4Bangla2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class4Bangla2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass5Bangla2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class5Bangla2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicScienceLabVisualStage = dynamic<DomainVisualStageProps>(
  () => import("./ScienceLabVisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass3Science2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class3Science2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass4Science2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class4Science2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass5Science2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class5Science2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass3Bgs2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class3Bgs2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass4Bgs2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class4Bgs2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass5Bgs2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class5Bgs2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass3Religion2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class3Religion2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass4Religion2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class4Religion2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass5Religion2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class5Religion2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass3English2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class3English2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass4English2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class4English2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass5English2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class5English2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass2Bangla2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class2Bangla2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass2English2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class2English2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass1Bangla2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class1Bangla2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass1English2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class1English2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass1Math2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class1Math2026VisualStage"),
  { loading: () => <VisualStageFallback /> }
);

const DynamicClass2Math2026VisualStage = dynamic<DomainVisualStageProps>(
  () => import("./Class2Math2026VisualStage"),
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

export default function SlideVisualStageHost(props: SlideVisualStageHostProps) {
  return (
    <div
      data-visual-stage="true"
      data-subject={props.activeDeck.category}
      className="w-full h-full min-w-0 flex flex-col"
    >
      <SlideVisualStageInner {...props} />
    </div>
  );
}

function SlideVisualStageInner({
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

  if (deckId.startsWith("c1-u")) {
    return (
      <DynamicClass1English2026VisualStage
        key={deckId}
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

  if (deckId.startsWith("c2-u")) {
    return (
      <DynamicClass2English2026VisualStage
        key={deckId}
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

  if (deckId.startsWith("c4-u")) {
    return (
      <DynamicClass4English2026VisualStage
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

  if (deckId.startsWith("c5-u")) {
    return (
      <DynamicClass5English2026VisualStage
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

  if (deckId.startsWith("c1-bangla-")) {
    return (
      <DynamicClass1Bangla2026VisualStage
        key={deckId}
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

  if (deckId.startsWith("c2-bangla-")) {
    return (
      <DynamicClass2Bangla2026VisualStage
        key={deckId}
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

  if (deckId.startsWith("c3-bangla-")) {
    return (
      <DynamicClass3Bangla2026VisualStage
        key={deckId}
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

  if (deckId.startsWith("c4-bangla-")) {
    return (
      <DynamicClass4Bangla2026VisualStage
        key={deckId}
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

  if (deckId.startsWith("c5-bangla-")) {
    return (
      <DynamicClass5Bangla2026VisualStage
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

  if (deckId.startsWith("c1-math-")) {
    return (
      <DynamicClass1Math2026VisualStage
        key={deckId}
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

  if (deckId.startsWith("c2-math-")) {
    return (
      <DynamicClass2Math2026VisualStage
        key={deckId}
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

  if (deckId.startsWith("c3-math-")) {
    return (
      <DynamicClass3Math2026VisualStage
        key={deckId}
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

  if (deckId.startsWith("c4-math-")) {
    return (
      <DynamicClass4Math2026VisualStage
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

  if (deckId.startsWith("c5-math-")) {
    return (
      <DynamicClass5Math2026VisualStage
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

  if (deckId.startsWith("c3-science-")) {
    return (
      <DynamicClass3Science2026VisualStage
        key={deckId}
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

  if (deckId.startsWith("c4-science-")) {
    return (
      <DynamicClass4Science2026VisualStage
        key={deckId}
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

  if (deckId.startsWith("c5-science-")) {
    return (
      <DynamicClass5Science2026VisualStage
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

  if (deckId.startsWith("c3-bgs-")) {
    return (
      <DynamicClass3Bgs2026VisualStage
        key={deckId}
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

  if (deckId.startsWith("c4-bgs-")) {
    return (
      <DynamicClass4Bgs2026VisualStage
        key={deckId}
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

  if (deckId.startsWith("c5-bgs-")) {
    return (
      <DynamicClass5Bgs2026VisualStage
        key={deckId}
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

  if (
    deckId.startsWith("c3-islamic-") ||
    deckId.startsWith("c3-hindu-") ||
    deckId.startsWith("c3-buddhist-") ||
    deckId.startsWith("c3-christian-")
  ) {
    return (
      <DynamicClass3Religion2026VisualStage
        key={deckId}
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

  if (
    deckId.startsWith("u2l") ||
    deckId.startsWith("u3l") ||
    deckId.startsWith("u4l") ||
    deckId.startsWith("u5l") ||
    deckId.startsWith("u6l") ||
    deckId.startsWith("u7l")
  ) {
    return (
      <DynamicClass3English2026VisualStage
        key={deckId}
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

  if (
    deckId.startsWith("c4-isl-") ||
    deckId.startsWith("c4-hin-") ||
    deckId.startsWith("c4-bud-") ||
    deckId.startsWith("c4-chr-")
  ) {
    return (
      <DynamicClass4Religion2026VisualStage
        key={deckId}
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

  if (
    deckId.startsWith("c5-isl-") ||
    deckId.startsWith("c5-hin-") ||
    deckId.startsWith("c5-bud-") ||
    deckId.startsWith("c5-chr-")
  ) {
    return (
      <DynamicClass5Religion2026VisualStage
        key={deckId}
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
