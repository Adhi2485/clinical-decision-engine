/**
 * Level 4: Pure Functions
 * Strict, side-effect-free functions that evaluate specific clinical rules.
 * 
 * Rules:
 * - evaluateHeartRate(hr): Returns 'Critical' if >= 130.
 * - evaluateBloodPressure(bp): Returns 'Hypertensive' if >= 180/110. (Accepts string or object)
 * - evaluateTemperature(temp): Returns 'High Risk' if >= 104°F.
 */

export type RiskLevel = 'Critical' | 'Hypertensive' | 'High Risk' | 'Normal';

export const evaluateHeartRate = (hr: number): RiskLevel => {
  return hr >= 130 ? 'Critical' : 'Normal';
};

export const evaluateBloodPressure = (sys: number, dia: number): RiskLevel => {
  return (sys >= 180 || dia >= 110) ? 'Hypertensive' : 'Normal';
};

export const evaluateTemperature = (temp: number): RiskLevel => {
  return temp >= 104 ? 'High Risk' : 'Normal';
};

// Example Execution
if (require.main === module) {
  console.log("--- Level 4: Pure Functions ---");
  console.log("HR 135:", evaluateHeartRate(135)); // Critical
  console.log("BP 185/90:", evaluateBloodPressure(185, 90)); // Hypertensive
  console.log("Temp 101:", evaluateTemperature(101)); // Normal
  console.log("Temp 105:", evaluateTemperature(105)); // High Risk
}
