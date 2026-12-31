// Like the voice archive, the mixer belongs to the player, not a saved shift.
const musicSettings = { volume: 0.55, quiet: true };

function setupMusicSettings(voices, syncAudio) {
  const music = f("musicVolume"),
    quiet = f("quietMusic"),
    voice = f("pausedVoiceVolume"),
    archive = f("voiceVolume");
  try {
    const level = localStorage.getItem("gidd-2/musicVolume");
    if (level && level.trim() && Number(level) >= 0 && Number(level) <= 1)
      musicSettings.volume = Number(level);
    musicSettings.quiet = localStorage.getItem("gidd-2/quietMusic") !== "false";
  } catch {}

  function showLevel(input, output, level) {
    input.value = String(Math.round(level * 100));
    const label = input.value + "%";
    input.setAttribute("aria-valuetext", label);
    f(output).value = label;
  }
  function showVoices() {
    showLevel(voice, "pausedVoiceLevel", voices.volume);
  }
  function updateMusic() {
    musicSettings.volume = music.valueAsNumber / 100;
    musicSettings.quiet = quiet.checked;
    showLevel(music, "musicLevel", musicSettings.volume);
    try {
      localStorage.setItem("gidd-2/musicVolume", String(musicSettings.volume));
      localStorage.setItem("gidd-2/quietMusic", String(musicSettings.quiet));
    } catch {}
    syncAudio();
  }
  showLevel(music, "musicLevel", musicSettings.volume);
  quiet.checked = musicSettings.quiet;
  showVoices();
  music.oninput = updateMusic;
  quiet.onchange = updateMusic;

  // Use the archive's existing gain and persistence handler in both places.
  archive.addEventListener("input", showVoices);
  voice.oninput = () => {
    archive.value = voice.value;
    archive.dispatchEvent(new Event("input"));
  };
  f("pauseMixer").onkeydown = (event) => {
    if (event.code === "Space" || event.code.startsWith("Arrow"))
      event.stopPropagation();
  };
}
