/**
 * Blog aggregator. Each article lives in its own module under ./posts and is
 * collected here. Pages import from "@/data/blog".
 */
import type { BlogPost } from "@/data/blog/types";

import { post as bestCoolingSystems } from "@/data/blog/posts/best-cooling-systems-europe-2026-guide";
import { post as portableVsSplit } from "@/data/blog/posts/portable-vs-split-air-conditioner-europe";
import { post as commercialRefrigeration } from "@/data/blog/posts/commercial-refrigeration-guide-europe";
import { post as restaurantsHotels } from "@/data/blog/posts/cooling-solutions-restaurants-hotels-europe";
import { post as supermarketWarehouse } from "@/data/blog/posts/supermarket-warehouse-cold-chain-europe";
import { post as energyEfficientHvac } from "@/data/blog/posts/energy-efficient-cooling-hvac-europe";
import { post as installationMaintenance } from "@/data/blog/posts/air-conditioning-installation-maintenance-europe";
import { post as wineCoolersIceMakers } from "@/data/blog/posts/wine-coolers-ice-makers-buyer-guide-europe";
import { post as euEnergyLabel } from "@/data/blog/posts/eu-energy-label-air-conditioners-explained";
import { post as apartmentSizing } from "@/data/blog/posts/air-conditioner-size-european-apartment";
import { post as heatPumpWinter } from "@/data/blog/posts/air-source-heat-pump-winter-heating-costs-europe";
import { post as runningCosts } from "@/data/blog/posts/air-conditioner-running-costs-europe";
import { post as portasplitExplained } from "@/data/blog/posts/midea-portasplit-explained";
import { post as quietNoiseGuide } from "@/data/blog/posts/quiet-air-conditioner-noise-levels-guide-europe";
import { post as r32VsR290 } from "@/data/blog/posts/r32-vs-r290-refrigerant-guide-europe";
import { post as multiSplitGuide } from "@/data/blog/posts/multi-split-air-conditioner-guide-europe";
import { post as dehumidifierVsDryMode } from "@/data/blog/posts/dehumidifier-vs-air-conditioner-dry-mode-europe";
import { post as atticTopFloor } from "@/data/blog/posts/air-conditioner-for-attic-loft-top-floor-europe";
import { post as portasplitVsPortableCosts } from "@/data/blog/posts/midea-portasplit-vs-portable-air-conditioner-running-costs-noise-europe";
import { post as rentalNoDrilling } from "@/data/blog/posts/best-air-conditioner-rental-apartment-no-drilling-europe";
import { post as portableRunningCosts } from "@/data/blog/posts/portable-air-conditioner-running-costs-europe";
import { post as portasplitSizeGuide } from "@/data/blog/posts/midea-portasplit-8000-vs-12000-btu-which-size-europe";
import { post as quietBedroomsGuide } from "@/data/blog/posts/best-quiet-air-conditioners-bedrooms-europe";
import { post as daikinPerferaVsComfora } from "@/data/blog/posts/daikin-perfera-vs-comfora-which-split-system-europe";
import { post as heatPumpVsGasBoiler2026 } from "@/data/blog/posts/air-source-heat-pump-running-costs-vs-gas-boiler-europe-2026";
import { post as windowKitGuide } from "@/data/blog/posts/portable-air-conditioner-window-kit-guide-europe";
import { post as multiSplit23Rooms } from "@/data/blog/posts/best-multi-split-air-conditioners-2-3-rooms-europe";
import { post as homeOfficeCooling } from "@/data/blog/posts/air-conditioner-home-office-cooling-europe";
import { post as heatingModeWinter } from "@/data/blog/posts/air-conditioner-heating-mode-winter-europe";
import { post as airToWaterVsAirToAir } from "@/data/blog/posts/air-to-water-vs-air-to-air-heat-pump-europe";
import { post as largeLivingRoom } from "@/data/blog/posts/best-air-conditioner-large-living-room-open-plan-europe";
import { post as inverterVsNonInverter } from "@/data/blog/posts/inverter-vs-non-inverter-air-conditioner-europe";
import { post as conservatorySunroom } from "@/data/blog/posts/best-air-conditioner-conservatory-sunroom-europe";
import { post as heatPumpDefrost } from "@/data/blog/posts/heat-pump-defrost-cycle-outdoor-unit-icing-europe";
import { post as studioApartment } from "@/data/blog/posts/best-air-conditioner-studio-apartment-europe";
import { post as idealTemperatureSetting } from "@/data/blog/posts/ideal-air-conditioner-temperature-setting-europe";
import { post as heatPumpVsFanHeater } from "@/data/blog/posts/heat-pump-vs-electric-fan-heater-running-costs-europe";
import { post as ductedVsWallMounted } from "@/data/blog/posts/ducted-vs-wall-mounted-split-air-conditioner-europe";
import { post as airConditionerLifespan } from "@/data/blog/posts/how-long-does-air-conditioner-last-replace-europe";
import { post as remoteSymbolsGuide } from "@/data/blog/posts/air-conditioner-remote-symbols-modes-explained-europe";
import { post as leakingWaterGuide } from "@/data/blog/posts/air-conditioner-leaking-water-indoors-causes-fixes-europe";
import { post as cleaningGuide } from "@/data/blog/posts/how-to-clean-air-conditioner-filters-coils-europe";
import { post as notHeatingWinterGuide } from "@/data/blog/posts/air-conditioner-not-heating-winter-causes-fixes-europe";
import { post as btuToKwGuide } from "@/data/blog/posts/btu-to-kw-air-conditioner-size-conversion-chart-europe";
import { post as mustySmellGuide } from "@/data/blog/posts/air-conditioner-smells-musty-bad-odour-causes-fixes-europe";
import { post as freezingUpGuide } from "@/data/blog/posts/air-conditioner-freezing-up-ice-on-coils-causes-fixes-europe";
import { post as blowingWarmAirGuide } from "@/data/blog/posts/air-conditioner-blowing-warm-air-causes-fixes-europe";
import { post as noiseGuide } from "@/data/blog/posts/air-conditioner-making-noise-rattling-buzzing-clicking-europe";
import { post as shortCyclingGuide } from "@/data/blog/posts/air-conditioner-short-cycling-turning-on-and-off-europe";
import { post as fanNotSpinningGuide } from "@/data/blog/posts/air-conditioner-fan-not-spinning-causes-fixes-europe";
import { post as trippingBreakerGuide } from "@/data/blog/posts/air-conditioner-tripping-circuit-breaker-causes-fixes-europe";
import { post as errorCodesGuide } from "@/data/blog/posts/air-conditioner-error-codes-flashing-lights-europe";
import { post as winterCoverGuide } from "@/data/blog/posts/should-you-cover-air-conditioner-outdoor-unit-winter-europe";

export type { BlogPost, BlogSection, BlogSubsection, BlogFaq, BlogLink } from "@/data/blog/types";

export const blogPosts: BlogPost[] = [
  bestCoolingSystems,
  portableVsSplit,
  commercialRefrigeration,
  restaurantsHotels,
  supermarketWarehouse,
  energyEfficientHvac,
  installationMaintenance,
  wineCoolersIceMakers,
  euEnergyLabel,
  apartmentSizing,
  heatPumpWinter,
  runningCosts,
  portasplitExplained,
  quietNoiseGuide,
  r32VsR290,
  multiSplitGuide,
  dehumidifierVsDryMode,
  atticTopFloor,
  portasplitVsPortableCosts,
  rentalNoDrilling,
  portableRunningCosts,
  portasplitSizeGuide,
  quietBedroomsGuide,
  daikinPerferaVsComfora,
  heatPumpVsGasBoiler2026,
  windowKitGuide,
  multiSplit23Rooms,
  homeOfficeCooling,
  heatingModeWinter,
  airToWaterVsAirToAir,
  largeLivingRoom,
  inverterVsNonInverter,
  conservatorySunroom,
  heatPumpDefrost,
  idealTemperatureSetting,
  studioApartment,
  heatPumpVsFanHeater,
  ductedVsWallMounted,
  airConditionerLifespan,
  remoteSymbolsGuide,
  leakingWaterGuide,
  cleaningGuide,
  notHeatingWinterGuide,
  btuToKwGuide,
  mustySmellGuide,
  freezingUpGuide,
  blowingWarmAirGuide,
  noiseGuide,
  shortCyclingGuide,
  fanNotSpinningGuide,
  trippingBreakerGuide,
  errorCodesGuide,
  winterCoverGuide,
];

/** All posts, newest first. */
export function getAllPosts(): BlogPost[] {
  return [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
