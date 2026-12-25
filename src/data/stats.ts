/** A figure of the owner's career. It reads as `value` and `unit` together: "16 years". */
export interface Stat {
  label: string;
  value: string;
  unit: string;
  detail: string;
}

/** The figures that the home page shows, in order. */
export const careerStats: Stat[] = [
  {
    label: 'Software',
    value: '20+',
    unit: 'years',
    detail: 'Since 2005, from Java to native mobile',
  },
  {
    label: 'iOS',
    value: '16',
    unit: 'years',
    detail: 'From Objective-C in 2010 to SwiftUI',
  },
  {
    label: 'App Store',
    value: '4.8/5',
    unit: 'rating',
    detail: 'The smart-home apps where Modes shipped',
  },
  {
    label: 'GitHub',
    value: '5',
    unit: 'public projects',
    detail: 'bstack · taintlint · weave · craft · QuantumDungeonTools',
  },
];
