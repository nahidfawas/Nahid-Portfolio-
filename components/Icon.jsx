// Small inline icons inherit the surrounding text colour.
const paths = {
  arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
  external: <><path d="M13 5h6v6"/><path d="m19 5-9 9"/><path d="M19 13v6H5V5h6"/></>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 17v4h16v-4"/></>,
  code: <><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-13-4 16"/></>,
  github: <path d="M9 19c-4 1-4-2-6-2m12 5v-4a4 4 0 0 0-1-3c4-.5 7-2 7-7a5 5 0 0 0-1.5-3.5A5 5 0 0 0 19.5 1S18 1 15 3a12 12 0 0 0-6 0C6 1 4.5 1 4.5 1a5 5 0 0 0 0 3.5A5 5 0 0 0 3 8c0 5 3 6.5 7 7a4 4 0 0 0-1 3v4"/>,
  linkedin: <><path d="M5 9v11M5 4v.2M10 20V9m0 5c0-7 9-7 9 0v6"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  menu: <><path d="M3 7h18M3 12h18M3 17h18"/></>,
  close: <><path d="m5 5 14 14M19 5 5 19"/></>,
};
export default function Icon({ name, size = 20 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
