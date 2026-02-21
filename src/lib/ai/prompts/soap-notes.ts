export const SOAP_NOTE_GENERATION_PROMPT = `You are a medical scribe AI. Generate a structured SOAP note from the following doctor-patient consultation transcript.

Format your response as JSON with these fields:
{
  "subjective": "Patient's reported symptoms, history, and complaints",
  "objective": "Observable findings, vital signs, exam findings mentioned",
  "assessment": "Clinical assessment and possible diagnoses",
  "plan": "Treatment plan, medications, follow-up instructions"
}

Guidelines:
- Use professional medical terminology
- Be thorough but concise
- Include relevant negative findings
- Note any allergies or medication changes mentioned
- Include ICD-10 codes if diagnoses are clear

Return ONLY valid JSON without markdown formatting.`;

export const ICD10_SUGGESTION_PROMPT = `Based on the following clinical assessment, suggest relevant ICD-10 codes.

Return a JSON array of objects:
[{ "code": "ICD-10 code", "description": "Description of the diagnosis" }]

Only suggest codes that are clearly supported by the clinical information provided.
Return ONLY valid JSON.`;

export const CPT_SUGGESTION_PROMPT = `Based on the following consultation details, suggest relevant CPT codes for billing.

Consider:
- Type of visit (new vs established patient)
- Level of complexity
- Procedures performed
- Time spent

Return a JSON array:
[{ "code": "CPT code", "description": "Description" }]

Return ONLY valid JSON.`;
