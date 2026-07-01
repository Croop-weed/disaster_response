// src/types.ts

export type FieldType = 'text' | 'textarea' | 'option';

export interface FormField {
  id: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  options?: string[]; // Required if type is 'option'
  required?: boolean;
}

export interface FormStep {
  id: number;
  title: string;
  description: string;
  fields: FormField[];
}

export interface FormDataState {
  [key: string]: string;
}