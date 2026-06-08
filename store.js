const branches = [
    {
      name: "강남 본점",
      address: "서울 강남구 테헤란로 152",
      phone: "02-1234-1001",
      lat: 37.5009,
      lng: 127.0364,
    },
    {
      name: "홍대점",
      address: "서울 마포구 양화로 161",
      phone: "02-1234-1002",
      lat: 37.5572,
      lng: 126.9245,
    },
    {
      name: "잠실점",
      address: "서울 송파구 올림픽로 240",
      phone: "02-1234-1003",
      lat: 37.5133,
      lng: 127.1002,
    },
    {
      name: "수원점",
      address: "경기 수원시 팔달구 덕영대로 924",
      phone: "031-1234-1004",
      lat: 37.2657,
      lng: 127.0003,
    },
    {
      name: "일산점",
      address: "경기 고양시 일산동구 중앙로 1275",
      phone: "031-1234-1005",
      lat: 37.6584,
      lng: 126.7731,
    },
  ];
  
  const map = new naver.maps.Map("map", {
    center: new naver.maps.LatLng(37.5009, 127.0364),
    zoom: 12,
    mapTypeId: naver.maps.MapTypeId.NORMAL,
  });
  
  const branchList = document.getElementById("branchList");
  const infoWindow = new naver.maps.InfoWindow();
  const markers = [];
  let radiusCircle = null;
  let searchMarker = null;
  
  branches.forEach((branch, index) => {
    const position = new naver.maps.LatLng(branch.lat, branch.lng);
  
    const marker = new naver.maps.Marker({
      position,
      map,
      title: branch.name,
      icon: {
        url: "./images/dog-marker.png",
    
        size: new naver.maps.Size(80, 80),
    
        scaledSize: new naver.maps.Size(50, 50),
    
        origin: new naver.maps.Point(0, 0),
    
        anchor: new naver.maps.Point(25, 50)
      }
    });
  
    markers.push(marker);
  
    naver.maps.Event.addListener(marker, "click", () => {
      moveToBranch(index);
    });
  
    const li = document.createElement("li");
    li.className = "branch-item";
    li.innerHTML = `
      <strong>${branch.name}</strong>
      <p>${branch.address}</p>
      <span>${branch.phone}</span>
    `;
  
    li.addEventListener("click", () => {
      moveToBranch(index);
    });
  
    branchList.appendChild(li);
  });
  
  function moveToBranch(index) {
    const branch = branches[index];
    const position = new naver.maps.LatLng(branch.lat, branch.lng);
  
    map.panTo(position);
    map.setZoom(15);
  
    infoWindow.setContent(`
      <div class="info-window">
        <strong>${branch.name}</strong>
        <p>${branch.address}</p>
        <p>${branch.phone}</p>
      </div>
    `);
  
    infoWindow.open(map, markers[index]);
  
    document.querySelectorAll(".branch-item").forEach((item) => {
      item.classList.remove("active");
    });
  
    document.querySelectorAll(".branch-item")[index].classList.add("active");
  }
  
  document.getElementById("searchBtn").addEventListener("click", searchAddress);
  
  document.getElementById("addressInput").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      searchAddress();
    }
  });
  
  function searchAddress() {
    const keyword = document.getElementById("addressInput").value.trim();
  
    if (!keyword) {
      alert("검색할 주소를 입력해주세요.");
      return;
    }
  
    naver.maps.Service.geocode(
      {
        query: keyword,
      },
      function (status, response) {
        if (status !== naver.maps.Service.Status.OK) {
          alert("주소 검색 중 오류가 발생했습니다.");
          return;
        }
  
        const result = response.v2.addresses[0];
  
        if (!result) {
          alert("검색 결과가 없습니다.");
          return;
        }
  
        const lat = Number(result.y);
        const lng = Number(result.x);
        const position = new naver.maps.LatLng(lat, lng);
  
        map.setCenter(position);
        map.setZoom(13);
  
        if (searchMarker) {
          searchMarker.setMap(null);
        }
  
        searchMarker = new naver.maps.Marker({
          position,
          map,
          title: "검색 위치",
        });
  
        if (radiusCircle) {
          radiusCircle.setMap(null);
        }
  
        radiusCircle = new naver.maps.Circle({
          map,
          center: position,
          radius: 3000,
          strokeColor: "#e8a66d",
          strokeOpacity: 0.9,
          strokeWeight: 2,
          fillColor: "#e8a66d",
          fillOpacity: 0.18,
        });
      }
    );
  }
  
  document.getElementById("normalMapBtn").addEventListener("click", () => {
    map.setMapTypeId(naver.maps.MapTypeId.NORMAL);
    setActiveMapButton("normalMapBtn");
  });
  
  document.getElementById("satelliteMapBtn").addEventListener("click", () => {
    map.setMapTypeId(naver.maps.MapTypeId.SATELLITE);
    setActiveMapButton("satelliteMapBtn");
  });
  
  function setActiveMapButton(activeId) {
    document.querySelectorAll(".map-control button").forEach((button) => {
      button.classList.remove("active");
    });
  
    document.getElementById(activeId).classList.add("active");
  }