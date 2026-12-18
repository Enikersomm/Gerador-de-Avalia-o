import type { Question } from '../types';
import { STARTER_GROUP_1 } from './starters/group1';
import { STARTER_GROUP_2 } from './starters/group2';
import { STARTER_GROUP_3 } from './starters/group3';
import { STARTER_GROUP_4 } from './starters/group4';
import { STARTER_EXTRA_BATCH_1 } from './starters/extraBatch1';

export const STARTER_QUESTIONS: Question[] = [
  ...STARTER_GROUP_1,
  ...STARTER_GROUP_2,
  ...STARTER_GROUP_3,
  ...STARTER_GROUP_4,
  ...STARTER_EXTRA_BATCH_1,
];
