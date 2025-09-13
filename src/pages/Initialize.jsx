import { useState } from 'react';
import './Initialize.css'

function Initialize(){

    const [gotLocation, setGotLocation] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [myClass, setMyClass] = useState("");
    const [coordinates, setCoordinates] = useState({
        latitude: null,
        longitude: null,
        accuracy: null
    });
    const [message, setMessage] = useState('Click to Locate');

    const options = {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0
    };

    const postLocationToDB = async (lat, lon) => {
        setIsSubmitting(true);
        try {
            const response = await fetch('http://localhost:3000/classes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    myclass: myClass,
                    lat: lat,
                    lon: lon
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to save location to database');
            }

            const data = await response.json();
            setMessage('Location saved successfully!');
            return data;
        } catch (error) {
            console.error('Error posting location:', error);
            setMessage('Error saving location');
            throw error;
        } finally {
            setIsSubmitting(false);
        }
    };

    function successCallback(position) {
        const { latitude, longitude, accuracy } = position.coords;
        
        setCoordinates({
            latitude,
            longitude,
            accuracy
        });
        setGotLocation(true);
        setMessage('Saving location...');

        // Post to database after getting location
        postLocationToDB(latitude, longitude)
            .then(() => console.log('Location saved to database'))
            .catch(() => console.log('Failed to save location'));
    }

    function errorCallback(error) {
        let errorMsg = 'Click to Locate';
        switch (error.code) {
            case error.PERMISSION_DENIED:
                errorMsg = "Location access denied";
                break;
            case error.POSITION_UNAVAILABLE:
                errorMsg = "Location unavailable";
                break;
            case error.TIMEOUT:
                errorMsg = "Location request timed out";
                break;
            case error.UNKNOWN_ERROR:
                errorMsg = "Location error occurred";
                break;
        }
        setMessage(errorMsg);
        setGotLocation(false);
    }

    const handler = () => {
        setMessage('Locating...');
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                successCallback, 
                errorCallback, 
                options
            );
        } else {
            setMessage("Geolocation not supported");
        }
    };

    return (
        <article>
            <h1>{message}</h1>
            <form onSubmit={e => {
                e.preventDefault()
                setMyClass(e.target.class.value)}}>
                <input type="text" 
                placeholder='eg BIS' 
                name='class'
                onChange={e => {setMyClass(e.target.value)}}
                required/>


                <button 
                onClick={handler} 
                disabled={isSubmitting}
                type='submit'
            >
                {isSubmitting ? 'Processing...' : 'Initialize'}
            </button>


            </form>
            
            
            {gotLocation && (
                <div className="coordinates-display">
                    <p>Latitude: {coordinates.latitude}</p>
                    <p>Longitude: {coordinates.longitude}</p>
                    <p>Accuracy: ±{coordinates.accuracy} meters</p>
                </div>
            )}
        </article>
    );

}

export default Initialize