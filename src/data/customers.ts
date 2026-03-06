import type { Customer } from '../types';

export const CUSTOMERS: Customer[] = [
  {
    name: 'Apple',
    lat: 37.32,
    lng: -122.03,
    revenuePercent: 25,
    color: '#06b6d4',
  },
  {
    name: 'NVIDIA',
    lat: 37.37,
    lng: -121.95,
    revenuePercent: 11,
    color: '#10b981',
  },
  {
    name: 'AMD',
    lat: 37.39,
    lng: -121.98,
    revenuePercent: 7,
    color: '#f43f5e',
  },
  {
    name: 'Qualcomm',
    lat: 32.72,
    lng: -117.16,
    revenuePercent: 6,
    color: '#f97316',
  },
  {
    name: 'Broadcom',
    lat: 37.39,
    lng: -121.89,
    revenuePercent: 5,
    color: '#8b5cf6',
  },
  {
    name: 'MediaTek',
    lat: 24.8,
    lng: 120.97,
    revenuePercent: 5,
    color: '#eab308',
  },
  {
    name: 'Intel',
    lat: 45.53,
    lng: -122.94,
    revenuePercent: 1,
    color: '#3b82f6',
  },
];

// Origin point for flow lines (center of Taiwan)
export const TAIWAN_CENTER = { lat: 23.7, lng: 121.0 };
