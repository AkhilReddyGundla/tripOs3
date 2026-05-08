/**
 * Calculates a mock score object for the generated trip based on constraints and budget.
 */
function calculateScores(budget, totalEstimatedCost, constraints, placesSelected) {
  // Budget Fit
  let budgetFit = 100;
  if (totalEstimatedCost > budget) {
    budgetFit = Math.max(0, 100 - ((totalEstimatedCost - budget) / budget) * 100);
  } else {
    budgetFit = Math.min(100, 80 + ((totalEstimatedCost / budget) * 20)); 
  }

  // Preference Match (Mock logic based on places selected)
  const preferenceMatch = placesSelected.length > 0 ? 85 + Math.floor(Math.random() * 10) : 50;

  // Constraint Satisfaction
  let constraintSatisfaction = 90;
  if (constraints.includes('strict budget') && totalEstimatedCost > budget) {
    constraintSatisfaction -= 20;
  }

  return {
    preferenceMatch: Math.round(preferenceMatch),
    budgetFit: Math.round(budgetFit),
    travelEfficiency: 88, // static mock
    constraintSatisfaction: Math.round(constraintSatisfaction),
    weatherSafety: 95, // static mock
    accessibilityFit: constraints.includes('accessibility needed') ? 85 : 100,
    serviceReadiness: 100
  };
}

module.exports = {
  calculateScores
};
