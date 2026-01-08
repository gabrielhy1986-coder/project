export interface Question {
  id: string;
  type: 'text' | 'radio' | 'checkbox';
  label: string;
  required: boolean;
  order: number;
  options?: string[]; 
}