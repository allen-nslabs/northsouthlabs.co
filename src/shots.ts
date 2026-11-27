/** A looping clip of each project. `frame` picks the surround used on its sheet: a Safari window, a plain 16:9 panel, or an iPad. */
export interface ShotInfo {
  video: string
  poster: string
  frame: 'browser' | 'still' | 'tablet'
  url?: string
  caption: string
  /** Reel cards crop to one shape. Clips that should not be cropped set a backdrop colour and are letterboxed on it. */
  bg?: string
}

export const SHOTS: Record<string, ShotInfo> = {
  'race-analyst': { video: '/shots/race.mp4', poster: '/shots/race.webp', frame: 'browser', url: 'myraceanalyst.app', caption: 'Debrief, predictions, replay and stewards, on sample data' },
  soglio: { video: '/shots/soglio.mp4', poster: '/shots/soglio.webp', frame: 'browser', url: 'soglio.app', caption: 'The public site, top to bottom' },
  borough: { video: '/shots/borough.mp4', poster: '/shots/borough.webp', frame: 'browser', url: 'borough.nslbuild.dev', caption: 'A city filling in, sped up' },
  refinery: { video: '/shots/refinery.mp4', poster: '/shots/refinery.webp', frame: 'still', caption: 'New material scored, one item analyzed, the library searched' },
  assay: { video: '/shots/assay.mp4', poster: '/shots/assay.webp', frame: 'still', caption: 'Graded ideas, then one company brief' },
  meridian: { video: '/shots/meridian.mp4', poster: '/shots/meridian.webp', frame: 'still', caption: 'The Compass dashboard, on synthetic data' },
  isogon: { video: '/shots/isogon.mp4', poster: '/shots/isogon.webp', frame: 'still', caption: 'A first deployment, in the guided demo' },
  household: { video: '/shots/household.mp4', poster: '/shots/household.webp', frame: 'still', caption: 'Deliveries, calendar and money, details blurred' },
  threshold: { video: '/shots/threshold.mp4', poster: '/shots/threshold.webp', frame: 'still', caption: 'A bot at the controls, with its AI partner' },
  'little-room': { video: '/shots/room.mp4', poster: '/shots/room.webp', frame: 'tablet', caption: 'Tracing, chimes and a picnic', bg: '#b98f68' },
}
