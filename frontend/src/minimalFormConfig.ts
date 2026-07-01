import type { FormStep } from './type';

export const DISASTER_TYPES = [
  'earthquake',
  'extreme heat',
  'flood',
  'hurricane',
  'landslide',
  'storm surge',
  'tornado',
  'volcanic eruption',
  'wildfire',
];

export const formSteps: FormStep[] = [
  {
    id: 1,
    title: 'Disaster Response Input',
    description: 'Enter the event profile for prediction.',
    fields: [
      {
        id: 'disaster_type',
        label: 'Disaster Type',
        type: 'option',
        options: DISASTER_TYPES,
        required: true,
      },
      {
        id: 'country',
        label: 'Country',
        type: 'text',
        placeholder: 'e.g., India',
        required: true,
      },
      {
        id: 'severity_index',
        label: 'Severity Index',
        type: 'text',
        placeholder: 'e.g., 7.5',
        required: true,
      },
      {
        id: 'casualties',
        label: 'Casualties',
        type: 'text',
        placeholder: 'e.g., 120',
        required: true,
      },
      {
        id: 'economic_loss_usd',
        label: 'Economic Loss (USD)',
        type: 'text',
        placeholder: 'e.g., 500000',
        required: true,
      },
      {
        id: 'aid_amount_usd',
        label: 'Aid Amount (USD)',
        type: 'text',
        placeholder: 'e.g., 120000',
        required: true,
      },
      {
        id: 'response_time_hours',
        label: 'Current Response Time (hours)',
        type: 'text',
        placeholder: 'e.g., 24',
        required: true,
      },
      {
        id: 'recovery_days',
        label: 'Recovery Days',
        type: 'text',
        placeholder: 'e.g., 45',
        required: true,
      },
      {
        id: 'latitude',
        label: 'Latitude',
        type: 'text',
        placeholder: 'e.g., 28.5',
        required: true,
      },
      {
        id: 'longitude',
        label: 'Longitude',
        type: 'text',
        placeholder: 'e.g., 77.2',
        required: true,
      },
    ],
  },
];
