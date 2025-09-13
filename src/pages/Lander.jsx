import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import './Lander.css'

export default function Lander() {
  const navigate = useNavigate();
  const [redi, setRedi] = useState(false);
  const [success, setSuccess] = useState(true);
  const [studentClass, setStudentClass] = useState("");
  const [failure, setFailure] = useState(false);

  const [classLocation, setClassLocation] = useState({
    lat: 0,
    long: 0,
    location: []
  });

  const redirect = (theClass) => {
    {
    if (theClass) {
      navigate(`/class/${encodeURIComponent(theClass)}`);
      console.log(`The Class: ${theClass}`)
      console.log(`Param: ${theClass}`)
    }
    else{
      console.log("Class Not Set")
    }
  }
  }

  useEffect(() => {}, []);

  const submitHandler = (e) => {
      e.preventDefault()
      setStudentClass(e.target.class.value)
      const fetchLocation = async () => {
      try {
        const res = await fetch(`http://localhost:3000/location/${studentClass}`);
        const locationData = await res.json();
        setClassLocation({
          lat: locationData[0].lat,
          long: locationData[0].lon,
          location: locationData
        });
        setFailure(false);
        
        // After getting class location, check user location
        checkUserLocation(locationData[0].lat, locationData[0].lon);
      } catch (error) {
        console.error("Failed to fetch Class location:", error);
        setFailure(true)
      }
    };

    const checkUserLocation = (classLat, classLong) => {
      const options = {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0
      };

      navigator.geolocation.getCurrentPosition(
        (position) => {

          const distance = calculateDistance(
            position.coords.latitude,
            position.coords.longitude,
            classLat,  // Now using the fetched class location
            classLong
          );

          const proximityRadiusKm = 1.05;
          if (distance <= proximityRadiusKm) {
            setRedi(true);
            setSuccess(true);
            redirect(e.target.class.value);
          }
          else{
            setSuccess(false)
          }
        },
        (error) => {
          console.error("Error getting location:", error.message);
        },
        options
      );
    };

    fetchLocation();
  
  }

  const reload = async () => {
    window.location.reload();
   
  }

   function toRadians(degrees) {
      return degrees * Math.PI / 180;
    }

    function calculateDistance(lat1, lon1, lat2, lon2) {

      console.log(`DB Coordinates: ${lat2} and ${lon2}, User Coordinates: ${lat1}, ${lon1}`)

      const R = 6371; // Radius of Earth in kilometers
      const dLat = toRadians(lat2 - lat1);
      const dLon = toRadians(lon2 - lon1);

      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);

        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const distance = R * c; // Distance in kilometers
        console.log(`Distance: ${distance}m`)
        return distance;
}

  return (
    
    <main>

       <form onSubmit={e => submitHandler(e)}>
                <input type="text" 
                placeholder='eg BIS' 
                name='class'
                onChange={e => {setStudentClass(e.target.value)}}
                required/>


                <button type="submit">Search</button>


            </form>
        <h1>{failure ? "Failed To Fetch Class" : ""}</h1>
       <h1>{success ? "Search For your class" : "You are not in class!"}</h1>
       <button className={success ? "NoShow" : "show"} onClick={reload}>Retry</button>
    </main>
  
  )
}