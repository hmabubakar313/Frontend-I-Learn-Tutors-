"use client";

import { useEffect, useState } from "react";

export function useFormTracking() {
  const [startTime] = useState(Date.now());
  const [currentStep, setCurrentStep] = useState(1);
  const [stepTimes, setStepTimes] = useState({});

  useEffect(() => {
    setStepTimes((prev) => ({
      ...prev,
      [currentStep]: Date.now(),
    }));
  }, [currentStep]);

  const getFormMetrics = () => {
    const totalTime = Date.now() - startTime;
    const stepDurations = {};

    Object.keys(stepTimes).forEach((step, index, array) => {
      if (index > 0) {
        const prevStep = array[index - 1];
        stepDurations[`step_${prevStep}_duration`] =
          stepTimes[step] - stepTimes[prevStep];
      }
    });

    return {
      startTime: new Date(startTime).toISOString(),
      totalCompletionTime: totalTime,
      stepDurations,
      userAgent: navigator.userAgent,
      screenResolution: `${window.screen.width}x${window.screen.height}`,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    };
  };

  return {
    currentStep,
    setCurrentStep,
    getFormMetrics,
    startTime,
  };
}
