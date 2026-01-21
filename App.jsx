
import axios from "axios";
import { Loader } from "lucide-react";
import { useEffect, useState } from "react";

export default function App() {
  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState(null);

  async function getAllPhotos() {
    try {
      const response = await axios.get(
        "https://boringapi.com/api/v1/photos?limit=20"
      );

      setPhotos(response.data.photos);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch photos");
    }
  }

  useEffect(() => {
    getAllPhotos();
  }, []);

  if (error) {
    return <h1>Error: {error}</h1>;
  }

  if (photos.length === 0) {
    return (
      <h1>
        <Loader size={80} /> Please wait ....
      </h1>
    );
  }

  return (
    <>
      <h1>PHOTO GALLERY</h1>
      <div>
        {photos.map((item) => (
          <div key={item.id}>
            <img src={item.url} alt={item.title} width="200" />
            <p>{item.title}</p>
            <hr />
          </div>
        ))}
      </div>
    </>
  );
}
