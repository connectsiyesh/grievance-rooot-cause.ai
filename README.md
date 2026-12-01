# Fix It Once: Grievance Root-Cause Intelligence and Repeat-Complaint Prevention

# Live Link: https://grievance-rooot-causeai.vercel.app/

# 30 second reading
When the same problem keeps coming back to CM Helpline 181, closing each ticket is not enough. Fix It Once is an analytics layer that groups repeat complaints, finds the likely service-delivery root cause, and recommends one preventive fix to department officers. The goal is fewer repeat complaints, not just faster classification. On 140 synthetic complaints the tool shows how officers go from reading 140 tickets to seeing about 6 root causes and 3 priority fixes.

## What it does
1. Reads complaints in Hindi and English
2. Hides phone and Aadhaar numbers before analysis
3. Groups the same problem in the same area
4. Finds the root cause and suggests a preventive action
5. Shows numbers before vs after filtering, charts by cause, district and week

## How AI is used
- Gemini API (`api/analyse.js`) returns root cause, a Hindi/English summary and a preventive action
- A built-in keyword engine is the automatic backup if the API is unavailable
- The app was built by prompting AI coding tools

## Safety and governance
No automated action against complainants or officers. Private data is masked. Every answer shows the words behind it. Officers make the final decision.

## Pilot idea
1 department, 3 to 5 districts, 8 to 12 weeks, measured by repeat-complaint rate, time to spot an emerging issue, and action closure rate.

## Important
This is a prototype, not an official government website.
