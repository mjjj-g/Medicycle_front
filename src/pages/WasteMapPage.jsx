import React, { useState, useEffect, useRef } from 'react';
import { Map, MapMarker } from 'react-kakao-maps-sdk';
import axios from 'axios';
import './WasteMapPage.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export default function WasteMapPage() {
  const [userLocation, setUserLocation] = useState({ lat: 36.3504, lng: 127.3845 });
  const [mapCenter, setMapCenter] = useState({ lat: 36.3504, lng: 127.3845 });
  const [filterType, setFilterType] = useState('all');
  const [collectionPoints, setCollectionPoints] = useState([]);
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const mapRef = useRef(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = { lat: position.coords.latitude, lng: position.coords.longitude };
          setUserLocation(coords);
          setMapCenter(coords);
        },
        (error) => {
          console.error(error);
          setErrorMessage('위치 권한 조회가 거부되었습니다. 기본 위치로 표시합니다.');
          setTimeout(() => setErrorMessage(''), 4000);
        }
      );
    }
  }, []);

  useEffect(() => {
    // const fetchPoints = async () => {
    //   setIsLoading(true);
    //   try {
    //     const params = { lat: mapCenter.lat, lng: mapCenter.lng, radius: 2000 };
    //     if (filterType !== 'all') { params.type = filterType; }

    //     const response = await axios.get(`${API_BASE_URL}/api/collection-points`, { params });
    //     if (response.data.success) {
    //       setCollectionPoints(response.data.data);
    //     }
    //   } catch (error) {
    //     console.error('수거함 로드 실패', error);
    //     setErrorMessage('수거함 정보를 가져오지 못했습니다.');
    //     setTimeout(() => setErrorMessage(''), 3000);
    //   } finally {
    //     setIsLoading(false);
    //   }
    // };
    // fetchPoints();
  }, [mapCenter, filterType]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchKeyword.trim()) return;

    const ps = new window.kakao.maps.services.Places();
    ps.keywordSearch(searchKeyword, (data, status) => {
      if (status === window.kakao.maps.services.Status.OK) {
        const firstResult = { lat: parseFloat(data[0].y), lng: parseFloat(data[0].x) };
        setMapCenter(firstResult);
        setSelectedPoint(null);
      } else {
        setErrorMessage('검색 결과가 존재하지 않습니다.');
        setTimeout(() => setErrorMessage(''), 3000);
      }
    });
  };

  const moveToCurrentLocation = () => {
    setMapCenter(userLocation);
    setSelectedPoint(null);
  };

  const formatDistance = (meters) => {
    return meters >= 1000 ? `${(meters / 1000).toFixed(1)}km` : `${meters}m`;
  };

  return (
    <div className="map-page-container">
      {isLoading && <div className="global-loading-bar" />}
      
      {errorMessage && <div className="error-toast">{errorMessage}</div>}

      <div className="top-control-box">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="동네 이름이나 장소를 검색해보세요"
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button">검색</button>
        </form>

        <div className="filter-button-container">
          {[
            { id: 'all', label: '전체' },
            { id: 'pharmacy', label: '약국' },
            { id: 'health_center', label: '보건소' },
            { id: 'community_center', label: '주민센터' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => { setFilterType(item.id); setSelectedPoint(null); }}
              className={`filter-chip ${filterType === item.id ? 'active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <Map
        ref={mapRef}
        center={{ lat: mapCenter.lat, lng: mapCenter.lng }}
        style={{ width: '100%', height: '100%' }}
        level={4}
        onDragEnd={(map) => {
          setMapCenter({
            lat: map.getCenter().getLat(),
            lng: map.getCenter().getLng(),
          });
        }}
      >
        <MapMarker 
          position={userLocation} 
          image={{
            src: "https://t1.daumcdn.net/localimg/localimages/07/mapapidoc/blue_b.png",
            size: { width: 24, height: 24 }
          }} 
        />

        {collectionPoints.map((point) => {
          const isFull = point.status === '포화';
          const markerImage = isFull 
            ? 'https://t1.daumcdn.net/localimg/localimages/07/mapapidoc/marker_red.png' 
            : 'https://t1.daumcdn.net/localimg/localimages/07/mapapidoc/markerStar.png';

          return (
            <MapMarker
              key={point.pointId}
              position={{ lat: point.lat, lng: point.lng }}
              image={{ src: markerImage, size: { width: 26, height: 36 } }}
              onClick={() => setSelectedPoint(point)}
            />
          );
        })}
      </Map>

      <button onClick={moveToCurrentLocation} className="mylocation-button" title="내 위치로 이동">
        <svg xmlns="http://www.w3.org/2000/svg" style={{ width: '24px', height: '24px', color: '#374151' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </button>

      {selectedPoint && (
        <div className="bottom-info-sheet">
          <div className="sheet-header">
            <div>
              <h3 className="sheet-title">{selectedPoint.name}</h3>
              <p className="sheet-id">수거함 고유 ID: #{selectedPoint.pointId}</p>
            </div>
            <button onClick={() => setSelectedPoint(null)} className="close-button">
              <svg xmlns="http://www.w3.org/2000/svg" style={{ width: '20px', height: '20px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="badge-row">
            <span className={`status-badge ${selectedPoint.status === '포화' ? 'full' : 'normal'}`}>
              {selectedPoint.status}
            </span>
            <span style={{ fontSize: '14px', color: '#6b7280' }}>
              내 위치에서 직선거리 <strong>{formatDistance(selectedPoint.distanceMeters)}</strong>
            </span>
          </div>

          <div className="info-table">
            <div className="info-row">
              <span className="info-label">운영 시간</span>
              <span className="info-value">{selectedPoint.operatingHours}</span>
            </div>
            <div className="info-row">
              <span className="info-label">기관 분류</span>
              <span className="info-value">
                {selectedPoint.type === 'pharmacy' && '약국'}
                {selectedPoint.type === 'health_center' && '보건소'}
                {selectedPoint.type === 'community_center' && '주민센터'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}