import {
  CheckCircle,
  Mic,
  MicOff,
  Play,
  Square,
  Video,
  VideoOff,
  Volume2,
  VolumeX,
  XCircle,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const VideoTestQuick = () => {
  const { user } = useAuth();
  const [isVideoOn, setIsVideoOn] = useState(false);
  const [isAudioOn, setIsAudioOn] = useState(false);
  const [videoStream, setVideoStream] = useState(null);
  const [audioLevel, setAudioLevel] = useState(0);
  const [deviceStatus, setDeviceStatus] = useState({
    video: "not-tested",
    audio: "not-tested",
    speakers: "not-tested",
  });
  const [availableDevices, setAvailableDevices] = useState({
    videoInputs: [],
    audioInputs: [],
    audioOutputs: [],
  });
  const [selectedDevices, setSelectedDevices] = useState({
    videoInput: "",
    audioInput: "",
    audioOutput: "",
  });
  const [isTestInProgress, setIsTestInProgress] = useState(false);
  const [testResults, setTestResults] = useState({
    video: null,
    audio: null,
    speakers: null,
  });

  const videoRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const microphoneRef = useRef(null);
  const animationRef = useRef(null);
  const testAudioRef = useRef(null);

  // Get available media devices
  useEffect(() => {
    const getDevices = async () => {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const videoInputs = devices.filter(
          (device) => device.kind === "videoinput",
        );
        const audioInputs = devices.filter(
          (device) => device.kind === "audioinput",
        );
        const audioOutputs = devices.filter(
          (device) => device.kind === "audiooutput",
        );

        setAvailableDevices({
          videoInputs,
          audioInputs,
          audioOutputs,
        });

        // Set default devices
        if (videoInputs.length > 0) {
          setSelectedDevices((prev) => ({
            ...prev,
            videoInput: videoInputs[0].deviceId,
          }));
        }
        if (audioInputs.length > 0) {
          setSelectedDevices((prev) => ({
            ...prev,
            audioInput: audioInputs[0].deviceId,
          }));
        }
        if (audioOutputs.length > 0) {
          setSelectedDevices((prev) => ({
            ...prev,
            audioOutput: audioOutputs[0].deviceId,
          }));
        }
      } catch (error) {
        console.error("Error getting devices:", error);
      }
    };

    getDevices();
  }, []);

  // Audio level monitoring
  const startAudioLevelMonitoring = (stream) => {
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }

    audioContextRef.current = new (
      window.AudioContext || window.webkitAudioContext
    )();
    analyserRef.current = audioContextRef.current.createAnalyser();
    microphoneRef.current =
      audioContextRef.current.createMediaStreamSource(stream);

    microphoneRef.current.connect(analyserRef.current);
    analyserRef.current.fftSize = 256;

    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const updateAudioLevel = () => {
      if (analyserRef.current) {
        analyserRef.current.getByteFrequencyData(dataArray);
        const average = dataArray.reduce((a, b) => a + b) / bufferLength;
        setAudioLevel(average);
      }
      animationRef.current = requestAnimationFrame(updateAudioLevel);
    };

    updateAudioLevel();
  };

  // Start video test
  const startVideoTest = async () => {
    try {
      setIsTestInProgress(true);
      setDeviceStatus((prev) => ({ ...prev, video: "testing" }));

      const constraints = {
        video: {
          deviceId: selectedDevices.videoInput
            ? { exact: selectedDevices.videoInput }
            : undefined,
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      setVideoStream(stream);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setIsVideoOn(true);
      setDeviceStatus((prev) => ({ ...prev, video: "success" }));
      setTestResults((prev) => ({
        ...prev,
        video: "Video is working correctly",
      }));
    } catch (error) {
      console.error("Video test failed:", error);
      setDeviceStatus((prev) => ({ ...prev, video: "failed" }));
      setTestResults((prev) => ({
        ...prev,
        video: `Video test failed: ${error.message}`,
      }));
    } finally {
      setIsTestInProgress(false);
    }
  };

  // Start audio test
  const startAudioTest = async () => {
    try {
      setIsTestInProgress(true);
      setDeviceStatus((prev) => ({ ...prev, audio: "testing" }));

      const constraints = {
        audio: {
          deviceId: selectedDevices.audioInput
            ? { exact: selectedDevices.audioInput }
            : undefined,
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100,
        },
        video: false,
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      startAudioLevelMonitoring(stream);

      setIsAudioOn(true);
      setDeviceStatus((prev) => ({ ...prev, audio: "success" }));
      setTestResults((prev) => ({
        ...prev,
        audio: "Microphone is working correctly",
      }));

      // Auto-stop audio test after 10 seconds
      setTimeout(() => {
        stopAudioTest();
      }, 10000);
    } catch (error) {
      console.error("Audio test failed:", error);
      setDeviceStatus((prev) => ({ ...prev, audio: "failed" }));
      setTestResults((prev) => ({
        ...prev,
        audio: `Audio test failed: ${error.message}`,
      }));
    } finally {
      setIsTestInProgress(false);
    }
  };

  // Test speakers
  const testSpeakers = async () => {
    try {
      setIsTestInProgress(true);
      setDeviceStatus((prev) => ({ ...prev, speakers: "testing" }));

      if (testAudioRef.current) {
        if (selectedDevices.audioOutput) {
          await testAudioRef.current.setSinkId(selectedDevices.audioOutput);
        }

        testAudioRef.current.volume = 0.5;
        await testAudioRef.current.play();

        setDeviceStatus((prev) => ({ ...prev, speakers: "success" }));
        setTestResults((prev) => ({
          ...prev,
          speakers: "Speaker test completed. Did you hear the sound?",
        }));
      }
    } catch (error) {
      console.error("Speaker test failed:", error);
      setDeviceStatus((prev) => ({ ...prev, speakers: "failed" }));
      setTestResults((prev) => ({
        ...prev,
        speakers: `Speaker test failed: ${error.message}`,
      }));
    } finally {
      setIsTestInProgress(false);
    }
  };

  // Stop video test
  const stopVideoTest = () => {
    if (videoStream) {
      videoStream.getTracks().forEach((track) => track.stop());
      setVideoStream(null);
    }
    setIsVideoOn(false);
    setDeviceStatus((prev) => ({ ...prev, video: "not-tested" }));
  };

  // Stop audio test
  const stopAudioTest = () => {
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    setIsAudioOn(false);
    setAudioLevel(0);
    setDeviceStatus((prev) => ({ ...prev, audio: "not-tested" }));
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (videoStream) {
        videoStream.getTracks().forEach((track) => track.stop());
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [videoStream]);

  const getStatusIcon = (status) => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "failed":
        return <XCircle className="w-5 h-5 text-red-500" />;
      case "testing":
        return (
          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        );
      default:
        return (
          <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
        );
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "success":
        return "border-green-500 bg-green-50";
      case "failed":
        return "border-red-500 bg-red-50";
      case "testing":
        return "border-blue-500 bg-blue-50";
      default:
        return "border-gray-300 bg-gray-50";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Video & Audio Test
          </h1>
          <p className="text-gray-600">
            Test your camera, microphone, and speakers before joining a session
          </p>
          {user && (
            <div className="mt-4 p-3 bg-blue-100 rounded-lg inline-block">
              <p className="text-sm text-blue-800">
                Welcome, {user.name}! Let's make sure everything is working
                properly.
              </p>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Video Test Section */}
          <Card className={`${getStatusColor(deviceStatus.video)}`}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {getStatusIcon(deviceStatus.video)}
                <Video className="w-5 h-5" />
                Camera Test
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="aspect-video bg-black rounded-lg overflow-hidden relative">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  {!isVideoOn && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-white text-center">
                        <Video className="w-16 h-16 mx-auto mb-2 opacity-50" />
                        <p>Click "Start Video Test" to begin</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Camera Device
                    </label>
                    <select
                      value={selectedDevices.videoInput}
                      onChange={(e) =>
                        setSelectedDevices((prev) => ({
                          ...prev,
                          videoInput: e.target.value,
                        }))
                      }
                      className="w-full p-2 border border-gray-300 rounded-md text-sm"
                    >
                      {availableDevices.videoInputs.map((device) => (
                        <option key={device.deviceId} value={device.deviceId}>
                          {device.label ||
                            `Camera ${device.deviceId.slice(0, 5)}...`}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={startVideoTest}
                      disabled={isTestInProgress || isVideoOn}
                      className="flex-1"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      {isVideoOn ? "Video Running" : "Start Video Test"}
                    </Button>
                    <Button
                      onClick={stopVideoTest}
                      disabled={!isVideoOn}
                      variant="outline"
                      className="flex-1"
                    >
                      <Square className="w-4 h-4 mr-2" />
                      Stop Video
                    </Button>
                  </div>
                </div>

                {testResults.video && (
                  <div
                    className={`p-3 rounded-lg text-sm ${
                      deviceStatus.video === "success"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {testResults.video}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Audio Test Section */}
          <Card className={`${getStatusColor(deviceStatus.audio)}`}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {getStatusIcon(deviceStatus.audio)}
                <Mic className="w-5 h-5" />
                Microphone Test
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-gray-900 rounded-lg p-6 text-center">
                  <div className="text-white mb-4">
                    <Mic className="w-16 h-16 mx-auto mb-2 opacity-50" />
                    <p>Speak into your microphone</p>
                  </div>

                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="flex items-center justify-center mb-2">
                      <div className="text-white text-sm">Audio Level</div>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full transition-all duration-100"
                        style={{ width: `${Math.min(audioLevel * 2, 100)}%` }}
                      />
                    </div>
                    <div className="text-xs text-gray-400 mt-1">
                      {audioLevel > 5 ? "Good signal" : "Speak louder"}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Microphone Device
                    </label>
                    <select
                      value={selectedDevices.audioInput}
                      onChange={(e) =>
                        setSelectedDevices((prev) => ({
                          ...prev,
                          audioInput: e.target.value,
                        }))
                      }
                      className="w-full p-2 border border-gray-300 rounded-md text-sm"
                    >
                      {availableDevices.audioInputs.map((device) => (
                        <option key={device.deviceId} value={device.deviceId}>
                          {device.label ||
                            `Microphone ${device.deviceId.slice(0, 5)}...`}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={startAudioTest}
                      disabled={isTestInProgress || isAudioOn}
                      className="flex-1"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      {isAudioOn ? "Recording..." : "Start Audio Test"}
                    </Button>
                    <Button
                      onClick={stopAudioTest}
                      disabled={!isAudioOn}
                      variant="outline"
                      className="flex-1"
                    >
                      <Square className="w-4 h-4 mr-2" />
                      Stop Audio
                    </Button>
                  </div>
                </div>

                {testResults.audio && (
                  <div
                    className={`p-3 rounded-lg text-sm ${
                      deviceStatus.audio === "success"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {testResults.audio}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Speaker Test Section */}
        <Card className={`mt-8 ${getStatusColor(deviceStatus.speakers)}`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {getStatusIcon(deviceStatus.speakers)}
              <Volume2 className="w-5 h-5" />
              Speaker Test
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Speaker Device
                  </label>
                  <select
                    value={selectedDevices.audioOutput}
                    onChange={(e) =>
                      setSelectedDevices((prev) => ({
                        ...prev,
                        audioOutput: e.target.value,
                      }))
                    }
                    className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  >
                    {availableDevices.audioOutputs.map((device) => (
                      <option key={device.deviceId} value={device.deviceId}>
                        {device.label ||
                          `Speaker ${device.deviceId.slice(0, 5)}...`}
                      </option>
                    ))}
                  </select>
                </div>

                <Button
                  onClick={testSpeakers}
                  disabled={isTestInProgress}
                  className="w-full"
                >
                  <Volume2 className="w-4 h-4 mr-2" />
                  Test Speakers
                </Button>
              </div>

              <div className="space-y-4">
                {testResults.speakers && (
                  <div
                    className={`p-3 rounded-lg text-sm ${
                      deviceStatus.speakers === "success"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {testResults.speakers}
                  </div>
                )}

                <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                  <p className="font-medium mb-1">Speaker Test Instructions:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Click "Test Speakers" to play a test sound</li>
                    <li>Adjust your volume to a comfortable level</li>
                    <li>Make sure you can hear the sound clearly</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Test Summary */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Test Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="mb-2">{getStatusIcon(deviceStatus.video)}</div>
                <div className="font-medium">Camera</div>
                <div className="text-sm text-gray-600">
                  {deviceStatus.video === "success"
                    ? "Working"
                    : deviceStatus.video === "failed"
                      ? "Failed"
                      : deviceStatus.video === "testing"
                        ? "Testing..."
                        : "Not tested"}
                </div>
              </div>
              <div className="text-center">
                <div className="mb-2">{getStatusIcon(deviceStatus.audio)}</div>
                <div className="font-medium">Microphone</div>
                <div className="text-sm text-gray-600">
                  {deviceStatus.audio === "success"
                    ? "Working"
                    : deviceStatus.audio === "failed"
                      ? "Failed"
                      : deviceStatus.audio === "testing"
                        ? "Testing..."
                        : "Not tested"}
                </div>
              </div>
              <div className="text-center">
                <div className="mb-2">
                  {getStatusIcon(deviceStatus.speakers)}
                </div>
                <div className="font-medium">Speakers</div>
                <div className="text-sm text-gray-600">
                  {deviceStatus.speakers === "success"
                    ? "Working"
                    : deviceStatus.speakers === "failed"
                      ? "Failed"
                      : deviceStatus.speakers === "testing"
                        ? "Testing..."
                        : "Not tested"}
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Button
                onClick={() => window.history.back()}
                variant="outline"
                className="mr-4"
              >
                Go Back
              </Button>
              <Button
                onClick={() => (window.location.href = "/student/video-call")}
                disabled={
                  deviceStatus.video !== "success" ||
                  deviceStatus.audio !== "success"
                }
              >
                Start Video Call
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Hidden audio element for speaker test */}
        <audio
          ref={testAudioRef}
          className="hidden"
          src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+D2u2YdBT+X3++2YSMCLojC8tl2QwwSW7fv3oNMEwxUp9PxnWs5CSyOuNLChy0HIJDMt+GpYSsGLaXm+7l3BQA2hN3WkGEiBjKLvNTr3JJgIwc0huDqwHkpBi2C2/O5WykJKGOv9cV+DxoBBNjnqJUhFT9MBQCPTlmOLAKZvHpZx8gxCCTI8J5LMOZOBQd+lZqKc7jnAQNpzY8J+tPmRAW+pKQd0KZDmcDOvw5LJNQGgLJLmA4tCZsB/mzBUcQqSgFo7hONVGNxkLqWFqPnwzTg0J/vGOZGGpB3uJ4AhJ8xDRPSEoRe7SIgdkJJrpZUEL2HgpGn4xhPrOFGCqLXpKHTJKKbH1QULWRiGYhJJNwkKHpZAQZrQOV5y+eSkllTLRLdW5GHbPpRLZEGQ1GcOcJhZGMlIyEaRkGgwEQHRLHJNDYQCUJEuWZMbCQhQ0cjL0wl+Y5qEVLhJuOIaA4UXRHOuiRqPIuMYRBRCxIjHG4VGwLmPFSGdxE3jUcPg6QBKhXCELPKFAj6FNzUE4lIEtDVkgycqIhJKFEckMgVKf/JwSgGv0wZ+kbZkLsWWdJzqZo8K2bDgBEYXI/5yIh9kOBkMJJRRKlRUJMrBg9z4YNcVDtDhgHgb6sIEeM5JFD9x0FMXpI0QvgNgVVfQJGHvzF0/jEgCCcYlf2YPQ0JMG0RiCMGF7p/LRCgFJWJzs1XgEK4lQfO4AHaOKmGDGAQBjM3X0J8qKdxJSKdMNBhGw6AKH5LHNFGPwMcdRcjJGGVx2XCeKSQYpOgNEhqFx3JkJg7qEKGa6hJkJG2qZLcGVwFMnHKBMM2XhNi/3AuJBMGWqCIGAGvgzOlAnBFpTQzz2EX4OYOoL+MjEXgNUDVNcOo2FkgGSHBEqm4SQCWcgSZJ5gNTpLhEAhiQTZzjCBLlQgmKEfHgMiQBZDRc2YgbJGTzDFqhAhBsKiTbHdWaFqEBTzIcBOObGKcgXoBhY6gAQhNYRhWEWnQhiMZI6GsX4CBmjGFqgdAF4RXAkwkQ56hEz4yAnZhEhqFKOojRFOG4JsaG+5QhRYIzqFXMJHdKkrQIqJFaGOFGBQf2kYsYdGKFJgKZwGXCe6RgJHsJTrCRW6gxEBrUIYmEGKEOZQfKEiHyEMsRQQhFYzegECgIwQhCQYIYlKjNGFgfMNVWhEFByGNKlEANhMHgHQXEZIgQYMjhKm4yQGwZhOJGKMFSgzKWYgEMJPeCmAoLQsEcTfYsGQFhYAJgsJo2gQVhEoZgKxGHKEOZQfKEiHyEMsRQQhFYzegECgIwQhCQYIYlKjNGFgfMNVWhEFByGNKlEANhMHgHQXEZIgQYMjhKm4yQGwZhOJGKMFSgzKWYgEMJPeCmAoLQsEcTfYsGQFhYAJgsJo2gQVhEoZgKxGHKEOZQfKEiHyEMsRQQhFYzegECgIwQhCQYIYlKjNGFgfMNVWhEFByGNKlEANhMHgHQXEZIgQYMjhKm4yQGwZhOJGKMFSgzKWYgEMJPeCmAoLQsEcTfYsGQFhYAJgsJo2gQVhEoZgKxGHKE="
        />
      </div>
    </div>
  );
};

export default VideoTestQuick;
