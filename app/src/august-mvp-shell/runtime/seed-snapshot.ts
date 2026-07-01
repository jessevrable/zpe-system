import { activeCompetitionSeed } from "../leaderboard/seed";
import { mvpSetupSeedData } from "../mvp-setup/seed";
import { createSyntheticSeedRuntimeAdapter } from "./storage-adapters";

export const augustMvpSyntheticRuntimeSeed = {
  activeCompetition: activeCompetitionSeed,
  setupData: mvpSetupSeedData,
} as const;

export const augustMvpSyntheticRuntimeAdapter =
  createSyntheticSeedRuntimeAdapter(augustMvpSyntheticRuntimeSeed);
