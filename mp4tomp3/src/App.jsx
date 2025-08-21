import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!files.length) return;

    const formData = new FormData();
    for (let file of files) {
      formData.append('videos', file);
    }

    setLoading(true);
    try {
      const response = await axios.post('https://symmetrical-waffle-rqvj7gjqx5pcw767-5000.app.github.dev/api/convert', formData, {
        responseType: 'blob',
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'converted_mp3s.zip');
      document.body.appendChild(link);
      link.click();
    } catch (err) {
      alert('Conversion failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>MP4 to MP3 Converter</h2>
      <input type="file" multiple accept="video/mp4" onChange={e => setFiles([...e.target.files])} />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? 'Converting...' : 'Convert & Download'}
      </button>
    </div>
  );
}

export default App;
