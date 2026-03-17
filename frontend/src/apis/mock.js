export const USE_MOCK = true;

export async function fetchAnalytics() {
  if (USE_MOCK) return Promise.resolve({
    symptom_checks: 45,
    vaccine_reminders_sent: 12,
    outbreak_alerts: 3,
    intent_counts: { symptom_check: 20, vaccine_reminder: 12, outbreak_query: 3 },
    messages_over_time: [
      { date: '2025-09-01', count: 8 },
      { date: '2025-09-02', count: 9 }
    ],
    top_users: [
      { user: '+919876543210', count: 10 },
      { user: '+919123456789', count: 6 }
    ]
  });
  // Connect to backend API later
}
