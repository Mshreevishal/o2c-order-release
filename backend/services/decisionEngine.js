function runDecisionEngine(orderData) {
  const { outstandingAmount, orderAmount, creditLimit, overdueDays } = orderData;
  
  // Calculate credit utilization percentage
  const creditUtilization = ((Number(outstandingAmount) + Number(orderAmount)) / Number(creditLimit)) * 100;
  
  if (creditUtilization > 120 || Number(overdueDays) > 60) {
    return {
      decision: 'HOLD',
      status: 'ON_HOLD',
      reason: `Credit utilization is ${creditUtilization.toFixed(2)}% (>120%) or overdue days is ${overdueDays} (>60).`
    };
  } else if (creditUtilization > 100 || Number(overdueDays) > 30) {
    return {
      decision: 'REVIEW',
      status: 'UNDER_REVIEW',
      reason: `Credit utilization is ${creditUtilization.toFixed(2)}% (>100%) or overdue days is ${overdueDays} (>30).`
    };
  } else {
    return {
      decision: 'RELEASE',
      status: 'RELEASED',
      reason: `Credit utilization is ${creditUtilization.toFixed(2)}% (<=100%) and overdue days is ${overdueDays} (<=30).`
    };
  }
}

module.exports = { runDecisionEngine };
