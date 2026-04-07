export type FilterType = 'all' | 'active' | 'completed';

export interface Note {
  id: string;
  title: string;
  completed: boolean;
}
