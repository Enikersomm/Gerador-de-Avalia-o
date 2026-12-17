import type { Question } from '../types';
import { STARTER_GROUP_1 } from './starters/group1';
import { STARTER_GROUP_2 } from './starters/group2';
import { STARTER_GROUP_3 } from './starters/group3';
import { STARTER_GROUP_4 } from './starters/group4';

export const STARTER_QUESTIONS: Question[] = [
  ...STARTER_GROUP_1,
  ...STARTER_GROUP_2,
  ...STARTER_GROUP_3,
  ...STARTER_GROUP_4,
];
