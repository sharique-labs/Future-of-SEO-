import React from 'react';

export enum SlideType {
  TITLE = 'TITLE',
  SECTION_HEADER = 'SECTION_HEADER',
  CONTENT_SPLIT = 'CONTENT_SPLIT',
  CONTENT_FULL = 'CONTENT_FULL',
  VISUAL_FOCUS = 'VISUAL_FOCUS',
  QUOTE = 'QUOTE',
}

export interface SlideData {
  id: string;
  type: SlideType;
  act: string;
  title: string;
  subtitle?: string;
  content?: React.ReactNode;
  note?: string; // Speaker notes or extra context
}