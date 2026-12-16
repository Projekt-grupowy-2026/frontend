import { Map } from '@vis.gl/react-maplibre'
import '@/lib/maplibre'

const MAP_STYLE_URL = 'https://tiles.openfreemap.org/styles/positron'

const INITIAL_VIEW = { longitude: 18.59, latitude: 54.44, zoom: 10 }

export function RouteMap() {
  return (
    <Map
      initialViewState={INITIAL_VIEW}
      mapStyle={MAP_STYLE_URL}
      style={{ width: '100%', height: '100%' }}
    />
  )
}
