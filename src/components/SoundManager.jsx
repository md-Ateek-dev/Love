import React, { useEffect, useRef } from 'react';
import { Howl } from 'howler';
import { useGame } from '../context/GameContext';

const TRACKS = {
  lofi: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  piano: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  rain: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
  nature: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
};

export const SoundManager = () => {
  const { settings } = useGame();
  const currentSoundRef = useRef(null);
  const activeTrackRef = useRef(null);

  useEffect(() => {
    // If music is disabled, pause or stop
    if (!settings.musicEnabled) {
      if (currentSoundRef.current) {
        currentSoundRef.current.pause();
      }
      return;
    }

    // If active track changes, load and play new one
    if (activeTrackRef.current !== settings.currentTrack) {
      // Fade out old track
      if (currentSoundRef.current) {
        const oldSound = currentSoundRef.current;
        oldSound.fade(oldSound.volume(), 0, 1000);
        setTimeout(() => {
          oldSound.stop();
          oldSound.unload();
        }, 1000);
      }

      // Create new sound
      const trackUrl = TRACKS[settings.currentTrack] || TRACKS.lofi;
      const sound = new Howl({
        src: [trackUrl],
        html5: true, // Use HTML5 Audio to support streaming large files without delay
        loop: true,
        volume: 0, // Start at 0 for fade in
        autoplay: true,
        onloaderror: (id, error) => {
          console.error('Error loading audio track:', error);
        },
        onplayerror: (id, error) => {
          console.error('Error playing audio track:', error);
          // Try to play again on user interaction
          sound.once('unlock', () => {
            sound.play();
          });
        }
      });

      currentSoundRef.current = sound;
      activeTrackRef.current = settings.currentTrack;

      // Play and fade in
      sound.play();
      sound.fade(0, settings.volume, 1000);
    } else {
      // Track is same, just adjust play/pause or volume
      const sound = currentSoundRef.current;
      if (sound) {
        if (!sound.playing()) {
          sound.play();
          sound.fade(0, settings.volume, 500);
        } else {
          sound.volume(settings.volume);
        }
      }
    }

    return () => {
      // No cleanup here to prevent sound cutting off on navigation.
      // Sound will be managed by active track state.
    };
  }, [settings.musicEnabled, settings.currentTrack]);

  // Handle volume adjustments separately
  useEffect(() => {
    const sound = currentSoundRef.current;
    if (sound && sound.playing() && settings.musicEnabled) {
      sound.volume(settings.volume);
    }
  }, [settings.volume, settings.musicEnabled]);

  return null; // This is a background controller component, no UI output
};

export default SoundManager;
