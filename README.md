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
I built this project by prompting AI tools. I used AI as a coding assistant. I chose the idea, reviewed the output, tested it, and deployed it myself.

| Part of the project | What AI helped with | What I did myself |
| Understanding the problem | Explained the problem statement in simple words and listed what judges look for | Read the brief and chose the approach |
| Website design (HTML/CSS) | Generated the layout: government-style header, step-by-step sections, hover effects, charts | Asked for a simpler design after the first version felt too complex, and reviewed the result |
| App logic (JavaScript) | Wrote the sample-data generator, repeat-complaint detection, funnel numbers, charts and the complaint analyser | Tested every button and example |
| Gemini API route (`api/analyse.js`) | Wrote the serverless function and the prompt that returns JSON | Created the API key, added it in Vercel environment variables, tested it |
| Debugging | Found a script error (a variable name clashing with a browser name) and fixed it | Reported the problem, applied the fix, redeployed |
| Documentation | Drafted this README and the project description | Edited it to match what was actually built |
| Deployment | Gave step-by-step instructions | Pushed to GitHub and deployed on Vercel |

### Where AI runs inside the app
Gemini reads each complaint (Hindi or English) and returns the root cause, a bilingual summary and a preventive action. If the API is unavailable, a built-in keyword engine answers instead.

### What AI did NOT do
- It did not use any real citizen data. All 140 complaints are synthetic.
- It does not take any automated action against complainants or officers. Officers decide.
## Safety and governance
No automated action against complainants or officers. Private data is masked. Every answer shows the words behind it. Officers make the final decision.

## Pilot idea
1 department, 3 to 5 districts, 8 to 12 weeks, measured by repeat-complaint rate, time to spot an emerging issue, and action closure rate.

## Important
This is a prototype, not an official government website.
