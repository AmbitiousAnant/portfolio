import type {
  KaggleCategory,
  KaggleCompetition,
  KaggleProfileMeta,
} from '@/types/portfolio';

export const KAGGLE_PROFILE: KaggleProfileMeta = {
  handle: 'anantthakkur',
  profileUrl: 'https://www.kaggle.com/anantthakkur',
  bestPublicLb: '0.80248 (Aura EMG V48)',
  bestPrivateLb: '0.67330 Official · 0.70421 V50',
  bestOfficialStanding: 'Rank #187 · 31 Submissions',
  specialties: [
    'Signal Processing',
    'Time-Series & Multi-Modal DL',
    'Adversarial Validation',
    'Ensembling & Nested CV',
  ],
};

export const KAGGLE_COMPETITION_CATEGORIES: ReadonlyArray<'All' | KaggleCategory> = [
  'All',
  'Time-Series / Biosignals',
  'Tabular',
  'Computer Vision',
  'NLP',
];

/**
 * Competitive ML Catalog.
 * To publish a draft entry:
 * 1) Replace the placeholder fields below.
 * 2) Set `isTemplate: false` (or remove the `isTemplate` flag).
 * Total Competitions Attended in the Summary Bar updates automatically.
 */
export const KAGGLE_COMPETITIONS: KaggleCompetition[] = [
  {
    id: 'aura-emg-challenge',
    featured: true,
    isTemplate: false,
    title: 'VR Calibration-Free EMG Challenge (Aura Challenge / PiEEG)',
    year: '2026',
    category: 'Time-Series / Biosignals',
    rank: '#187 Official | 0.70421 Private (V50)',
    publicScore: '0.80248',
    privateScore: '0.67330 (0.70421 V50)',
    cvScore: '0.7046 (Nested 5-Fold Group-CV)',
    submissionsCount: '31',
    keyTechnique:
      'Adversarial Validation + 6th-order Super-Gaussian WideStop (43–67 / 93–127 Hz) + p60 Gain',
    summary:
      'Cross-subject 6-gesture classification from 8-ch EMG + 6-axis IMU. Solved severe test-hardware mains-hum shift via Adversarial Validation and a custom WideStop (43–67 / 93–127 Hz) band-stop filter, driving a +0.0568 Public LB and +0.0529 Private LB jump.',
    stack: [
      'PyTorch',
      'LightGBM',
      'CatBoost',
      '2D STFT CNN',
      'BiGRU',
      'Adversarial Validation',
      'Sinkhorn OT',
    ],
    githubUrl: 'https://github.com/AmbitiousAnant/aura-emg-challenge',
    kaggleUrl: 'https://www.kaggle.com/anantthakkur',
    caseStudy: {
      domain: 'Biosignal Processing (8-Ch EMG + 6-Axis IMU), Cross-Subject Generalization',
      executiveSummary:
        'Classified 6 hand gestures (rest, fist, open, point, pinch, thumb-up) from 8-channel forearm surface EMG (ch1..ch8) and 6-axis IMU (ax..gz) recordings across completely unseen human subjects without per-user calibration. Controlled A/B signal forensics diagnosed test-hardware 50/60 Hz mains interference, rejected high-CV/high-shift traps, and aligned Nested 5-Fold Stratified Group-CV (0.7046) within 0.0004 of unseen Private LB (0.70421).',
      metricsBadges: [
        {
          label: 'Official Rank',
          value: '#187',
          sublabel: '0.67330 Private LB · 0.80248 Public LB · 31 Submissions',
          tone: 'cyan',
        },
        {
          label: 'Post-Deadline CV Winner',
          value: '0.70421',
          sublabel: 'Matched 0.7046 Nested 5-Fold Group-CV within 0.0004',
          tone: 'violet',
        },
        {
          label: 'Signal Fix Impact',
          value: '+0.0568 Pub / +0.0529 Priv',
          sublabel: '+0.05679 Public / +0.05291 Private via 100% Pure WideStop filter',
          tone: 'ice',
        },
      ],
      pillars: [
        {
          step: '01',
          title: 'Adversarial Forensics',
          summary:
            'Diagnosed a +0.57 log-power 50/60 Hz mains-hum spectral wall across STFT bins b9..b11 (54.5% test passband energy vs 22.6% train) on unseen test hardware and caught two silent shift traps (Welch Coherence Adv AUC = 0.9187 and GeomMean IMU drift).',
          highlightMetric: 'Adv AUC 0.9187 Trap Isolated',
        },
        {
          step: '02',
          title: 'Physics-Aware Signal Fix',
          summary:
            'Engineered a 6th-order super-Gaussian WideStop band-stop filter (43–67 Hz & 93–127 Hz) + 60th-percentile (p60) gain calibration before feature extraction, flattening core 18–52 Hz muscle-band shift to 0.00 and cutting 2D STFT Adv AUC from 0.8428 to 0.8159.',
          highlightMetric: 'Muscle-Band Shift Flattened to 0.00',
        },
        {
          step: '03',
          title: '7-Model Multi-Modal Stack',
          summary:
            'Combined Multi-Resolution 2D Spectrogram CNNs (DualResSpec2DNet, HumFreeSpec2DNet, DeltaSpecCRNN2D), 1D Sequence Nets (AuraHybridNetV1 CNN-Transformer, InceptionBiGRUNetV3), and Session-Aligned GBDTs (LightGBM, CatBoost) with Sinkhorn-Knopp optimal transport.',
          highlightMetric: '65% Group-CV / 35% 28-Subj Refit',
        },
      ],
      filterEquation:
        'G(f) = (1 - exp(-0.5 * ((f - 55.0) / 11.5)^6)) * (1 - exp(-0.5 * ((f - 110.0) / 14.0)^6))',
      filterComparison: [
        {
          mode: 'Narrow Notch (bw = 2.2 Hz)',
          advAuc: '0.8428',
          muscleBandShift: '-0.22 to +0.37',
          mainsWall: '+0.57 (b10, ~58 Hz)',
          isWinner: false,
        },
        {
          mode: 'WideStop (43–67 & 93–127 Hz)',
          advAuc: '0.8159',
          muscleBandShift: '0.00 to -0.06',
          mainsWall: '+0.13 (b10, ~58 Hz)',
          isWinner: true,
        },
      ],
      rejectedTraps: [
        {
          featureOrMethod: 'Welch Spectral Coherence (56 features)',
          verdict: 'REJECTED',
          localGain: '+0.0748 train CV F1',
          shiftEvidence: 'Adv AUC = 0.9187 (0.9108 after Z-scoring)',
          whyItFailed:
            'Common-mode test hardware interference inverted coherence polarity (17–41 Hz dropped 0.488 -> 0.431; 64–87 Hz jumped 0.416 -> 0.474), skewing point vs thumb-up predictions.',
        },
        {
          featureOrMethod: 'Geometric Mean (GeomMean) Session Gain',
          verdict: 'REJECTED',
          localGain: 'Stable on EMG channels only',
          shiftEvidence: 'IMU ratio drifted 0.8589 (train) -> 0.9932 (test); 1.080 on test_5',
          whyItFailed:
            'Shrank test IMU waveforms by 15–25%. Locking strictly to 60th-percentile (p60) session RMS gain restored cross-subject stability.',
        },
      ],
      modelStack: [
        {
          family: 'Multi-Resolution 2D Spectrogram Models',
          models: [
            {
              name: 'DualResSpec2DNet',
              code: 'dual_ws',
              detail:
                'Parallel Sharp-Time (win=16) + Fine-Frequency (win=64) 2D CNN with Squeeze-and-Excitation (SE) blocks fused with a tabular MLP.',
              score: '0.6679 OOF F1 · 0.8907 NLL',
            },
            {
              name: 'HumFreeSpec2DNet',
              code: 'spec_ws',
              detail: '14-channel STFT (win=32) 2D SE-CNN fused with tabular MLP.',
              score: '0.6634 OOF F1 · 0.8984 NLL',
            },
            {
              name: 'DeltaSpecCRNN2D',
              code: 'crnn_ws',
              detail:
                '30-channel STFT (log-power + temporal deltas + spatial-frequency ratios) with frequency-only pooling into 2-layer BiGRU + Attention.',
              score: '0.6631 OOF F1',
            },
          ],
        },
        {
          family: '1D Waveform & Multi-Scale Sequence Models',
          models: [
            {
              name: 'AuraHybridNetV1',
              code: 'v1_ws',
              detail:
                'Multi-kernel 1D CNN (k = 3, 7, 15) + 2-layer Transformer Encoder + Attention Pooling.',
              score: '0.6434 OOF F1',
            },
            {
              name: 'InceptionBiGRUNetV3',
              code: 'v3_ws',
              detail:
                'Multi-scale Inception 1D waveblocks (k = 1, 5, 11, 23) + bidirectional GRU.',
              score: '0.6306 OOF F1',
            },
          ],
        },
        {
          family: 'Session-Aligned Gradient Boosted Trees',
          models: [
            {
              name: 'LightGBM & CatBoost',
              code: 'lgb_ws / cat_ws',
              detail:
                'p60-calibrated RMS/MAV/WL/TKEO, log-covariance Riemannian tangent features, band-power ratios (12–30, 30–43, 68–92 Hz), and per-session median/IQR Z-scores + percentile ranks.',
            },
          ],
        },
      ],
      postProcessing:
        'Conservative per-session Sinkhorn-Knopp optimal transport (rest_prior = 0.25, power <= 0.45, zero class_mult overfitting), multi-seed averaging, snapshot ensembling (epochs 34–36), TTA, and 65% Group-CV / 35% Full-28-Subject Refit tuned inside nested folds.',
      progression: [
        {
          version: 'V37',
          label: 'Narrow Notch 1D + GBDT',
          pipeline: '100% Narrow Notch, 1D + GBDT (p60)',
          cvScore: '0.6815',
          publicLb: '0.74489',
        },
        {
          version: 'V41',
          label: 'Narrow Notch Baseline',
          pipeline: '100% Narrow Notch, + Spec32 (p60)',
          cvScore: '0.6927',
          publicLb: '0.74569',
        },
        {
          version: 'V47',
          label: 'Dual-Notch 50/50',
          pipeline: '50% WideStop + 50% Narrow (p60)',
          cvScore: '0.7096',
          publicLb: '0.79128',
          privateLb: '0.65130',
        },
        {
          version: 'V48',
          label: 'Pure WideStop 5-Model (Official #187)',
          pipeline: '100% Pure WideStop (5-Model, p60)',
          cvScore: '0.7033',
          publicLb: '0.80248',
          privateLb: '0.67330',
          highlight: true,
          note: 'Official Ranking Blend',
        },
        {
          version: 'V50',
          label: 'Pure WideStop 7-Model (Post-Deadline)',
          pipeline: '100% Pure WideStop (7-Model, +DualResSpec)',
          cvScore: '0.7046',
          publicLb: '0.79449',
          privateLb: '0.70421',
          highlight: true,
          note: 'Strict Nested-CV Winner (within 0.0004)',
        },
      ],
      takeaways: [
        'Always run Adversarial Validation on new feature blocks: +0.0748 local CV gain from Welch Coherence hid an Adv AUC = 0.9187 hardware polarity flip.',
        'Verify normalization across every modality: checking GeomMean/p60 only on EMG missed a 15–25% IMU amplitude collapse.',
        'Trust NLL & Nested Group-CV over small Public LB slices: V50 traded -0.008 on the 34% Public split for -0.0176 OOF NLL and gained +0.03091 on the unseen 66% Private split.',
      ],
    },
  },
  // TODO: Replace with your competition details (set isTemplate: false when populated)
  {
    id: 'competition-2-tabular',
    featured: false,
    isTemplate: true,
    title: '[Add Past Kaggle Competition Name #2]',
    year: '2025',
    category: 'Tabular',
    rank: 'Top X% / Rank #XXX',
    publicScore: '0.XXXX',
    privateScore: '0.XXXX',
    keyTechnique:
      'Multi-fold OOF feature interactions, target encoding, and GBDT stacking (Template Slot).',
    summary:
      '1-2 sentence summary of the problem, your feature engineering breakthrough, and validation strategy.',
    stack: ['LightGBM', 'XGBoost', 'Optuna', 'Feature Engineering'],
    githubUrl: '',
    kaggleUrl: 'https://www.kaggle.com/anantthakkur',
  },
  // TODO: Replace with your competition details (set isTemplate: false when populated)
  {
    id: 'competition-3-vision',
    featured: false,
    isTemplate: true,
    title: '[Add Past Kaggle Competition Name #3]',
    year: '2025',
    category: 'Computer Vision',
    rank: 'Top X% / Rank #XXX',
    publicScore: '0.XXXX',
    privateScore: '0.XXXX',
    keyTechnique:
      'Backbone scaling, domain-specific augmentations, and TTA fold blending (Template Slot).',
    summary:
      '1-2 sentence summary of the architecture, augmentation pipeline, and ensembling approach.',
    stack: ['PyTorch', 'timm', 'Albumentations', 'Mixed Precision'],
    githubUrl: '',
    kaggleUrl: 'https://www.kaggle.com/anantthakkur',
  },
  // TODO: Replace with your competition details (set isTemplate: false when populated)
  {
    id: 'competition-4-nlp',
    featured: false,
    isTemplate: true,
    title: '[Add Past Kaggle Competition Name #4]',
    year: '2025',
    category: 'NLP',
    rank: 'Top X% / Rank #XXX',
    publicScore: '0.XXXX',
    privateScore: '0.XXXX',
    keyTechnique:
      'Pretrained encoder fine-tuning, multi-sample dropout, and post-processing thresholds (Template Slot).',
    summary:
      '1-2 sentence summary of the transformer modeling approach, validation split, and threshold tuning.',
    stack: ['Transformers', 'PyTorch', 'DeBERTa / Encoder', 'Stratified CV'],
    githubUrl: '',
    kaggleUrl: 'https://www.kaggle.com/anantthakkur',
  },
];
