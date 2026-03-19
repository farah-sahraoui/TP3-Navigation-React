import son from './audio.mp3';

function LecteurAudio() {
  return (
    <div>
      <h4>Audio :</h4>
      <audio controls src={son}></audio>
    </div>
  );
}

export default LecteurAudio;