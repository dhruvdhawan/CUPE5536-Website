import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface Territory {
  id: string;
  name: string;
  displayName: string;
  region: string;
  color: string;
  apiNames: string[];
  geoJson?: any;
}

const territories: Territory[] = [
  {
    id: 'musqueam',
    name: 'xʷməθkʷəy̓əm',
    displayName: 'Musqueam',
    region: 'Vancouver',
    color: '#2563eb',
    apiNames: ['musqueam', 'xʷməθkʷəy̓əm']
  },
  {
    id: 'squamish',
    name: 'Sḵwx̱wú7mesh',
    displayName: 'Squamish',
    region: 'Vancouver',
    color: '#7c3aed',
    apiNames: ['skwxwu7mesh-uxwumixw']
  },
  {
    id: 'tsleil-waututh',
    name: 'səlilwətaɬ',
    displayName: 'Tsleil-Waututh',
    region: 'Vancouver',
    color: '#db2777',
    apiNames: ['tsleil-waututh-s%c9%99l%cc%93ilw%c9%99ta%c9%82%c9%ac']
  },
  {
    id: 'lekwungen',
    name: 'Lək̓ʷəŋən',
    displayName: 'Lekwungen (Songhees & Esquimalt)',
    region: 'Victoria',
    color: '#059669',
    apiNames: ['lekwungen-songhees']
  },
  {
    id: 'stzuminus',
    name: 'Stz\'uminus',
    displayName: 'Stz\'uminus',
    region: 'Ladysmith',
    color: '#dc2626',
    apiNames: ['stzuminus']
  },
];

interface TerritoryMapProps {
  selectedTerritories: string[];
  onTerritoryToggle: (territoryId: string) => void;
}

const TerritoryMap = ({ selectedTerritories, onTerritoryToggle }: TerritoryMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layersRef = useRef<Map<string, L.GeoJSON>>(new Map());
  const [loadedData, setLoadedData] = useState<Map<string, any>>(new Map());

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      center: [49.0, -123.5],
      zoom: 8,
      scrollWheelZoom: true,
    });

    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    const apiKey = 'Zasvx8bJWmVX2abSTpa4G';

    const fetchPromises = territories.map(territory => {
      return territory.apiNames.map(apiName => {
        return fetch(`https://native-land.ca/api/index.php?maps=territories&name=${apiName}&key=${apiKey}`)
          .then(response => response.json())
          .then(data => {
            if (data && Array.isArray(data) && data.length > 0) {
              return { territory, data: data[0], apiName };
            }
            return null;
          })
          .catch(error => {
            console.error(`Error loading ${apiName}:`, error);
            return null;
          });
      });
    }).flat();

    Promise.all(fetchPromises).then(results => {
      const dataMap = new Map();
      results.forEach(result => {
        if (result && result.data) {
          dataMap.set(result.territory.id, result.data);
          console.log(`Loaded ${result.territory.displayName} via API name: ${result.apiName}`);
        }
      });
      setLoadedData(dataMap);
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current || loadedData.size === 0) return;

    layersRef.current.forEach(layer => {
      mapInstanceRef.current?.removeLayer(layer);
    });
    layersRef.current.clear();

    selectedTerritories.forEach(territoryId => {
      const territory = territories.find(t => t.id === territoryId);
      if (!territory) return;

      const geoJsonData = loadedData.get(territoryId);

      if (geoJsonData) {
        const layer = L.geoJSON(geoJsonData, {
          style: {
            fillColor: territory.color,
            fillOpacity: 0.4,
            color: territory.color,
            weight: 3,
            opacity: 0.9,
          },
        })
          .bindPopup(`<strong>${territory.displayName}</strong><br/><em>${territory.name}</em>`)
          .addTo(mapInstanceRef.current!);

        layersRef.current.set(territoryId, layer);
        console.log(`Displaying ${territory.displayName} on map`);
      } else {
        console.warn(`No data loaded for ${territory.displayName}`);
      }
    });

    if (selectedTerritories.length > 0 && layersRef.current.size > 0) {
      const group = L.featureGroup(Array.from(layersRef.current.values()));
      mapInstanceRef.current.fitBounds(group.getBounds(), { padding: [50, 50] });
    } else {
      mapInstanceRef.current.setView([49.0, -123.5], 8);
    }
  }, [selectedTerritories, loadedData]);

  return (
    <div
      ref={mapRef}
      className="w-full h-[500px] md:h-[600px] rounded-lg"
      style={{ zIndex: 1 }}
    />
  );
};

export { territories };
export default TerritoryMap;
