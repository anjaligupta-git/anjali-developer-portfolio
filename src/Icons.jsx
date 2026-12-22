import React from 'react'

const paths = {
  code: <><path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 3l-4 18" /></>,
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/></>,
  spark: <><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/><path d="m20 2 .7 2.3L23 5l-2.3.7L20 8l-.7-2.3L17 5l2.3-.7Z"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h4m-4 3h7"/></>,
  leaf: <><path d="M20 3c-9 0-16 3-16 11a6 6 0 0 0 6 6c8 0 10-9 10-17ZM3 22c3-7 7-11 13-14"/></>,
  cap: <><path d="m2 9 10-5 10 5-10 5L2 9Zm4 3v5c4 3 8 3 12 0v-5m4-3v7"/></>,
  arrow: <><path d="M5 12h14m-6-6 6 6-6 6"/></>,
  external: <><path d="M13 5h6v6m0-6-9 9"/><path d="M19 14v5H5V5h5"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></>,
  target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
  menu: <><path d="M3 7h18M3 12h18M3 17h18"/></>,
  close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  github: <path d="M9 19c-4 1.3-4-2-6-2.5m12 5v-3.3c0-1 .1-1.5-.5-2.2 3.3-.4 6.7-1.6 6.7-7.2A5.6 5.6 0 0 0 19.7 5c.2-.5.7-2.1-.2-4-1.6 0-3.2 1.1-3.7 1.5a13 13 0 0 0-6.8 0C8.5 2.1 6.9 1 5.3 1c-.9 1.9-.4 3.5-.2 4A5.6 5.6 0 0 0 3.6 8.8c0 5.6 3.4 6.8 6.7 7.2-.4.4-.7 1-.8 1.7v3.8" />,
}

export function Icon({ name, size = 20, className = '' }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round"
    strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

