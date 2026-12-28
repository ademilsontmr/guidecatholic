import type { LiturgicalFeastGuide } from "./liturgicalFeastGuides";
import ashWednesdayPrayerCatholicGuide from "./yearlyGuides/ash-wednesday-prayer-catholic-guide";
import presentationOfTheLordPrayerCatholicGuide from "./yearlyGuides/presentation-of-the-lord-prayer-catholic-guide";
import shroveTuesdayCatholicPrayerGuide from "./yearlyGuides/shrove-tuesday-catholic-prayer-guide";
import stBlaiseBlessingPrayerCatholicGuide from "./yearlyGuides/st-blaise-blessing-prayer-catholic-guide";
import stValentinePrayerCatholicGuide from "./yearlyGuides/st-valentine-prayer-catholic-guide";
import chairOfStPeterPrayerCatholicGuide from "./yearlyGuides/chair-of-st-peter-prayer-catholic-guide";
import lentPreparationPrayerGuide from "./yearlyGuides/lent-preparation-prayer-guide";
import catholicPrayersLentPreparationGuide from "./yearlyGuides/catholic-prayers-lent-preparation-guide";
import fortyDaysLentPrayersReflectionsGuide from "./yearlyGuides/forty-days-lent-prayers-reflections-guide";
import lentRepentanceExaminationConscienceGuide from "./yearlyGuides/lent-repentance-examination-conscience-guide";
import catholicFastingPrayerLentGuide from "./yearlyGuides/catholic-fasting-prayer-lent-guide";


export const CBO_COMPANION_FEBRUARY_LENT: LiturgicalFeastGuide[] = [
  presentationOfTheLordPrayerCatholicGuide,
  stBlaiseBlessingPrayerCatholicGuide,
  stValentinePrayerCatholicGuide,
  chairOfStPeterPrayerCatholicGuide,
  shroveTuesdayCatholicPrayerGuide,
  lentPreparationPrayerGuide,
  catholicPrayersLentPreparationGuide,
  ashWednesdayPrayerCatholicGuide,
  fortyDaysLentPrayersReflectionsGuide,
  lentRepentanceExaminationConscienceGuide,
  catholicFastingPrayerLentGuide,
];

export function cboCompanionFebruaryLentBySlug(slug: string): LiturgicalFeastGuide | undefined {
  return CBO_COMPANION_FEBRUARY_LENT.find((guide) => guide.slug === slug);
}
