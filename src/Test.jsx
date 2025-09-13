function toRadians(degrees) {
  return degrees * Math.PI / 180;
}

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of Earth in kilometers
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c; // Distance in kilometers
  return distance;
}

const targetLatitude = 34.0522; // Example: Los Angeles
const targetLongitude = -118.2437;
const proximityRadiusKm = 5; // 5 kilometers

navigator.geolocation.getCurrentPosition(
  function(position) {
    const userLatitude = position.coords.latitude;
    const userLongitude = position.coords.longitude;

    const distance = calculateDistance(
      userLatitude,
      userLongitude,
      targetLatitude,
      targetLongitude
    );

    if (distance <= proximityRadiusKm) {
      console.log("User is within " + proximityRadiusKm + " km of the target location.");
    } else {
      console.log("User is outside the " + proximityRadiusKm + " km radius.");
    }
  },
  function(error) {
    console.error("Error getting location:", error.message);
  }
);